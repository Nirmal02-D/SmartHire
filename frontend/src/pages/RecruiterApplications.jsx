import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function RecruiterApplications() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchApplications();
  }, [jobId]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/api/applications/job/${jobId}`);
      setApplications(response.data || []);

    } catch (err) {
      console.error("APPLICATION ERROR:", err);
      if (err.response && err.response.status === 401) {
        setError("Unauthorized - Please log in again");
      } else {
        setError("Unable to load applications for this job.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (applicationId, newStatus) => {
    setUpdatingId(applicationId);
    setError("");
    setSuccess("");

    try {
      // Send PUT request to update status in backend database
      await api.put(`/api/applications/${applicationId}/status`, {
        status: newStatus,
      });

      setSuccess(`Application #${applicationId} status updated to ${newStatus}`);
      
      // Update state locally
      setApplications((prev) =>
        prev.map((app) =>
          app.applicationId === applicationId ? { ...app, status: newStatus } : app
        )
      );

      setTimeout(() => setSuccess(""), 3000);

    } catch (err) {
      console.error("Update Status Error:", err);
      setError("Failed to update application status.");
    } finally {
      setUpdatingId(null);
    }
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
            <h1>Candidate Applications</h1>
            <p>Review candidate submission details and update status for Job Opening #{jobId}</p>
          </div>

          <button className="btn btn-secondary" onClick={() => navigate("/recruiter-dashboard")}>
            ← Back to Dashboard
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {loading ? (
          <div className="card" style={{ textAlign: "center", padding: "3rem" }}>
            <p style={{ color: "var(--text-muted)" }}>Loading applicant submissions...</p>
          </div>
        ) : applications.length === 0 ? (
          <div className="empty-state">
            <h3>No candidate applications found</h3>
            <p>There are no applications submitted for this job opening yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2">
            {applications.map((app) => (
              <div key={app.applicationId} className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                    <div>
                      <h3 className="card-title" style={{ fontSize: "1.2rem", color: "var(--text-main)" }}>
                        👤 {app.applicantName || `Applicant #${app.userId}`}
                      </h3>
                      <p style={{ fontSize: "0.875rem", color: "var(--primary)", fontWeight: "600" }}>
                        ✉️ {app.applicantEmail || "N/A"} {app.phone ? ` • 📞 ${app.phone}` : ""}
                      </p>
                    </div>

                    <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                      {app.status || "APPLIED"}
                    </span>
                  </div>

                  {/* Candidate Form Submission Info */}
                  <div style={{ background: "#f1f5f9", borderRadius: "10px", padding: "0.9rem", margin: "0.85rem 0", fontSize: "0.875rem" }}>
                    <p style={{ fontWeight: "700", color: "var(--text-main)", marginBottom: "0.35rem" }}>
                      🎓 Qualification: <span style={{ fontWeight: "500", color: "var(--text-muted)" }}>{app.qualification || "Not provided"}</span>
                    </p>
                    <p style={{ fontWeight: "700", color: "var(--text-main)", marginBottom: "0.35rem" }}>
                      💼 Experience: <span style={{ fontWeight: "500", color: "var(--text-muted)" }}>{app.experience || "Not provided"}</span>
                    </p>
                    <p style={{ fontWeight: "700", color: "var(--text-main)", marginBottom: "0.35rem" }}>
                      ⚡ Skills: <span style={{ fontWeight: "500", color: "var(--text-muted)" }}>{app.skills || "Not provided"}</span>
                    </p>
                    {app.coverLetter && (
                      <div style={{ marginTop: "0.5rem", borderTop: "1px dashed #cbd5e1", paddingTop: "0.5rem" }}>
                        <p style={{ fontWeight: "700", color: "var(--text-main)", marginBottom: "0.2rem" }}>📝 Bio / Cover Note:</p>
                        <p style={{ fontStyle: "italic", color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: "1.4" }}>"{app.coverLetter}"</p>
                      </div>
                    )}
                  </div>

                  <div style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>
                    <p>🎯 <strong>Position:</strong> {app.jobTitle} ({app.companyName})</p>
                  </div>
                </div>

                <div>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
                    Applied Date: {formatDate(app.appliedAt)}
                  </p>

                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: "0.85rem" }}>
                    <p style={{ fontSize: "0.85rem", fontWeight: "700", marginBottom: "0.5rem", color: "var(--text-main)" }}>
                      Update Candidate Status:
                    </p>

                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => handleUpdateStatus(app.applicationId, "SHORTLISTED")}
                        disabled={updatingId === app.applicationId || app.status === "SHORTLISTED"}
                      >
                        ⭐ Shortlist
                      </button>

                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleUpdateStatus(app.applicationId, "HIRED")}
                        disabled={updatingId === app.applicationId || app.status === "HIRED"}
                      >
                        🎉 Hire
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleUpdateStatus(app.applicationId, "REJECTED")}
                        disabled={updatingId === app.applicationId || app.status === "REJECTED"}
                      >
                        ❌ Reject
                      </button>

                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleUpdateStatus(app.applicationId, "APPLIED")}
                        disabled={updatingId === app.applicationId || app.status === "APPLIED"}
                      >
                        🔄 Reset
                      </button>
                    </div>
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

export default RecruiterApplications;