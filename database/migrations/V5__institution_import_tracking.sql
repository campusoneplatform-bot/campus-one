USE campusone;

CREATE TABLE IF NOT EXISTS institution_imports (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    source_name VARCHAR(100) NOT NULL,
    source_reference VARCHAR(255),
    file_name VARCHAR(255),
    started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    total_rows INT NOT NULL DEFAULT 0,
    inserted_rows INT NOT NULL DEFAULT 0,
    updated_rows INT NOT NULL DEFAULT 0,
    skipped_rows INT NOT NULL DEFAULT 0,
    failed_rows INT NOT NULL DEFAULT 0,
    status VARCHAR(30) NOT NULL DEFAULT 'STARTED',
    error_message TEXT
);

CREATE INDEX idx_imports_status
    ON institution_imports(status);

CREATE INDEX idx_imports_source
    ON institution_imports(source_name);
