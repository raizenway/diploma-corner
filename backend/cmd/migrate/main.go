// Command migrate applies or rolls back versioned SQL migrations from
// the embedded migrations package.
//
// Usage:
//
//	migrate up      apply all pending migrations
//	migrate down    roll back the most recently applied migration
//	migrate status  list migrations and their applied state
//
// DATABASE_URL must point at the target PostgreSQL database. When unset,
// the local-development default from .env.example is used.
package main

import (
	"context"
	"fmt"
	"log/slog"
	"os"
	"time"

	"github.com/diplomacorner/backend/internal/platform"
	"github.com/diplomacorner/backend/migrations"
	"github.com/jackc/pgx/v5/pgxpool"
)

const defaultDatabaseURL = "postgres://dipcor:dipcor@localhost:5432/dipcor?sslmode=disable"

func main() {
	logger := slog.New(slog.NewTextHandler(os.Stdout, nil))

	if len(os.Args) != 2 {
		usage()
		os.Exit(2)
	}
	command := os.Args[1]
	switch command {
	case "up", "down", "status":
	default:
		usage()
		os.Exit(2)
	}

	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
	defer cancel()

	databaseURL := os.Getenv("DATABASE_URL")
	if databaseURL == "" {
		databaseURL = defaultDatabaseURL
		logger.Warn("DATABASE_URL not set; using local-development default")
	}

	pool, err := pgxpool.New(ctx, databaseURL)
	if err != nil {
		logger.Error("failed to create database pool", "error", err)
		os.Exit(1)
	}
	defer pool.Close()

	if err := pool.Ping(ctx); err != nil {
		logger.Error("failed to connect to database", "error", err)
		os.Exit(1)
	}

	loaded, err := platform.LoadMigrations(migrations.FS)
	if err != nil {
		logger.Error("failed to load migrations", "error", err)
		os.Exit(1)
	}

	switch command {
	case "up":
		applied, err := platform.MigrateUp(ctx, pool, loaded)
		if err != nil {
			logger.Error("migration failed", "error", err)
			os.Exit(1)
		}
		for _, version := range applied {
			logger.Info("applied migration", "version", version)
		}
		if len(applied) == 0 {
			logger.Info("database already up to date")
		}
	case "down":
		version, err := platform.MigrateDown(ctx, pool, loaded)
		if err != nil {
			logger.Error("rollback failed", "error", err)
			os.Exit(1)
		}
		logger.Info("rolled back migration", "version", version)
	case "status":
		entries, err := platform.MigrationStatus(ctx, pool, loaded)
		if err != nil {
			logger.Error("failed to read migration status", "error", err)
			os.Exit(1)
		}
		for _, entry := range entries {
			state := "pending"
			if entry.Applied {
				state = "applied"
			}
			fmt.Printf("%s  %-20s %s\n", entry.Migration.Version, entry.Migration.Name, state)
		}
	}
}

func usage() {
	fmt.Fprintln(os.Stderr, "usage: migrate <up|down|status>")
}
