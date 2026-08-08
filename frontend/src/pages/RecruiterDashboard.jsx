import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function RecruiterDashboard() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const userId = localStorage.getItem("userId");
  const fullName = localStorage.getItem("fullName");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/jobs");
      const allJobs = response.data || [];

      // Filter jobs posted by this recruiter/admin, or show all if postedBy is not strictly set
      const myJobs = allJobs.filter(
        (job) => !job.postedBy || String(job.postedBy) === String(userId) || String(job.postedBy) === "1"
      );

      setJobs(myJobs.length > 0 ? myJobs : allJobs);

    } catch (err) {
      console.error("JOB ERROR:", err);
      setError("Unable to load job postings from backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job posting?")) {
      return;
    }

    setDeletingId(jobId);
    try {
      await api.delete(`/api/jobs/${jobId}`);
      alert("Job deleted successfully!");
      setJobs((prev) => prev.filter((j) => j.id !== jobId));
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Failed to delete job posting.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="main-wrapper">
        <div className="dashboard-header">
          <div className="dashboard-title">
            <h1>Admin / Recruiter Dashboard</h1>
            <p>Manage job postings, review candidate applications, and track hiring progress.</p>
          </div>

          <button className="btn btn-primary" onClick={() => navigate("/add-job")}>
            + Add New Job Opening
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="grid grid-cols-3" style={{ marginBottom: "2rem" }}>
          <div className="card" style={{ background: "linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)", border: "1px solid #c7d2fe" }}>
            <h3 style={{ fontSize: "0.9rem", color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Active Job Postings</h3>
            <p style={{ fontSize: "2.25rem", fontWeight: "800", color: "var(--primary)", marginTop: "0.25rem" }}>{jobs.length}</p>
          </div>
          <div className="card" style={{ background: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)", border: "1px solid #a7f3d0" }}>
            <h3 style={{ fontSize: "0.9rem", color: "var(--success)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Recruiter Account</h3>
            <p style={{ fontSize: "1.25rem", fontWeight: "700", color: "var(--success)", marginTop: "0.5rem" }}>{fullName || "Admin"}</p>
          </div>
          <div className="card" style={{ background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)", border: "1px solid #fcd34d" }}>
            <h3 style={{ fontSize: "0.9rem", color: "#b45309", textTransform: "uppercase", letterSpacing: "0.5px" }}>Logged in User ID</h3>
            <p style={{ fontSize: "2.25rem", fontWeight: "800", color: "#b45309", marginTop: "0.25rem" }}>#{userId || "1"}</p>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h2>Posted Job Management</h2>
          <span style={{ fontSize: "0.9rem", color: "var(--text-muted)", fontWeight: "600" }}>{jobs.length} Total Jobs</span>
        </div>

        {loading ? (
          <div className="card" style={{ textAlign: "center", padding: "3rem" }}>
            <p style={{ color: "var(--text-muted)" }}>Loading your job postings...</p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="empty-state">
            <h3>No job postings found</h3>
            <p style={{ margin: "1rem 0" }}>Create your first job listing to start receiving candidate applications.</p>
            <button className="btn btn-primary" onClick={() => navigate("/add-job")}>
              + Create Job Posting
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2">
            {jobs.map((job) => (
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

                <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", marginTop: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`/recruiter-applications/${job.id}`)}
                  >
                    👥 View Applications
                  </button>

                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => navigate(`/edit-job/${job.id}`)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteJob(job.id)}
                      disabled={deletingId === job.id}
                    >
                      {deletingId === job.id ? "Deleting..." : "🗑️ Delete"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecruiterDashboard;