-- Phase 3 baseline: proves Flyway runs. Real job tables are designed in Phase 4.
CREATE TABLE app_meta (
    key        VARCHAR(100) PRIMARY KEY,
    value      VARCHAR(500) NOT NULL,
    created_at TIMESTAMPTZ  NOT NULL DEFAULT now()
);
INSERT INTO app_meta (key, value) VALUES ('schema_phase', '3-foundation');
