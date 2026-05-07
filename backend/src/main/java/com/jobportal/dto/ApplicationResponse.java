package com.jobportal.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ApplicationResponse {
    private Long id;
    private Long jobId;
    private String jobTitle;
    private String company;
    private Long candidateId;
    private String candidateName;
    private String candidateEmail;
    private String status;
    private LocalDateTime appliedAt;
    
    private String resumeFileName;
    private String location;
    private Double tenthPercentage;
    private Double twelfthPercentage;
    private Double ugPercentage;
    private String workExperience;
    private String technicalSkills;
}
