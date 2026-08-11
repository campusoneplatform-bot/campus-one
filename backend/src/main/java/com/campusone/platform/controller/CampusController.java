package com.campusone.platform.controller;

import com.campusone.platform.entity.Campus;
import com.campusone.platform.repository.CampusRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/campuses")
public class CampusController {

    private final CampusRepository campusRepository;

    public CampusController(CampusRepository campusRepository) {
        this.campusRepository = campusRepository;
    }

    @GetMapping
    public List<Campus> getCampuses(
            @RequestParam Long institutionId
    ) {
        return campusRepository
                .findByInstitutionIdAndActiveTrueOrderByNameAsc(institutionId);
    }
}
