package com.smarthire.controller;

import com.smarthire.entity.Job;
import com.smarthire.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping({"/api/jobs", "/jobs"})
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class JobController {

    @Autowired
    private JobService jobService;

    // ADD JOB
    @PostMapping
    public Job addJob(@RequestBody Job job) {

        System.out.println("========== ADD JOB ==========");
        System.out.println("Title : " + job.getTitle());
        System.out.println("Company : " + job.getCompanyName());
        System.out.println("Location : " + job.getLocation());
        System.out.println("Salary : " + job.getSalary());
        System.out.println("Description : " + job.getDescription());
        System.out.println("Posted By : " + job.getPostedBy());

        try {
            Job savedJob = jobService.saveJob(job);

            System.out.println("Job Saved Successfully");

            return savedJob;

        } catch (Exception e) {

            e.printStackTrace();

            throw new RuntimeException(e.getMessage());
        }
    }

    // GET ALL JOBS
    @GetMapping
    public List<Job> getAllJobs() {
        return jobService.getAllJobs();
    }

    // GET JOB BY ID
    @GetMapping("/{id}")
    public Job getJobById(@PathVariable Integer id) {
        return jobService.getJobById(id);
    }

    // UPDATE JOB
    @PutMapping("/{id}")
    public Job updateJob(@PathVariable Integer id, @RequestBody Job job) {
        return jobService.updateJob(id, job);
    }

    // DELETE JOB
    @DeleteMapping("/{id}")
    public String deleteJob(@PathVariable Integer id) {

        jobService.deleteJob(id);

        return "Job Deleted Successfully";
    }

}