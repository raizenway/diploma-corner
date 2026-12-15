package platform

import (
	"testing"
	"testing/fstest"
)

func TestLoadMigrationsSortsAndPairs(t *testing.T) {
	fsys := fstest.MapFS{
		"0002_schema.up.sql":   {Data: []byte("CREATE TABLE t ();")},
		"0001_init.up.sql":     {Data: []byte("CREATE EXTENSION pgcrypto;")},
		"0002_schema.down.sql": {Data: []byte("DROP TABLE t;")},
		"README.md":            {Data: []byte("ignored")},
	}

	migrations, err := LoadMigrations(fsys)
	if err != nil {
		t.Fatalf("LoadMigrations: %v", err)
	}
	if len(migrations) != 2 {
		t.Fatalf("expected 2 migrations, got %d", len(migrations))
	}
	if migrations[0].Version != "0001" || migrations[1].Version != "0002" {
		t.Fatalf("expected versions sorted [0001 0002], got [%s %s]", migrations[0].Version, migrations[1].Version)
	}
	if migrations[1].Name != "schema" || migrations[1].DownSQL == "" {
		t.Fatalf("migration 0002 not paired correctly: %+v", migrations[1])
	}
}

func TestLoadMigrationsMissingUpErrors(t *testing.T) {
	fsys := fstest.MapFS{
		"0003_orphan.down.sql": {Data: []byte("DROP TABLE t;")},
	}

	if _, err := LoadMigrations(fsys); err == nil {
		t.Fatal("expected error for migration without .up.sql, got nil")
	}
}

func TestLoadMigrationsConflictingNamesError(t *testing.T) {
	fsys := fstest.MapFS{
		"0001_alpha.up.sql":   {Data: []byte("SELECT 1;")},
		"0001_beta.down.sql":  {Data: []byte("SELECT 1;")},
		"0001_alpha.down.sql": {Data: []byte("SELECT 1;")},
	}

	if _, err := LoadMigrations(fsys); err == nil {
		t.Fatal("expected error for conflicting migration names, got nil")
	}
}
