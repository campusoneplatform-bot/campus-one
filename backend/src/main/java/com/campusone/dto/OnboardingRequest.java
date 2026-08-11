package com.campusone.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OnboardingRequest {
    private Long userId;
    private String state;
    private String collegeId;
    private String collegeName;
    private String campusId;
    private String campusName;
    private String course;
    private String department;
    private String year;
    private String semester;
}
