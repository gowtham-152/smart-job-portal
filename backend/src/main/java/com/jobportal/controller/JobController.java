package com.jobportal.controller;

import com.jobportal.dto.JobRequest;
import com.jobportal.dto.JobResponse;
import com.jobportal.dto.MessageResponse;
import com.jobportal.entity.Job;
import com.jobportal.entity.Role;
import com.jobportal.entity.User;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "*", maxAge = 3600)
public class JobController {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> createJob(@RequestBody JobRequest jobRequest) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElse(null);

        if (user == null || user.getRole() != Role.ROLE_RECRUITER) {
            return ResponseEntity.status(403).body(new MessageResponse("Error: Only recruiters can post jobs."));
        }

        Job job = Job.builder()
                .title(jobRequest.getTitle())
                .description(jobRequest.getDescription())
                .company(jobRequest.getCompany())
                .location(jobRequest.getLocation())
                .recruiter(user)
                .build();

        jobRepository.save(job);

        return ResponseEntity.ok(new MessageResponse("Job posted successfully!"));
    }

    @GetMapping
    public ResponseEntity<List<JobResponse>> getAllJobs(@RequestParam(required = false) String search) {
        List<Job> jobs;
        if (search != null && !search.isEmpty()) {
            jobs = jobRepository.findByTitleContainingIgnoreCaseOrCompanyContainingIgnoreCase(search, search);
        } else {
            jobs = jobRepository.findAll();
        }

        List<JobResponse> response = jobs.stream().map(this::mapToResponse).collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/my-posts")
    public ResponseEntity<?> getMyPostedJobs() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User user = userRepository.findById(userDetails.getId()).orElse(null);

        if (user == null || user.getRole() != Role.ROLE_RECRUITER) {
            return ResponseEntity.status(403).body(new MessageResponse("Error: Unauthorized."));
        }

        List<Job> jobs = jobRepository.findByRecruiter(user);
        List<JobResponse> response = jobs.stream().map(this::mapToResponse).collect(Collectors.toList());
        
        return ResponseEntity.ok(response);
    }

    private JobResponse mapToResponse(Job job) {
        return JobResponse.builder()
                .id(job.getId())
                .title(job.getTitle())
                .description(job.getDescription())
                .company(job.getCompany())
                .location(job.getLocation())
                .recruiterId(job.getRecruiter().getId())
                .recruiterName(job.getRecruiter().getName())
                .build();
    }
}
