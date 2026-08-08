import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // POST to /api/users/login (or /users/login)
      const response = await api.post("/api/users/login", {
        email: email,
        password: password,
      });

      console.log("Login Response:", response.data);

      if (!response.data || !response.data.token) {
        throw new Error("Invalid response from server");
      }

      // Save login credentials
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);
      localStorage.setItem("userId", response.data.userId);
      localStorage.setItem("fullName", response.data.fullName);

      const userRole = (response.data.role || "").toUpperCase();

      if (userRole === "RECRUITER" || userRole === "ADMIN") {
        navigate("/recruiter-dashboard");
      } else {
        navigate("/applicant-dashboard");
      }
    } catch (err) {
      console.error("Login Error:", err);
      if (err.response && err.response.data) {
        const msg = typeof err.response.data === "string" 
          ? err.response.data 
          : (err.response.data.message || "Invalid credentials");
        setError(msg);
      } else {
        setError(err.message || "Unable to connect to backend server");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="main-wrapper">
        <div className="auth-container">
          <div className="card">
            <div className="auth-header">
              <h1>Welcome Back</h1>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                Sign in to your SmartHire account
              </p>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%", marginTop: "0.5rem" }}
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div style={{ textAlign: "center", marginTop: "1.5rem", borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                Don't have an account?{" "}
                <Link to="/register" style={{ color: "var(--primary)", fontWeight: "600", textDecoration: "none" }}>
                  Register now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;