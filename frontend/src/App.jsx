import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import ApplicantDashboard from "./pages/ApplicantDashboard";
import MyApplications from "./pages/MyApplications";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import AddJob from "./pages/AddJob";
import EditJob from "./pages/EditJob";
import RecruiterApplications from "./pages/RecruiterApplications";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/jobs" element={<Jobs />} />

      {/* Protected Applicant Routes */}
      <Route
        path="/applicant-dashboard"
        element={
          <ProtectedRoute allowedRoles={["APPLICANT"]}>
            <ApplicantDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/applicant/dashboard"
        element={<Navigate to="/applicant-dashboard" replace />}
      />

      <Route
        path="/my-applications"
        element={
          <ProtectedRoute allowedRoles={["APPLICANT"]}>
            <MyApplications />
          </ProtectedRoute>
        }
      />
      <Route
        path="/applications"
        element={<Navigate to="/my-applications" replace />}
      />

      {/* Protected Admin / Recruiter Routes */}
      <Route
        path="/recruiter-dashboard"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
            <RecruiterDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={<Navigate to="/recruiter-dashboard" replace />}
      />

      <Route
        path="/add-job"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
            <AddJob />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/jobs/add"
        element={<Navigate to="/add-job" replace />}
      />

      <Route
        path="/edit-job/:id"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
            <EditJob />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/jobs/edit/:id"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
            <EditJob />
          </ProtectedRoute>
        }
      />

      <Route
        path="/recruiter-applications/:jobId"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "RECRUITER"]}>
            <RecruiterApplications />
          </ProtectedRoute>
        }
      />

      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;