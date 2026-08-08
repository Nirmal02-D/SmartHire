import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    companyName: "",
    location: "",
    salary: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/api/jobs/${id}`);
      if (response.data) {
        setJob({
          title: response.data.title || "",
          companyName: response.data.companyName || "",
          location: response.data.location || "",
          salary: response.data.salary || "",
          description: response.data.description || "",
        });
      }
    } catch (err) {
      console.error("Error fetching job:", err);
      setError("Failed to load job details.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      await api.put(`/api/jobs/${id}`, {
        title: job.title,
        companyName: job.companyName,
        location: job.location,
        salary: Number(job.salary),
        description: job.description,
      });

      alert("Job updated successfully!");
      navigate("/recruiter-dashboard");
    } catch (err) {
      console.error("Update Job Error:", err);
      setError(
        err.response && err.response.data
          ? (typeof err.response.data === "string" ? err.response.data : err.response.data.message)
          : "Failed to update job"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="main-wrapper">
        <div style={{ maxWidth: "650px", margin: "0 auto" }}>
          <div className="dashboard-header" style={{ marginBottom: "1.5rem" }}>
            <div className="dashboard-title">
              <h1>Edit Job Posting</h1>
              <p>Update job details for Job ID #{id}</p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate("/recruiter-dashboard")}>
              ← Back to Dashboard
            </button>
          </div>

          <div className="card">
            {error && <div className="alert alert-danger">{error}</div>}

            {loading ? (
              <p style={{ textAlign: "center", color: "var(--text-muted)", padding: "2rem" }}>Loading job details...</p>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Job Title</label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={job.title}
                    onChange={handleChange}
                    placeholder="e.g. Senior Java Developer"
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
                      placeholder="e.g. TechCorp Solutions"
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
                      placeholder="e.g. Bangalore / Remote"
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
                    placeholder="e.g. 1200000"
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
                    placeholder="Describe key responsibilities, required skills, and qualifications..."
                    required
                  />
                </div>

                <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? "Saving Changes..." : "Save Job Changes"}
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={() => navigate("/recruiter-dashboard")}>
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditJob;
