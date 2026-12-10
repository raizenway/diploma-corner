-- Bootstrap migration: enables commonly-needed PostgreSQL extensions.
-- Domain tables will be added here once the ERD (Phase 2) is approved.
CREATE EXTENSION IF NOT EXISTS pgcrypto;
