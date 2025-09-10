// src/App.jsx - Fully Corrected

import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Corrected import paths for all pages
import LoginPage from "./pages/auth/LoginPage";
import RegistrationPage from "./pages/auth/RegistrationPage";
import StudentDashboardPage from "./pages/student/StudentDashboardPage";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Verify from "./pages/student/Verify"; // The corrected path

// A component to protect routes based on user role
function PrivateRoute({ allowedRoles }) {
  const { role } = useAuth();
  
  // If user has the allowed role, show the page. Otherwise, redirect to login.
  return allowedRoles.includes(role) ? <Outlet /> : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        
        {/* The Verify route is now also protected, which makes sense */}
        {/* If you want it to be public, move it outside the PrivateRoute block */}
        
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* --- Protected Routes --- */}
        
        {/* Student Routes */}
        <Route element={<PrivateRoute allowedRoles={["student"]} />}>
          <Route path="/student" element={<StudentDashboardPage />} />
          <Route path="/verify" element={<Verify />} /> 
        </Route>
        
        {/* Faculty Route */}
        <Route element={<PrivateRoute allowedRoles={["faculty"]} />}>
          <Route path="/faculty" element={<FacultyDashboard />} />
        </Route>
        
        {/* Admin Route */}
        <Route element={<PrivateRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
        
        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

// AppWrapper remains the same
export default function AppWrapper() {
    return (
        <AuthProvider>
            <App />
        </AuthProvider>
    );
}