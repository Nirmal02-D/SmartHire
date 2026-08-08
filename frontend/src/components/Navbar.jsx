import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const fullName = localStorage.getItem("fullName");

  const normalizedRole = (role || "").toUpperCase();
  const isAdminOrRecruiter = normalizedRole === "ADMIN" || normalizedRole === "RECRUITER";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-content">
        <Link className="brand-logo" to={token ? (isAdminOrRecruiter ? "/recruiter-dashboard" : "/applicant-dashboard") : "/"}>
          💼 SmartHire
        </Link>

        <ul className="nav-links">
          {!token && (
            <>
              <li>
                <Link className={`nav-link ${isActive("/") ? "active" : ""}`} to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className={`nav-link ${isActive("/jobs") ? "active" : ""}`} to="/jobs">
                  Jobs
                </Link>
              </li>
              <li>
                <Link className={`nav-link ${isActive("/login") ? "active" : ""}`} to="/login">
                  Login
                </Link>
              </li>
              <li>
                <Link className="btn btn-primary btn-sm" to="/register">
                  Register
                </Link>
              </li>
            </>
          )}

          {token && !isAdminOrRecruiter && (
            <>
              <li>
                <Link className={`nav-link ${isActive("/applicant-dashboard") ? "active" : ""}`} to="/applicant-dashboard">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link className={`nav-link ${isActive("/jobs") ? "active" : ""}`} to="/jobs">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link className={`nav-link ${isActive("/my-applications") ? "active" : ""}`} to="/my-applications">
                  My Applications
                </Link>
              </li>
            </>
          )}

          {token && isAdminOrRecruiter && (
            <>
              <li>
                <Link className={`nav-link ${isActive("/recruiter-dashboard") ? "active" : ""}`} to="/recruiter-dashboard">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link className={`nav-link ${isActive("/add-job") ? "active" : ""}`} to="/add-job">
                  + Post New Job
                </Link>
              </li>
            </>
          )}

          {token && (
            <li style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <span className="user-badge">
                👤 {fullName || "User"} ({normalizedRole})
              </span>
              <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;