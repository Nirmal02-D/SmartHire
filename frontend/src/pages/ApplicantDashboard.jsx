import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function ApplicantDashboard() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [appliedJobIds, setAppliedJobIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [applyingJob, setApplyingJob] = useState(null); // Job currently being applied for (modal state)
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  // Application form fields
  const [applicationForm, setApplicationForm] = useState({
    phone: "",
    qualification: "B.Tech / B.E.",
    experience: "Fresher (0 years)",
    skills: "",
    coverLetter: "",
  });

  const userId = localStorage.getItem("userId");
  const fullName = localStorage.getItem("fullName");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch available jobs
      const jobsRes = await api.get("/api/jobs");
      setJobs(jobsRes.data || []);

      // Fetch user's existing applications
      if (userId) {
        try {
          const appRes = await api.get(`/api/applications/user/${userId}`);
          if (Array.isArray(appRes.data)) {
            const ids = new Set(appRes.data.map((app) => app.jobId));
            setAppliedJobIds(ids);
          }
        } catch (e) {
          console.warn("Could not pre-fetch user application status", e);
        }
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
      setFeedback({ type: "danger", message: "Unable to load jobs from backend." });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenApplyModal = (job) => {
    if (!userId) {
      alert("Session expired. Please login again.");
      navigate("/login");
      return;
    }
    setApplyingJob(job);
    setFeedback({ type: "", message: "" });
  };

  const handleCloseModal = () => {
    setApplyingJob(null);
  };

  const handleFormChange = (e) => {
    setApplicationForm({
      ...applicationForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!applyingJob) return;

    setSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      await api.post("/api/applications/apply", {
        userId: Number(userId),
        jobId: applyingJob.id,
        status: "APPLIED",
        phone: applicationForm.phone,
        qualification: applicationForm.qualification,
        experience: applicationForm.experience,
        skills: applicationForm.skills,
        coverLetter: applicationForm.coverLetter,
      });

      setFeedback({
        type: "success",
        message: `Application submitted successfully for "${applyingJob.title}"!`,
      });
      setAppliedJobIds((prev) => new Set([...prev, applyingJob.id]));

      // Reset form & close modal
      setApplicationForm({
        phone: "",
        qualification: "B.Tech / B.E.",
        experience: "Fresher (0 years)",
        skills: "",
        coverLetter: "",
      });
      setApplyingJob(null);

    } catch (error) {
      console.error("Application Error:", error);
      const msg = error.response && error.response.data
        ? (typeof error.response.data === "string" ? error.response.data : error.response.data.message)
        : "Failed to submit application";

      setFeedback({ type: "danger", message: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="main-wrapper">
        <div className="dashboard-header">
          <div className="dashboard-title">
            <h1>Applicant Dashboard</h1>
            <p>Welcome back, <strong>{fullName || "Applicant"}</strong>! Explore open opportunities below.</p>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button className="btn btn-primary" onClick={() => navigate("/my-applications")}>
              📋 My Applications ({appliedJobIds.size})
            </button>
          </div>
        </div>

        {feedback.message && (
          <div className={`alert alert-${feedback.type}`}>
            {feedback.message}
          </div>
        )}

        <div style={{ marginTop: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h2>Available Job Openings</h2>
            <span style={{ fontSize: "0.9rem", color: "var(--text-muted)", fontWeight: "600" }}>
              {jobs.length} jobs available
            </span>
          </div>

          {loading ? (
            <div className="card" style={{ textAlign: "center", padding: "3rem" }}>
              <p style={{ color: "var(--text-muted)" }}>Loading latest job postings...</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="empty-state">
              <h3>No jobs posted yet</h3>
              <p>Check back later for new career opportunities.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2">
              {jobs.map((job) => {
                const isApplied = appliedJobIds.has(job.id);

                return (
                  <div key={job.id} className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                        <h3 className="card-title">{job.title}</h3>
                        <span className="badge badge-applied">₹{job.salary ? job.salary.toLocaleString() : "N/A"}</span>
                      </div>

                      <p style={{ fontWeight: "700", color: "var(--primary)", fontSize: "0.95rem", marginBottom: "0.5rem" }}>
                        🏢 {job.companyName} &nbsp;•&nbsp; 📍 {job.location}
                      </p>

                      <p style={{ color: "var(--text-muted)", fontSize: "0.925rem", margin: "1rem 0", lineHeight: "1.5" }}>
                        {job.description}
                      </p>
                    </div>

                    <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", marginTop: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        Posted By Admin #{job.postedBy}
                      </span>

                      {isApplied ? (
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <span className="badge badge-hired" style={{ padding: "0.4rem 0.65rem", fontSize: "0.75rem" }}>
                            Applied
                          </span>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleOpenApplyModal(job)}
                          >
                            Re-Apply / Form →
                          </button>
                        </div>
                      ) : (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleOpenApplyModal(job)}
                        >
                          Apply Now →
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* APPLICATION FORM MODAL */}
      {applyingJob && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(15, 23, 42, 0.6)",
            backdropFilter: "blur(4px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            padding: "1rem",
          }}
        >
          <div className="card" style={{ maxWidth: "550px", width: "100%", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
              <div>
                <h2 style={{ fontSize: "1.35rem", fontWeight: "800" }}>Apply for {applyingJob.title}</h2>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>🏢 {applyingJob.companyName} • 📍 {applyingJob.location}</p>
              </div>
              <button
                onClick={handleCloseModal}
                style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "var(--text-muted)" }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label className="form-label">Phone / Contact Number *</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  value={applicationForm.phone}
                  onChange={handleFormChange}
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div className="grid grid-cols-2">
                <div className="form-group">
                  <label className="form-label">Highest Qualification *</label>
                  <select
                    name="qualification"
                    className="form-control"
                    value={applicationForm.qualification}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="B.Tech / B.E.">B.Tech / B.E.</option>
                    <option value="M.Tech / M.E.">M.Tech / M.E.</option>
                    <option value="MCA / BCA">MCA / BCA</option>
                    <option value="B.Sc / M.Sc">B.Sc / M.Sc</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Other">Other Degree</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Total Experience *</label>
                  <select
                    name="experience"
                    className="form-control"
                    value={applicationForm.experience}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="Fresher (0 years)">Fresher (0 years)</option>
                    <option value="1-2 Years">1-2 Years</option>
                    <option value="3-5 Years">3-5 Years</option>
                    <option value="5+ Years">5+ Years</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Key Skills / Tech Stack *</label>
                <input
                  type="text"
                  name="skills"
                  className="form-control"
                  value={applicationForm.skills}
                  onChange={handleFormChange}
                  placeholder="e.g. Java, Spring Boot, React, SQL, HTML/CSS"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Cover Note / Bio / Portfolio Link</label>
                <textarea
                  name="coverLetter"
                  className="form-control"
                  value={applicationForm.coverLetter}
                  onChange={handleFormChange}
                  rows="3"
                  placeholder="Briefly describe why you are a good fit for this role or add portfolio/GitHub links..."
                />
              </div>

              <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end", marginTop: "1.5rem" }}>
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? "Submitting Application..." : "Submit Application →"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApplicantDashboard;