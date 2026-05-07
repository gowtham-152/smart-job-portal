package com.jobportal.controller;

import com.jobportal.dto.ApplicationResponse;
import com.jobportal.dto.MessageResponse;
import com.jobportal.entity.Application;
import com.jobportal.entity.Job;
import com.jobportal.entity.Role;
import com.jobportal.entity.User;
import com.jobportal.repository.ApplicationRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.security.UserDetailsImpl;
import com.jobportal.service.FileStorageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Path;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ApplicationController {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FileStorageService fileStorageService;

    @PostMapping(value = "/{jobId}", consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
    public ResponseEntity<?> applyForJob(
            @PathVariable Long jobId,
            @RequestParam("resume") MultipartFile resume,
            @RequestParam("location") String location,
            @RequestParam("tenthPercentage") Double tenthPercentage,
            @RequestParam("twelfthPercentage") Double twelfthPercentage,
            @RequestParam("ugPercentage") Double ugPercentage,
            @RequestParam("workExperience") String workExperience,
            @RequestParam("technicalSkills") String technicalSkills) {

        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User candidate = userRepository.findById(userDetails.getId()).orElse(null);

        if (candidate == null || candidate.getRole() != Role.ROLE_CANDIDATE) {
            return ResponseEntity.status(403).body(new MessageResponse("Error: Only candidates can apply for jobs."));
        }

        Optional<Job> jobOptional = jobRepository.findById(jobId);
        if (jobOptional.isEmpty()) {
            return ResponseEntity.status(404).body(new MessageResponse("Error: Job not found."));
        }

        Job job = jobOptional.get();

        if (applicationRepository.existsByJobAndCandidate(job, candidate)) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: You have already applied for this job."));
        }

        // Store file
        String fileName = fileStorageService.storeFile(resume);

        Application application = Application.builder()
                .job(job)
                .candidate(candidate)
                .status("PENDING")
                .resumeFileName(fileName)
                .location(location)
                .tenthPercentage(tenthPercentage)
                .twelfthPercentage(twelfthPercentage)
                .ugPercentage(ugPercentage)
                .workExperience(workExperience)
                .technicalSkills(technicalSkills)
                .build();

        applicationRepository.save(application);

        return ResponseEntity.ok(new MessageResponse("Applied successfully!"));
    }

    @GetMapping("/resume/{fileName:.+}")
    public ResponseEntity<Resource> downloadResume(@PathVariable String fileName) {
        try {
            Path filePath = fileStorageService.getFilePath(fileName);
            Resource resource = new UrlResource(filePath.toUri());

            if (resource.exists()) {
                return ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resource.getFilename() + "\"")
                        .body(resource);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception ex) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/my")
    public ResponseEntity<?> getMyApplications() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User candidate = userRepository.findById(userDetails.getId()).orElse(null);

        if (candidate == null || candidate.getRole() != Role.ROLE_CANDIDATE) {
            return ResponseEntity.status(403).body(new MessageResponse("Error: Unauthorized."));
        }

        List<Application> applications = applicationRepository.findByCandidate(candidate);
        List<ApplicationResponse> response = applications.stream().map(this::mapToResponse).collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/job/{jobId}")
    public ResponseEntity<?> getJobApplications(@PathVariable Long jobId) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User recruiter = userRepository.findById(userDetails.getId()).orElse(null);

        Optional<Job> jobOptional = jobRepository.findById(jobId);
        if (jobOptional.isEmpty()) {
            return ResponseEntity.status(404).body(new MessageResponse("Error: Job not found."));
        }

        Job job = jobOptional.get();

        if (recruiter == null || job.getRecruiter().getId().longValue() != recruiter.getId().longValue()) {
            return ResponseEntity.status(403).body(new MessageResponse("Error: You are not authorized to view applications for this job."));
        }

        List<Application> applications = applicationRepository.findByJob(job);
        List<ApplicationResponse> response = applications.stream().map(this::mapToResponse).collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{applicationId}/status")
    public ResponseEntity<?> updateApplicationStatus(@PathVariable Long applicationId, @RequestParam String status) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User recruiter = userRepository.findById(userDetails.getId()).orElse(null);

        Optional<Application> applicationOptional = applicationRepository.findById(applicationId);
        if (applicationOptional.isEmpty()) {
            return ResponseEntity.status(404).body(new MessageResponse("Error: Application not found."));
        }

        Application application = applicationOptional.get();
        Job job = application.getJob();

        if (recruiter == null || job.getRecruiter().getId().longValue() != recruiter.getId().longValue()) {
            return ResponseEntity.status(403).body(new MessageResponse("Error: You are not authorized to update this application."));
        }

        if (!status.equalsIgnoreCase("SHORTLISTED") && !status.equalsIgnoreCase("REJECTED") && !status.equalsIgnoreCase("IN_PROGRESS") && !status.equalsIgnoreCase("PENDING")) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Invalid status. Must be SHORTLISTED, REJECTED, IN_PROGRESS, or PENDING."));
        }

        application.setStatus(status.toUpperCase());
        applicationRepository.save(application);

        return ResponseEntity.ok(new MessageResponse("Application status updated to " + status.toUpperCase()));
    }

    private ApplicationResponse mapToResponse(Application app) {
        return ApplicationResponse.builder()
                .id(app.getId())
                .jobId(app.getJob().getId())
                .jobTitle(app.getJob().getTitle())
                .company(app.getJob().getCompany())
                .candidateId(app.getCandidate().getId())
                .candidateName(app.getCandidate().getName())
                .candidateEmail(app.getCandidate().getEmail())
                .status(app.getStatus())
                .appliedAt(app.getAppliedAt())
                .resumeFileName(app.getResumeFileName())
                .location(app.getLocation())
                .tenthPercentage(app.getTenthPercentage())
                .twelfthPercentage(app.getTwelfthPercentage())
                .ugPercentage(app.getUgPercentage())
                .workExperience(app.getWorkExperience())
                .technicalSkills(app.getTechnicalSkills())
                .build();
    }
}
