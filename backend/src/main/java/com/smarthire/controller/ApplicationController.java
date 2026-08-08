package com.smarthire.controller;

import com.smarthire.dto.ApplicationResponseDTO;
import com.smarthire.entity.JobApplication;
import com.smarthire.service.ApplicationService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import java.util.Map;

@RestController
@RequestMapping({"/api/applications", "/applications"})
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;


    // =====================================================
    // TEST
    // =====================================================

    @GetMapping("/test")
    public String test() {
        return "Application Controller Working";
    }


    // =====================================================
    // APPLY JOB
    // =====================================================

    @PostMapping({"", "/apply"})
    public JobApplication applyJob(
            @RequestBody JobApplication application) {

        return applicationService.applyJob(application);
    }


    // =====================================================
    // APPLY + JOB DETAILS
    // =====================================================

    @PostMapping("/apply-with-details")
    public ApplicationResponseDTO applyWithDetails(
            @RequestBody JobApplication application) {

        return applicationService.applyJobWithDetails(application);
    }


    // =====================================================
    // GET ALL APPLICATIONS
    // =====================================================

    @GetMapping
    public List<JobApplication> getAllApplications() {

        return applicationService.getAllApplications();
    }


    // =====================================================
    // GET ALL APPLICATIONS WITH DETAILS
    // =====================================================

    @GetMapping("/all-details")
    public List<ApplicationResponseDTO> getAllApplicationsWithDetails() {

        return applicationService.getAllApplicationsWithDetails();
    }


    // =====================================================
    // GET APPLICATIONS BY USER
    // =====================================================

    @GetMapping("/user/{userId}")
    public List<JobApplication> getApplicationsByUser(
            @PathVariable Integer userId) {

        return applicationService.getApplicationsByUserId(userId);
    }


    // =====================================================
    // GET APPLICATIONS BY JOB WITH DETAILS
    // =====================================================

    @GetMapping("/job/{jobId}")
    public List<ApplicationResponseDTO> getApplicationsByJob(
            @PathVariable Integer jobId) {

        return applicationService
                .getApplicationsByJobWithDetails(jobId);
    }


    // =====================================================
    // UPDATE APPLICATION STATUS
    // =====================================================

    @PutMapping("/{id}/status")
    public JobApplication updateApplicationStatus(
            @PathVariable Integer id,
            @RequestBody Map<String, String> body) {

        String status = body.get("status");
        if (status == null || status.isBlank()) {
            throw new RuntimeException("Status is required");
        }

        return applicationService.updateApplicationStatus(id, status);
    }


    // =====================================================
    // PAGINATION
    // =====================================================

    @GetMapping("/user/{userId}/page")
    public Page<JobApplication> getUserApplicationsPage(
            @PathVariable Integer userId,
            @RequestParam int page,
            @RequestParam int size) {

        return applicationService
                .getApplicationsByUserIdPaginated(
                        userId,
                        page,
                        size
                );
    }
}