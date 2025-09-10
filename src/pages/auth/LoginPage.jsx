import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    // Prevent the form from causing a page reload
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const loginAttempt = Object.fromEntries(formData.entries());

    // --- NEW: Special bypass logic for Admin Role ---
    if (loginAttempt.role === 'admin') {
        // You can change these hardcoded credentials
        const ADMIN_EMAIL = "admin@institute.com";
        const ADMIN_PASSWORD = "admin123";

        if (loginAttempt.email === ADMIN_EMAIL && loginAttempt.password === ADMIN_PASSWORD) {
            console.log("Admin login successful (using bypass).");
            
            // Create the admin user object to store in context
            const adminUser = {
                email: ADMIN_EMAIL,
                role: 'admin',
                name: 'Institute Admin', // Or any other name
                // Add any other properties the AdminDashboard might expect
            };
            
            login(adminUser); // Log in the admin
            navigate("/admin"); // Redirect to the admin dashboard
            return; // Exit the function to prevent further checks
        }
    }
    // --- End of Admin Bypass Logic ---


    // 1. Get all registered users from localStorage (for students/faculty)
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // 2. Find a user that matches the email, password, AND selected role
    const foundUser = users.find(user => 
        user.email === loginAttempt.email && 
        user.password === loginAttempt.password && 
        user.role === loginAttempt.role
    );

    // 3. If a user is found, log them in and redirect
    if (foundUser) {
        // Pass the entire user object to the context
        login(foundUser); 
        
        // Navigate to the correct dashboard based on the user's role
        if (foundUser.role === "student") navigate("/student");
        if (foundUser.role === "faculty") navigate("/faculty");
        
    } else {
        // 4. If no user is found, show an error message
        alert("Invalid credentials or role. Please check your details and try again.");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#141122] text-white">
      {/* Prototype Indicator */}
      <div className="absolute top-4 left-4 bg-red-700 text-white text-xs font-bold px-3 py-1 rounded-md shadow-lg animate-pulse">
        Proof of Concept||For Demonstration Purposes Only
      </div>

      <div className="w-full max-w-md bg-[#1f1833] rounded-2xl p-8 shadow-lg">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold">Smart Student Hub</h2>
          <p className="text-gray-400 text-sm">Centralized Digital Platform</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <input name="email" type="email" placeholder="Email" required className="w-full p-3 rounded-lg bg-[#292348] text-white" />
          <input name="password" type="password" placeholder="Password" required className="w-full p-3 rounded-lg bg-[#292348] text-white" />
          <select name="role" required className="w-full p-3 rounded-lg bg-[#292348] text-white">
            <option value="">Select Role</option>
            <option value="admin">Institute</option>
            <option value="faculty">Faculty</option>
            <option value="student">Student</option>
          </select>
          <button type="submit" className="w-full p-3 rounded-lg bg-purple-600 font-bold hover:scale-105 transition">
            Login
          </button>
          <Link to="/register" className="block text-center text-gray-400 hover:underline">
            Don't have an account? Register
          </Link>
        </form>
      </div>
    </div>
  );
}