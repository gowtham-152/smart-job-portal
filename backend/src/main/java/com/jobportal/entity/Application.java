package com.jobportal.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "applications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Application {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "job_id", nullable = false)
    private Job job;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "candidate_id", nullable = false)
    private User candidate;

    @Column(nullable = false)
    private String status; // e.g., PENDING, IN_PROGRESS, SHORTLISTED, REJECTED
    
    private String resumeFileName;
    private String location;
    private Double tenthPercentage;
    private Double twelfthPercentage;
    private Double ugPercentage;
    private String workExperience;
    private String technicalSkills;

    private LocalDateTime appliedAt;
    
    @PrePersist
    public void prePersist() {
        if(appliedAt == null) {
            appliedAt = LocalDateTime.now();
        }
        if(status == null) {
            status = "PENDING";
        }
    }
}
