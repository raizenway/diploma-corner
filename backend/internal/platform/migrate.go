package platform

import (
	"context"
	"fmt"
	"io/fs"
	"regexp"
	"sort"
	"strings"

	"github.com/jackc/pgx/v5/pgxpool"
)

// Migration is one versioned SQL migration pair (up + down).
type Migration struct {
	Version string // numeric prefix, e.g. "0002"
	Name    string // human-readable name, e.g. "schema"
	UpSQL   string
	DownSQL string
}

// StatusEntry pairs a Migration with its applied state.
type StatusEntry struct {
	Migration Migration
	Applied   bool
}

var migrationFileRe = regexp.MustCompile(`^(\d+)_(.+)\.(up|down)\.sql$`)

// migrationLockKey serializes concurrent migrate runs via a session-level
// advisory lock.
const migrationLockKey = int64(727272001)

const ensureMigrationsTableSQL = `
CREATE TABLE IF NOT EXISTS schema_migrations (
	version    text PRIMARY KEY,
	applied_at timestamptz NOT NULL DEFAULT now()
)`

// LoadMigrations reads versioned *.up.sql / *.down.sql files from fsys
// (rooted at the migrations directory) and returns them sorted by version.
func LoadMigrations(fsys fs.FS) ([]Migration, error) {
	entries, err := fs.ReadDir(fsys, ".")
	if err != nil {
		return nil, fmt.Errorf("reading migrations directory: %w", err)
	}

	byVersion := map[string]*Migration{}
	for _, entry := range entries {
		if entry.IsDir() {
			continue
		}
		match := migrationFileRe.FindStringSubmatch(entry.Name())
		if match == nil {
			continue
		}
		version, name, direction := match[1], match[2], match[3]

		mig, ok := byVersion[version]
		if !ok {
			mig = &Migration{Version: version, Name: name}
			byVersion[version] = mig
		}
		if mig.Name != name {
			return nil, fmt.Errorf("migration %s has conflicting names %q and %q", version, mig.Name, name)
		}

		content, err := fs.ReadFile(fsys, entry.Name())
		if err != nil {
			return nil, fmt.Errorf("reading migration file %s: %w", entry.Name(), err)
		}
		switch direction {
		case "up":
			mig.UpSQL = string(content)
		case "down":
			mig.DownSQL = string(content)
		}
	}

	migrations := make([]Migration, 0, len(byVersion))
	for _, mig := range byVersion {
		if strings.TrimSpace(mig.UpSQL) == "" {
			return nil, fmt.Errorf("migration %s (%s) is missing its .up.sql file", mig.Version, mig.Name)
		}
		migrations = append(migrations, *mig)
	}
	sort.Slice(migrations, func(i, j int) bool {
		return migrations[i].Version < migrations[j].Version
	})
	return migrations, nil
}

// MigrateUp applies every pending migration in version order, each in its
// own transaction, and returns the versions that were applied.
func MigrateUp(ctx context.Context, pool *pgxpool.Pool, migrations []Migration) ([]string, error) {
	return withLockedConn(ctx, pool, func(ctx context.Context, conn *pgxpool.Conn, applied map[string]bool) ([]string, error) {
		var done []string
		for _, mig := range migrations {
			if applied[mig.Version] {
				continue
			}
			err := execInTx(ctx, conn, mig.UpSQL, func(ctx context.Context) error {
				_, err := conn.Exec(ctx, "INSERT INTO schema_migrations (version) VALUES ($1)", mig.Version)
				return err
			})
			if err != nil {
				return done, fmt.Errorf("applying migration %s (%s): %w", mig.Version, mig.Name, err)
			}
			done = append(done, mig.Version)
		}
		return done, nil
	})
}

// MigrateDown rolls back the highest applied migration and returns its
// version. It errors when nothing is applied or the .down.sql is missing.
func MigrateDown(ctx context.Context, pool *pgxpool.Pool, migrations []Migration) (string, error) {
	done, err := withLockedConn(ctx, pool, func(ctx context.Context, conn *pgxpool.Conn, applied map[string]bool) ([]string, error) {
		latest := ""
		for _, mig := range migrations {
			if applied[mig.Version] {
				latest = mig.Version
			}
		}
		if latest == "" {
			return nil, fmt.Errorf("no applied migration to roll back")
		}
		for _, mig := range migrations {
			if mig.Version != latest {
				continue
			}
			if strings.TrimSpace(mig.DownSQL) == "" {
				return nil, fmt.Errorf("migration %s (%s) is missing its .down.sql file", mig.Version, mig.Name)
			}
			err := execInTx(ctx, conn, mig.DownSQL, func(ctx context.Context) error {
				_, err := conn.Exec(ctx, "DELETE FROM schema_migrations WHERE version = $1", mig.Version)
				return err
			})
			if err != nil {
				return nil, fmt.Errorf("rolling back migration %s (%s): %w", mig.Version, mig.Name, err)
			}
			return []string{mig.Version}, nil
		}
		return nil, fmt.Errorf("applied migration %s not found in migration files", latest)
	})
	if err != nil {
		return "", err
	}
	if len(done) == 0 {
		return "", nil
	}
	return done[0], nil
}

// MigrationStatus reports the applied state of every known migration.
func MigrationStatus(ctx context.Context, pool *pgxpool.Pool, migrations []Migration) ([]StatusEntry, error) {
	var entries []StatusEntry
	_, err := withLockedConn(ctx, pool, func(_ context.Context, _ *pgxpool.Conn, applied map[string]bool) ([]string, error) {
		entries = make([]StatusEntry, 0, len(migrations))
		for _, mig := range migrations {
			entries = append(entries, StatusEntry{Migration: mig, Applied: applied[mig.Version]})
		}
		return nil, nil
	})
	if err != nil {
		return nil, err
	}
	return entries, nil
}

// withLockedConn acquires one connection, takes the migration advisory
// lock, ensures schema_migrations exists, loads the applied set, and runs
// fn. The lock is released when fn returns.
func withLockedConn(
	ctx context.Context,
	pool *pgxpool.Pool,
	fn func(ctx context.Context, conn *pgxpool.Conn, applied map[string]bool) ([]string, error),
) ([]string, error) {
	conn, err := pool.Acquire(ctx)
	if err != nil {
		return nil, fmt.Errorf("acquiring connection: %w", err)
	}
	defer conn.Release()

	if err := execSimple(ctx, conn, fmt.Sprintf("SELECT pg_advisory_lock(%d)", migrationLockKey)); err != nil {
		return nil, fmt.Errorf("taking migration lock: %w", err)
	}
	defer func() {
		_ = execSimple(context.Background(), conn, fmt.Sprintf("SELECT pg_advisory_unlock(%d)", migrationLockKey))
	}()

	if err := execSimple(ctx, conn, ensureMigrationsTableSQL); err != nil {
		return nil, fmt.Errorf("ensuring schema_migrations table: %w", err)
	}

	applied, err := appliedVersions(ctx, conn)
	if err != nil {
		return nil, err
	}
	return fn(ctx, conn, applied)
}

// execInTx runs a multi-statement migration file plus a bookkeeping
// statement atomically. The file goes through the simple query protocol
// (pgconn) because pgx's extended protocol rejects multiple statements.
func execInTx(ctx context.Context, conn *pgxpool.Conn, migrationSQL string, record func(ctx context.Context) error) error {
	if err := execSimple(ctx, conn, "BEGIN"); err != nil {
		return fmt.Errorf("begin: %w", err)
	}
	rollback := func() { _ = execSimple(context.Background(), conn, "ROLLBACK") }

	if err := execSimple(ctx, conn, migrationSQL); err != nil {
		rollback()
		return err
	}
	if err := record(ctx); err != nil {
		rollback()
		return err
	}
	if err := execSimple(ctx, conn, "COMMIT"); err != nil {
		rollback()
		return err
	}
	return nil
}

func execSimple(ctx context.Context, conn *pgxpool.Conn, sql string) error {
	_, err := conn.Conn().PgConn().Exec(ctx, sql).ReadAll()
	return err
}

func appliedVersions(ctx context.Context, conn *pgxpool.Conn) (map[string]bool, error) {
	rows, err := conn.Query(ctx, "SELECT version FROM schema_migrations")
	if err != nil {
		return nil, fmt.Errorf("reading applied migrations: %w", err)
	}
	defer rows.Close()

	applied := map[string]bool{}
	for rows.Next() {
		var version string
		if err := rows.Scan(&version); err != nil {
			return nil, fmt.Errorf("scanning applied migration: %w", err)
		}
		applied[version] = true
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("reading applied migrations: %w", err)
	}
	return applied, nil
}
