package com.campusone.platform.controller;

import com.campusone.platform.entity.Institution;
import com.campusone.platform.repository.InstitutionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
@RequestMapping("/api/institutions")
public class InstitutionController {

    private final InstitutionRepository institutionRepository;

    public InstitutionController( InstitutionRepository institutionRepository) {
        this.institutionRepository = institutionRepository;
    }

    @GetMapping
    public List<Institution> getInstitutions(
            @RequestParam(required = false) Long stateId,
            @RequestParam(required = false) String search
    ) {

        if (stateId != null && search != null && !search.isBlank()) {
            return institutionRepository
                    .findByStateIdAndNameContainingIgnoreCaseAndActiveTrueOrderByNameAsc(
                            stateId,
                            search.trim()
                    );
        }

        if (stateId != null) {
            return institutionRepository
                    .findByStateIdAndActiveTrueOrderByNameAsc(stateId);
        }

        if (search != null && !search.isBlank()) {
            return institutionRepository
                    .findByNameContainingIgnoreCaseAndActiveTrueOrderByNameAsc(
                            search.trim()
                    );
        }

        return institutionRepository.findAll();
    }
}
