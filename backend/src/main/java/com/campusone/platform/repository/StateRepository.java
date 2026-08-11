package com.campusone.platform.repository;

import com.campusone.platform.entity.State;
import com.campusone.platform.entity.StateType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StateRepository extends JpaRepository<State, Long> {

    List<State> findByActiveTrueOrderByNameAsc();

    List<State> findByTypeAndActiveTrueOrderByNameAsc(StateType type);
}
