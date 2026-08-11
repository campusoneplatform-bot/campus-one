package com.campusone.platform.repository;

import com.campusone.platform.entity.Institution;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface InstitutionRepository extends JpaRepository<Institution, Long> {

    Optional<Institution> findByAisheCode(String aisheCode);

    @Query("SELECT i FROM Institution i WHERE i.state.id = :stateId AND LOWER(i.name) LIKE LOWER(CONCAT('%', :name, '%')) AND i.active = true ORDER BY i.name ASC")
    List<Institution> findByStateIdAndNameContainingIgnoreCaseAndActiveTrueOrderByNameAsc(
            @Param("stateId") Long stateId,
            @Param("name") String name
    );

    @Query("SELECT i FROM Institution i WHERE i.state.id = :stateId AND i.active = true ORDER BY i.name ASC")
    List<Institution> findByStateIdAndActiveTrueOrderByNameAsc(
            @Param("stateId") Long stateId
    );

    @Query("SELECT i FROM Institution i WHERE LOWER(i.name) LIKE LOWER(CONCAT('%', :name, '%')) AND i.active = true ORDER BY i.name ASC")
    List<Institution> findByNameContainingIgnoreCaseAndActiveTrueOrderByNameAsc(
            @Param("name") String name
    );
}
