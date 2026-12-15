// Package migrations embeds the SQL migration files so the migrate
// command (and the backend image) carries them without a filesystem path.
package migrations

import "embed"

// FS holds every *.up.sql / *.down.sql file in this directory.
//
//go:embed *.sql
var FS embed.FS
