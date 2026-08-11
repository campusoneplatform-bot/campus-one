package com.campusone.platform.repository;

import com.campusone.platform.entity.Campus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CampusRepository extends JpaRepository<Campus, Long> {

    List<Campus> findByInstitutionIdAndActiveTrueOrderByNameAsc(Long institutionId);
}
