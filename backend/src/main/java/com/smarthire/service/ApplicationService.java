package com.smarthire.service;

import com.smarthire.dto.ApplicationResponseDTO;
import com.smarthire.entity.Job;
import com.smarthire.entity.JobApplication;
import com.smarthire.entity.User;
import com.smarthire.repository.ApplicationRepository;
import com.smarthire.repository.JobRepository;
import com.smarthire.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;


    // =====================================================
    // APPLY JOB
    // =====================================================

    public JobApplication applyJob(JobApplication application) {

        // Prevent duplicate application
        if (applicationRepository.existsByJobIdAndUserId(
                application.getJobId(),
                application.getUserId())) {

            throw new RuntimeException(
                    "You have already applied for this job."
            );
        }

        application.setStatus("APPLIED");
        application.setAppliedAt(LocalDateTime.now());

        return applicationRepository.save(application);
    }


    // =====================================================
    // GET ALL APPLICATIONS
    // =====================================================

    public List<JobApplication> getAllApplications() {

        return applicationRepository.findAll();
    }


    // =====================================================
    // GET APPLICATIONS BY USER
    // =====================================================

    public List<JobApplication> getApplicationsByUserId(Integer userId) {

        return applicationRepository.findByUserId(userId);
    }


    // =====================================================
    // GET APPLICATIONS BY JOB
    // =====================================================

    public List<JobApplication> getApplicationsByJobId(Integer jobId) {

        return applicationRepository.findByJobId(jobId);
    }


    // =====================================================
    // GET APPLICATION DETAILS
    // =====================================================

    public ApplicationResponseDTO getApplicationDetails(
            JobApplication application) {

        ApplicationResponseDTO dto =
                new ApplicationResponseDTO();

        // Application details
        dto.setApplicationId(application.getId());
        dto.setJobId(application.getJobId());
        dto.setUserId(application.getUserId());
        dto.setStatus(application.getStatus());
        dto.setAppliedAt(application.getAppliedAt());

        // Extra Applicant Form Details
        dto.setPhone(application.getPhone());
        dto.setExperience(application.getExperience());
        dto.setQualification(application.getQualification());
        dto.setSkills(application.getSkills());
        dto.setCoverLetter(application.getCoverLetter());


        // =================================================
        // GET APPLICANT DETAILS
        // =================================================

        User user = userRepository
                .findById(application.getUserId())
                .orElse(null);

        if (user != null) {

            dto.setApplicantName(user.getFullName());
            dto.setApplicantEmail(user.getEmail());
        }


        // =================================================
        // GET JOB DETAILS
        // =================================================

        Job job = jobRepository
                .findById(application.getJobId())
                .orElse(null);

        if (job != null) {

            dto.setJobTitle(job.getTitle());
            dto.setCompanyName(job.getCompanyName());
            dto.setLocation(job.getLocation());
            dto.setSalary(job.getSalary());
        }


        return dto;
    }


    // =====================================================
    // GET APPLICATIONS BY JOB WITH DETAILS
    // =====================================================

    public List<ApplicationResponseDTO> getApplicationsByJobWithDetails(
            Integer jobId) {

        List<JobApplication> applications =
                applicationRepository.findByJobId(jobId);

        List<ApplicationResponseDTO> response =
                new ArrayList<>();

        for (JobApplication application : applications) {

            response.add(
                    getApplicationDetails(application)
            );
        }

        return response;
    }


    // =====================================================
    // PAGINATION
    // =====================================================

    public Page<JobApplication> getApplicationsByUserIdPaginated(
            Integer userId,
            int page,
            int size) {

        Pageable pageable =
                PageRequest.of(page, size);

        return applicationRepository.findByUserId(
                userId,
                pageable
        );
    }


    // =====================================================
    // APPLY + JOB DETAILS
    // =====================================================

    public ApplicationResponseDTO applyJobWithDetails(
            JobApplication application) {

        JobApplication savedApplication =
                applyJob(application);

        return getApplicationDetails(savedApplication);
    }


    // =====================================================
    // UPDATE APPLICATION STATUS
    // =====================================================

    public JobApplication updateApplicationStatus(Integer applicationId, String status) {

        JobApplication application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found with id: " + applicationId));

        application.setStatus(status);
        return applicationRepository.save(application);
    }


    // =====================================================
    // GET ALL APPLICATIONS WITH DETAILS
    // =====================================================

    public List<ApplicationResponseDTO> getAllApplicationsWithDetails() {

        List<JobApplication> applications = applicationRepository.findAll();
        List<ApplicationResponseDTO> response = new ArrayList<>();

        for (JobApplication application : applications) {
            response.add(getApplicationDetails(application));
        }

        return response;
    }
}