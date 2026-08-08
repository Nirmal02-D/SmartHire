import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const normalizedRole = (role || "").toUpperCase();
  const isAdminOrRecruiter = normalizedRole === "ADMIN" || normalizedRole === "RECRUITER";

  return (
    <div className="app-container">
      <Navbar />
      
      <div className="main-wrapper" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textTransform: "none" }}>
        <div style={{ textAlign: "center", maxWidth: "800px", padding: "4rem 1rem" }}>
          <span className="badge badge-applied" style={{ marginBottom: "1.5rem", fontSize: "0.9rem", padding: "0.4rem 1rem" }}>
            ✨ SmartHire Job Portal System
          </span>
          <h1 style={{ fontSize: "3rem", fontWeight: "800", lineHeight: "1.2", marginBottom: "1.5rem", background: "linear-gradient(135deg, #0f172a 0%, #4f46e5 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Connecting Top Talent with Great Companies
          </h1>
          <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", marginBottom: "2.5rem", lineHeight: "1.7" }}>
            Streamline your job search and hiring process with SmartHire. Explore open positions, apply instantly, and manage application statuses in real-time.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
            {!token ? (
              <>
                <Link to="/register" className="btn btn-primary" style={{ padding: "0.85rem 2rem", fontSize: "1.05rem" }}>
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-secondary" style={{ padding: "0.85rem 2rem", fontSize: "1.05rem" }}>
                  Sign In
                </Link>
              </>
            ) : (
              <Link
                to={isAdminOrRecruiter ? "/recruiter-dashboard" : "/applicant-dashboard"}
                className="btn btn-primary"
                style={{ padding: "0.85rem 2rem", fontSize: "1.05rem" }}
              >
                Go to Dashboard →
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3" style={{ width: "100%", marginTop: "2rem" }}>
          <div className="card">
            <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>⚡ Quick Applications</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Apply to your dream job with a single click. Track your status in real-time.
            </p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>🎯 Admin Job Posting</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Post, update, and manage job openings seamlessly with recruiter controls.
            </p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>📊 Status Tracking</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Transparent application progression: APPLIED, SHORTLISTED, REJECTED, HIRED.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;