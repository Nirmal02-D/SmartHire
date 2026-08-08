import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function MyApplications() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchMyApplications();
  }, []);

  const fetchMyApplications = async () => {
    if (!userId) {
      setError("User session not found. Please log in again.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      // 1. Fetch user applications from backend
      const appRes = await api.get(`/api/applications/user/${userId}`);
      
      // 2. Fetch all jobs to map details
      const jobsRes = await api.get("/api/jobs");

      setApplications(appRes.data || []);
      setJobs(jobsRes.data || []);

    } catch (err) {
      console.error("Error loading applications:", err);
      setError(
        err.response && err.response.data
          ? (typeof err.response.data === "string" ? err.response.data : err.response.data.message)
          : "Unable to load applications. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const getJobDetails = (jobId) => {
    return jobs.find((job) => String(job.id) === String(jobId));
  };

  const getStatusBadgeClass = (status) => {
    switch ((status || "").toUpperCase()) {
      case "SHORTLISTED":
        return "badge-shortlisted";
      case "REJECTED":
        return "badge-rejected";
      case "HIRED":
        return "badge-hired";
      default:
        return "badge-applied";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = Array.isArray(dateString)
        ? new Date(dateString[0], dateString[1] - 1, dateString[2], dateString[3] || 0, dateString[4] || 0)
        : new Date(dateString);
      return isNaN(date.getTime()) ? String(dateString) : date.toLocaleString();
    } catch {
      return String(dateString);
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="main-wrapper">
        <div className="dashboard-header">
          <div className="dashboard-title">
            <h1>My Submitted Applications</h1>
            <p>Track the real-time status and submitted details of your job applications</p>
          </div>

          <button className="btn btn-secondary" onClick={() => navigate("/applicant-dashboard")}>
            ← Back to Dashboard
          </button>
        </div>

        {error && (
          <div className="alert alert-danger" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>{error}</span>
            <button className="btn btn-secondary btn-sm" onClick={fetchMyApplications}>Retry</button>
          </div>
        )}

        {loading ? (
          <div className="card" style={{ textAlign: "center", padding: "3rem" }}>
            <p style={{ color: "var(--text-muted)" }}>Loading your job applications...</p>
          </div>
        ) : applications.length === 0 ? (
          <div className="empty-state">
            <h3>No applications submitted yet</h3>
            <p style={{ margin: "1rem 0" }}>You haven't applied to any job openings yet.</p>
            <button className="btn btn-primary" onClick={() => navigate("/applicant-dashboard")}>
              Explore Available Jobs →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2">
            {applications.map((app) => {
              const job = getJobDetails(app.jobId);

              return (
                <div key={app.id} className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                      <h3 className="card-title">{job ? job.title : `Job #${app.jobId}`}</h3>
                      <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                        {app.status || "APPLIED"}
                      </span>
                    </div>

                    {job && (
                      <>
                        <p style={{ fontWeight: "700", color: "var(--primary)", fontSize: "0.95rem", marginBottom: "0.5rem" }}>
                          🏢 {job.companyName} &nbsp;•&nbsp; 📍 {job.location}
                        </p>
                        <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
                          💰 Salary: ₹{job.salary ? job.salary.toLocaleString() : "N/A"}
                        </p>
                      </>
                    )}

                    {/* Submitted details summary */}
                    <div style={{ background: "#f8fafc", border: "1px solid var(--border)", borderRadius: "8px", padding: "0.75rem", margin: "0.75rem 0", fontSize: "0.85rem" }}>
                      <p style={{ fontWeight: "700", color: "var(--text-main)", marginBottom: "0.2rem" }}>📋 Your Submitted Profile:</p>
                      {app.phone && <p style={{ color: "var(--text-muted)" }}>📞 Phone: {app.phone}</p>}
                      {app.qualification && <p style={{ color: "var(--text-muted)" }}>🎓 Qualification: {app.qualification}</p>}
                      {app.experience && <p style={{ color: "var(--text-muted)" }}>💼 Experience: {app.experience}</p>}
                      {app.skills && <p style={{ color: "var(--text-muted)" }}>⚡ Skills: {app.skills}</p>}
                      {app.coverLetter && <p style={{ color: "var(--text-muted)", fontStyle: "italic", marginTop: "0.2rem" }}>📝 Note: "{app.coverLetter}"</p>}
                    </div>
                  </div>

                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: "0.85rem", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                    <span>Application ID: #{app.id}</span>
                    <span>Applied: {formatDate(app.appliedAt)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyApplications;