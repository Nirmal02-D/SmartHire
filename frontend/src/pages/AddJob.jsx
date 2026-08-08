import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function AddJob() {
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    companyName: "",
    location: "",
    salary: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const userId = localStorage.getItem("userId");

    try {
      const response = await api.post("/api/jobs", {
        title: job.title,
        companyName: job.companyName,
        location: job.location,
        salary: Number(job.salary),
        description: job.description,
        postedBy: Number(userId),
      });

      console.log("Job Added:", response.data);
      alert("Job posted successfully!");
      navigate("/recruiter-dashboard");

    } catch (err) {
      console.error("Add Job Error:", err);
      setError(
        err.response && err.response.data
          ? (typeof err.response.data === "string" ? err.response.data : err.response.data.message)
          : "Failed to post new job"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="main-wrapper">
        <div style={{ maxWidth: "650px", margin: "0 auto" }}>
          <div className="dashboard-header" style={{ marginBottom: "1.5rem" }}>
            <div className="dashboard-title">
              <h1>Post a New Job</h1>
              <p>Create a new position for job seekers to apply</p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate("/recruiter-dashboard")}>
              ← Back to Dashboard
            </button>
          </div>

          <div className="card">
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Job Title</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={job.title}
                  onChange={handleChange}
                  placeholder="e.g. Senior Software Engineer"
                  required
                />
              </div>

              <div className="grid grid-cols-2">
                <div className="form-group">
                  <label className="form-label">Company Name</label>
                  <input
                    type="text"
                    name="companyName"
                    className="form-control"
                    value={job.companyName}
                    onChange={handleChange}
                    placeholder="e.g. Acme Corp"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    name="location"
                    className="form-control"
                    value={job.location}
                    onChange={handleChange}
                    placeholder="e.g. Bangalore, KA / Hybrid"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Salary (₹ per annum)</label>
                <input
                  type="number"
                  name="salary"
                  className="form-control"
                  value={job.salary}
                  onChange={handleChange}
                  placeholder="e.g. 1000000"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Job Description</label>
                <textarea
                  name="description"
                  className="form-control"
                  value={job.description}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Provide key details regarding duties, required qualifications, tech stack..."
                  required
                />
              </div>

              <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Posting Job..." : "Publish Job Opening"}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => navigate("/recruiter-dashboard")}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddJob;