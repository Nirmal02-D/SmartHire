package com.smarthire.service;

import com.smarthire.entity.Job;
import com.smarthire.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    // Save Job
    public Job saveJob(Job job) {
        return jobRepository.save(job);
    }

    // Get All Jobs
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    // Get Job By Id
    public Job getJobById(Integer id) {
        return jobRepository.findById(id).orElse(null);
    }

    // Delete Job
    public void deleteJob(Integer id) {
        jobRepository.deleteById(id);
    }

    // Update Job
    public Job updateJob(Integer id, Job updatedJob) {
        Job existingJob = getJobById(id);
        if (existingJob == null) {
            throw new RuntimeException("Job not found with id: " + id);
        }
        if (updatedJob.getTitle() != null) existingJob.setTitle(updatedJob.getTitle());
        if (updatedJob.getCompanyName() != null) existingJob.setCompanyName(updatedJob.getCompanyName());
        if (updatedJob.getLocation() != null) existingJob.setLocation(updatedJob.getLocation());
        if (updatedJob.getSalary() != null) existingJob.setSalary(updatedJob.getSalary());
        if (updatedJob.getDescription() != null) existingJob.setDescription(updatedJob.getDescription());
        return jobRepository.save(existingJob);
    }
}