package com.campusone.platform.importer;

import com.campusone.platform.entity.Institution;
import com.campusone.platform.entity.InstitutionImport;
import com.campusone.platform.entity.State;
import com.campusone.platform.repository.InstitutionImportRepository;
import com.campusone.platform.repository.InstitutionRepository;
import com.campusone.platform.repository.StateRepository;

import jakarta.persistence.EntityManager;

import org.apache.poi.ss.usermodel.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.File;
import java.io.FileInputStream;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AisheCollegeImportService {

    private static final int BATCH_SIZE = 500;

    private final InstitutionRepository institutionRepository;
    private final InstitutionImportRepository importRepository;
    private final StateRepository stateRepository;
    private final EntityManager entityManager;

    public AisheCollegeImportService(
            InstitutionRepository institutionRepository,
            InstitutionImportRepository importRepository,
            StateRepository stateRepository,
            EntityManager entityManager) {

        this.institutionRepository = institutionRepository;
        this.importRepository = importRepository;
        this.stateRepository = stateRepository;
        this.entityManager = entityManager;
    }

    @Transactional
    public InstitutionImport importColleges(File excelFile) {

        InstitutionImport importRecord = new InstitutionImport();

        importRecord.setSourceName("AISHE");
        importRecord.setSourceReference("College-ALL COLLEGE.xlsx");
        importRecord.setFileName(excelFile.getName());
        importRecord.setStartedAt(LocalDateTime.now());
        importRecord.setStatus("STARTED");

        importRecord = importRepository.save(importRecord);

        int totalRows = 0;
        int insertedRows = 0;
        int updatedRows = 0;
        int skippedRows = 0;
        int failedRows = 0;

        try (
                FileInputStream inputStream =
                        new FileInputStream(excelFile);

                Workbook workbook =
                        WorkbookFactory.create(inputStream)
        ) {

            Sheet sheet = workbook.getSheet("College-");

            if (sheet == null) {
                throw new RuntimeException(
                        "Sheet 'College-' not found"
                );
            }

            /*
             * Load states once.
             */
            List<State> states =
                    stateRepository.findByActiveTrueOrderByNameAsc();

            Map<String, State> stateMap = new HashMap<>();

            for (State state : states) {
                stateMap.put(
                        normalizeStateName(state.getName()),
                        state
                );
            }

            /*
             * Load existing institutions once.
             *
             * There are currently only 1,385 university records,
             * so this is inexpensive compared with doing one
             * SELECT for every Excel row.
             */
            Map<String, Institution> existingByAisheCode =
                    new HashMap<>();

            for (Institution institution :
                    institutionRepository.findAll()) {

                if (institution.getAisheCode() != null
                        && !institution.getAisheCode().isBlank()) {

                    existingByAisheCode.put(
                            institution.getAisheCode().trim(),
                            institution
                    );
                }
            }

            DataFormatter formatter =
                    new DataFormatter();

            List<Institution> batch =
                    new java.util.ArrayList<>(BATCH_SIZE);

            /*
             * Row 0 = title
             * Row 1 = date
             * Row 2 = headers
             * Row 3 onward = college records
             */
            for (int rowIndex = 3;
                 rowIndex <= sheet.getLastRowNum();
                 rowIndex++) {

                Row row = sheet.getRow(rowIndex);

                if (row == null) {
                    skippedRows++;
                    continue;
                }

                try {

                    String aisheCode =
                            getCellValue(row, 0, formatter);

                    String name =
                            getCellValue(row, 1, formatter);

                    String stateName =
                            getCellValue(row, 2, formatter);

                    String district =
                            getCellValue(row, 3, formatter);

                    String website =
                            getCellValue(row, 4, formatter);

                    String yearValue =
                            getCellValue(row, 5, formatter);

                    String management =
                            getCellValue(row, 8, formatter);

                    if (aisheCode.isBlank()
                            || name.isBlank()
                            || stateName.isBlank()) {

                        skippedRows++;
                        continue;
                    }

                    totalRows++;

                    State state =
                            stateMap.get(
                                    normalizeStateName(stateName)
                            );

                    if (state == null) {
                        failedRows++;
                        continue;
                    }

                    Institution institution =
                            existingByAisheCode.get(
                                    aisheCode
                            );

                    boolean isNew =
                            institution == null;

                    if (isNew) {

                        institution =
                                new Institution();

                        institution.setCreatedAt(
                                LocalDateTime.now()
                        );

                        existingByAisheCode.put(
                                aisheCode,
                                institution
                        );
                    }

                    institution.setAisheCode(
                            aisheCode
                    );

                    institution.setName(
                            name
                    );

                    institution.setInstitutionType(
                            "COLLEGE"
                    );

                    institution.setOwnershipType(
                            clean(management)
                    );

                    institution.setState(
                            state
                    );

                    institution.setDistrict(
                            clean(district)
                    );

                    institution.setOfficialWebsite(
                            cleanWebsite(website)
                    );

                    institution.setDataSource(
                            "AISHE"
                    );

                    institution.setSourceReference(
                            "College-ALL COLLEGE.xlsx"
                    );

                    institution.setVerificationStatus(
                            "UNVERIFIED"
                    );

                    institution.setVerified(false);
                    institution.setActive(true);

                    institution.setEstablishmentYear(
                            parseYear(yearValue)
                    );

                    institution.setCity(null);
                    institution.setUpdatedAt(
                            LocalDateTime.now()
                    );

                    batch.add(institution);

                    if (isNew) {
                        insertedRows++;
                    } else {
                        updatedRows++;
                    }

                    /*
                     * Save every 500 records.
                     */
                    if (batch.size() >= BATCH_SIZE) {

                        institutionRepository.saveAll(batch);
                        institutionRepository.flush();

                        batch.clear();

                        /*
                         * Prevent Hibernate's persistence context
                         * from growing to tens of thousands of entities.
                         */
                        entityManager.clear();
                    }

                } catch (Exception rowException) {

                    failedRows++;
                }
            }

            /*
             * Save the final batch.
             */
            if (!batch.isEmpty()) {

                institutionRepository.saveAll(batch);
                institutionRepository.flush();

                batch.clear();

                entityManager.clear();
            }

            importRecord.setTotalRows(
                    totalRows
            );

            importRecord.setInsertedRows(
                    insertedRows
            );

            importRecord.setUpdatedRows(
                    updatedRows
            );

            importRecord.setSkippedRows(
                    skippedRows
            );

            importRecord.setFailedRows(
                    failedRows
            );

            importRecord.setCompletedAt(
                    LocalDateTime.now()
            );

            if (failedRows > 0
                    || skippedRows > 0) {

                importRecord.setStatus(
                        "COMPLETED_WITH_ERRORS"
                );

            } else {

                importRecord.setStatus(
                        "COMPLETED"
                );
            }

            importRepository.save(
                    importRecord
            );

            return importRecord;

        } catch (Exception exception) {

            importRecord.setTotalRows(
                    totalRows
            );

            importRecord.setInsertedRows(
                    insertedRows
            );

            importRecord.setUpdatedRows(
                    updatedRows
            );

            importRecord.setSkippedRows(
                    skippedRows
            );

            importRecord.setFailedRows(
                    failedRows
            );

            importRecord.setCompletedAt(
                    LocalDateTime.now()
            );

            importRecord.setStatus(
                    "FAILED"
            );

            importRecord.setErrorMessage(
                    exception.getMessage()
            );

            importRepository.save(
                    importRecord
            );

            throw new RuntimeException(
                    "AISHE college import failed",
                    exception
            );
        }
    }

    private String getCellValue(
            Row row,
            int column,
            DataFormatter formatter) {

        Cell cell =
                row.getCell(
                        column,
                        Row.MissingCellPolicy
                                .RETURN_BLANK_AS_NULL
                );

        if (cell == null) {
            return "";
        }

        return clean(
                formatter.formatCellValue(cell)
        );
    }

    private String normalizeStateName(
            String value) {

        if (value == null) {
            return "";
        }

        return value
                .trim()
                .toLowerCase()
                .replaceAll("\\s+", " ")
                .replace(
                        "uttaranchal",
                        "uttarakhand"
                );
    }

    private Integer parseYear(
            String value) {

        if (value == null
                || value.isBlank()
                || value.equals("-")) {

            return null;
        }

        try {
            return Integer.parseInt(
                    value.trim()
            );
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private String cleanWebsite(
            String website) {

        if (website == null) {
            return null;
        }

        website = website.trim();

        if (website.isBlank()
                || website.equals("-")) {

            return null;
        }

        return website;
    }

    private String clean(
            String value) {

        if (value == null) {
            return "";
        }

        return value
                .replaceAll("\\s+", " ")
                .trim();
    }
}
