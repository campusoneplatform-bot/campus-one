
package com.campusone.platform.importer;

import com.campusone.platform.entity.Institution;
import com.campusone.platform.entity.InstitutionImport;
import com.campusone.platform.entity.State;
import com.campusone.platform.repository.InstitutionImportRepository;
import com.campusone.platform.repository.InstitutionRepository;
import com.campusone.platform.repository.StateRepository;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.File;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class AisheUniversityImportService {

    private final InstitutionRepository institutionRepository;
    private final InstitutionImportRepository importRepository;
    private final StateRepository stateRepository;

    public AisheUniversityImportService(
            InstitutionRepository institutionRepository,
            InstitutionImportRepository importRepository,
            StateRepository stateRepository) {

        this.institutionRepository = institutionRepository;
        this.importRepository = importRepository;
        this.stateRepository = stateRepository;
    }

    @Transactional
    public InstitutionImport importUniversities(File pdfFile) {

        InstitutionImport importRecord = new InstitutionImport();

        importRecord.setSourceName("AISHE");
        importRecord.setSourceReference(
                "University-ALL UNIVERSITIES.pdf"
        );
        importRecord.setFileName(pdfFile.getName());
        importRecord.setStartedAt(java.time.LocalDateTime.now());
        importRecord.setStatus("STARTED");

        importRecord = importRepository.save(importRecord);

        int totalRows = 0;
        int insertedRows = 0;
        int updatedRows = 0;
        int skippedRows = 0;
        int failedRows = 0;

        try (PDDocument document = Loader.loadPDF(pdfFile)) {

            PDFTextStripper stripper = new PDFTextStripper();
            stripper.setSortByPosition(true);

            String text = stripper.getText(document);

            List<State> states =
                    stateRepository.findByActiveTrueOrderByNameAsc();

            Pattern universityPattern =
                    buildUniversityPattern(states);

            String[] lines = text.split("\\R");

            for (String rawLine : lines) {

                String line = clean(rawLine);

                if (line.isBlank()) {
                    continue;
                }

                if (!line.startsWith("U-")) {
                    continue;
                }

                Matcher matcher =
                        universityPattern.matcher(line);

                if (!matcher.matches()) {
                    skippedRows++;
                    continue;
                }

                totalRows++;

                String aisheCode = clean(matcher.group(1));
                String name = clean(matcher.group(2));
                String stateName = clean(matcher.group(3));
                String district = clean(matcher.group(4));
                String website = cleanWebsite(matcher.group(5));
                String yearValue = clean(matcher.group(6));
                String location = clean(matcher.group(7));

                try {

                    State state = findState(states, stateName);

                    if (state == null) {
                        failedRows++;
                        continue;
                    }

                    Institution institution =
                            institutionRepository
                                    .findByAisheCode(aisheCode)
                                    .orElse(null);

                    boolean isNew = institution == null;

                    if (isNew) {
                        institution = new Institution();
                    }

                    institution.setAisheCode(aisheCode);
                    institution.setName(name);
                    institution.setInstitutionType("UNIVERSITY");
                    institution.setState(state);
                    institution.setDistrict(district);
                    institution.setOfficialWebsite(website);
                    institution.setDataSource("AISHE");
                    institution.setSourceReference(
                            "University-ALL UNIVERSITIES.pdf"
                    );
                    institution.setVerificationStatus("UNVERIFIED");
                    institution.setVerified(false);
                     institution.setActive(true);

                    java.time.LocalDateTime timestamp = java.time.LocalDateTime.now();
                    if (isNew) {
                        institution.setCreatedAt(timestamp);
                    }
                    institution.setUpdatedAt(timestamp);

                    if (location.equalsIgnoreCase("Urban")
                            || location.equalsIgnoreCase("Rural")) {

                        institution.setCity(null);
                    }

                    if (!yearValue.equals("-")) {

                        try {

                            institution.setEstablishmentYear(
                                    Integer.parseInt(yearValue)
                            );

                        } catch (NumberFormatException e) {

                            institution.setEstablishmentYear(null);
                        }

                    } else {

                        institution.setEstablishmentYear(null);
                    }

                    institutionRepository.save(institution);

                    if (isNew) {
                        insertedRows++;
                    } else {
                        updatedRows++;
                    }

                } catch (Exception rowException) {

                    failedRows++;
                }
            }

            importRecord.setTotalRows(totalRows);
            importRecord.setInsertedRows(insertedRows);
            importRecord.setUpdatedRows(updatedRows);
            importRecord.setSkippedRows(skippedRows);
            importRecord.setFailedRows(failedRows);

            importRecord.setCompletedAt(
                    java.time.LocalDateTime.now()
            );

            if (failedRows > 0 || skippedRows > 0) {

                importRecord.setStatus(
                        "COMPLETED_WITH_ERRORS"
                );

            } else {

                importRecord.setStatus("COMPLETED");
            }

            importRepository.save(importRecord);

            return importRecord;

        } catch (Exception exception) {

            importRecord.setTotalRows(totalRows);
            importRecord.setInsertedRows(insertedRows);
            importRecord.setUpdatedRows(updatedRows);
            importRecord.setSkippedRows(skippedRows);
            importRecord.setFailedRows(failedRows);

            importRecord.setCompletedAt(
                    java.time.LocalDateTime.now()
            );

            importRecord.setStatus("FAILED");

            importRecord.setErrorMessage(
                    exception.getMessage()
            );

            importRepository.save(importRecord);

            throw new RuntimeException(
                    "AISHE university import failed",
                    exception
            );
        }
    }

    private Pattern buildUniversityPattern(
            List<State> states) {

        List<String> stateNames =
                new ArrayList<>();

        for (State state : states) {

            stateNames.add(
                    Pattern.quote(state.getName())
            );
        }

        stateNames.sort(
                Comparator.comparingInt(String::length)
                        .reversed()
        );

        String stateAlternatives =
                String.join("|", stateNames);

        String regex =
                "^"
                + "(U-\\d+)"
                + "\\s+(.+?)"
                + "\\s+("
                + stateAlternatives
                + ")"
                + "\\s+(.+?)"
                + "\\s+(\\S+)"
                + "\\s+(\\d{4}|-)"
                + "\\s+(Urban|Rural)"
                + "\\s*$";

        return Pattern.compile(
                regex,
                Pattern.CASE_INSENSITIVE
        );
    }

    private State findState(
            List<State> states,
            String stateName) {

        String normalized =
                normalizeStateName(stateName);

        for (State state : states) {

            if (normalizeStateName(state.getName())
                    .equals(normalized)) {

                return state;
            }
        }

        return null;
    }

    private String normalizeStateName(
            String value) {

        if (value == null) {
            return "";
        }

        return value
                .trim()
                .toLowerCase(Locale.ROOT)
                .replaceAll("\\s+", " ")
                .replace("uttaranchal", "uttarakhand");
    }

    private String clean(String value) {

        if (value == null) {
            return "";
        }

        return value
                .replaceAll("\\s+", " ")
                .trim();
    }

    private String cleanWebsite(String value) {

        String website = clean(value);

        if (website.isBlank()
                || website.equals("-")) {

            return null;
        }

        if (website.startsWith("[")
                && website.contains("](")) {

            int start = website.indexOf("](");
            int end = website.lastIndexOf(")");

            if (start >= 0 && end > start) {

                website =
                        website.substring(
                                start + 2,
                                end
                        );
            }
        }

        return website;
    }
}
