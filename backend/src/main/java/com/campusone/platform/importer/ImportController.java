package com.campusone.platform.importer;

import com.campusone.platform.entity.InstitutionImport;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.File;

@RestController
@RequestMapping("/api/imports")
public class ImportController {

    private final AisheUniversityImportService universityImportService;
    private final AisheCollegeImportService collegeImportService;

    public ImportController(
            AisheUniversityImportService universityImportService,
            AisheCollegeImportService collegeImportService) {

        this.universityImportService = universityImportService;
        this.collegeImportService = collegeImportService;
    }

    @PostMapping("/aishe/universities")
    public ResponseEntity<InstitutionImport> importUniversities() {

        File pdf = new File(
                "../database/imports/raw/University-ALL UNIVERSITIES.pdf"
        );

        if (!pdf.exists()) {
            return ResponseEntity.notFound().build();
        }

        InstitutionImport result =
                universityImportService.importUniversities(pdf);

        return ResponseEntity.ok(result);
    }

    @PostMapping("/aishe/colleges")
    public ResponseEntity<InstitutionImport> importColleges() {

        File excel = new File(
                "data/College-ALL COLLEGE.xlsx"
        );

        if (!excel.exists()) {
            return ResponseEntity.notFound().build();
        }

        InstitutionImport result =
                collegeImportService.importColleges(excel);

        return ResponseEntity.ok(result);
    }
}
