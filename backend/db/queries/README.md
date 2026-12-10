# Query folder for sqlc

Add one `.sql` file per domain module here (e.g. `events.sql`,
`members.sql`), following the sqlc query-annotation syntax. Run
`sqlc generate` (see `../sqlc.yaml`) to produce type-safe Go code into
`internal/<module>/store`.

No queries exist yet: domain tables are still pending the ERD from
Phase 2 (see `Requirement/Application Architecture Specification - Draf.md`).
