import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && allowedRoles.length > 0) {
    // Normalize role string comparison (e.g. ADMIN / RECRUITER)
    const normalizedUserRole = (userRole || "").toUpperCase();
    const isAllowed = allowedRoles.some((role) => {
      const normRole = role.toUpperCase();
      if (normRole === "ADMIN" || normRole === "RECRUITER") {
        return normalizedUserRole === "ADMIN" || normalizedUserRole === "RECRUITER";
      }
      return normRole === normalizedUserRole;
    });

    if (!isAllowed) {
      if (normalizedUserRole === "RECRUITER" || normalizedUserRole === "ADMIN") {
        return <Navigate to="/recruiter-dashboard" replace />;
      }
      return <Navigate to="/applicant-dashboard" replace />;
    }
  }

  return children;
}

export default ProtectedRoute;
