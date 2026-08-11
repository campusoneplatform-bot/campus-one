USE campusone;

ALTER TABLE institutions
    ADD COLUMN data_source VARCHAR(100) NOT NULL DEFAULT 'AISHE',
    ADD COLUMN source_reference VARCHAR(255),
    ADD COLUMN verification_status VARCHAR(30) NOT NULL DEFAULT 'UNVERIFIED',
    ADD COLUMN last_verified_at TIMESTAMP NULL;

CREATE INDEX idx_institutions_verification
    ON institutions(verification_status);

CREATE INDEX idx_institutions_source
    ON institutions(data_source);
