import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Jobs() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await api.get("/api/jobs");
      setJobs(response.data || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter((job) =>
    (job.title || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (job.companyName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (job.location || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Navbar />

      <div className="main-wrapper">
        <div className="dashboard-header">
          <div className="dashboard-title">
            <h1>Browse Job Openings</h1>
            <p>Find your next career opportunity</p>
          </div>
        </div>

        <div className="card" style={{ marginBottom: "1.5rem" }}>
          <input
            type="text"
            className="form-control"
            placeholder="Search by job title, company, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="card" style={{ textAlign: "center", padding: "3rem" }}>
            <p style={{ color: "var(--text-muted)" }}>Loading jobs...</p>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="empty-state">
            <h3>No matching jobs found</h3>
            <p>Try adjusting your search criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2">
            {filteredJobs.map((job) => (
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

                <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", marginTop: "1rem", display: "flex", justifyContent: "flex-end" }}>
                  {!token ? (
                    <button className="btn btn-primary btn-sm" onClick={() => navigate("/login")}>
                      Sign In to Apply →
                    </button>
                  ) : (role || "").toUpperCase() === "APPLICANT" ? (
                    <button className="btn btn-primary btn-sm" onClick={() => navigate("/applicant-dashboard")}>
                      Go to Dashboard to Apply →
                    </button>
                  ) : (
                    <button className="btn btn-secondary btn-sm" onClick={() => navigate("/recruiter-dashboard")}>
                      Manage Postings →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Jobs;