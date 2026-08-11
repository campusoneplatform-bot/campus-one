USE campusone;

ALTER TABLE institutions
    ADD COLUMN establishment_year INT NULL;

CREATE INDEX idx_institutions_establishment_year
    ON institutions(establishment_year);
