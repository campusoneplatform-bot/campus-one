USE campusone;

CREATE TABLE IF NOT EXISTS states (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) NOT NULL UNIQUE,
    type ENUM('STATE', 'UNION_TERRITORY') NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS institutions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    short_name VARCHAR(100),
    institution_type VARCHAR(100) NOT NULL,
    ownership_type VARCHAR(100),
    aishe_code VARCHAR(50),
    state_id BIGINT NOT NULL,
    city VARCHAR(150),
    district VARCHAR(150),
    address VARCHAR(500),
    official_website VARCHAR(500),
    verified BOOLEAN NOT NULL DEFAULT FALSE,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_institution_state
        FOREIGN KEY (state_id)
        REFERENCES states(id),

    CONSTRAINT uq_institution_aishe_code
        UNIQUE (aishe_code)
);

CREATE TABLE IF NOT EXISTS campuses (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    institution_id BIGINT NOT NULL,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(150),
    address VARCHAR(500),
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_campus_institution
        FOREIGN KEY (institution_id)
        REFERENCES institutions(id),

    CONSTRAINT uq_campus_name
        UNIQUE (institution_id, name)
);

CREATE INDEX idx_institutions_state
    ON institutions(state_id);

CREATE INDEX idx_institutions_name
    ON institutions(name);

CREATE INDEX idx_institutions_city
    ON institutions(city);

CREATE INDEX idx_institutions_type
    ON institutions(institution_type);

CREATE INDEX idx_campuses_institution
    ON campuses(institution_id);
