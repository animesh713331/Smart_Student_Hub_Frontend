import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Import all the page components with correct paths
import LoginPage from "./pages/auth/LoginPage";
import RegistrationPage from "./pages/auth/RegistrationPage";
import StudentDashboardPage from "./pages/student/StudentDashboardPage";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
// import RecruiterPortal from "./pages/recruiter/RecruiterPortal";
import Verify from "./pages/Verify";

// A component to protect routes based on user role
function PrivateRoute({ allowedRoles }) {
  const { role } = useAuth();
  
  // If user has the allowed role, show the page. Otherwise, redirect to login.
  // The <Outlet /> component renders the child route element.
  return allowedRoles.includes(role) ? <Outlet /> : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes accessible to everyone */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/verify" element={<Verify />} />
        
        {/* Redirect the base URL ("/") to the login page */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* --- Protected Routes --- */}
        
        {/* Student Route */}
        <Route element={<PrivateRoute allowedRoles={["student"]} />}>
          <Route path="/student" element={<StudentDashboardPage />} />
        </Route>
        
        {/* Faculty Route */}
        <Route element={<PrivateRoute allowedRoles={["faculty"]} />}>
          <Route path="/faculty" element={<FacultyDashboard />} />
        </Route>
        
        {/* Admin Route */}
        <Route element={<PrivateRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        {/* TPO/Recruiter Route
        <Route element={<PrivateRoute allowedRoles={["tpo"]} />}>
          <Route path="/recruiter" element={<RecruiterPortal />} />
        </Route> */}
        
        {/* A catch-all route to redirect any unknown paths back to login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}


export default function AppWrapper() {
    return (
        <AuthProvider>
            <App />
        </AuthProvider>
    );
}

