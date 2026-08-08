package com.smarthire.repository;

import com.smarthire.entity.JobApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationRepository extends JpaRepository<JobApplication, Integer> {

    // Get all applications by user
    List<JobApplication> findByUserId(Integer userId);

    // Pagination
    Page<JobApplication> findByUserId(Integer userId, Pageable pageable);

    // Get all applications for a job
    List<JobApplication> findByJobId(Integer jobId);

    // Check duplicate application
    boolean existsByJobIdAndUserId(Integer jobId, Integer userId);

}