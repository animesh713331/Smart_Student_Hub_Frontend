import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const readFileAsDataURL = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};


const StudentForm = ({ onRegister }) => (
    <form onSubmit={onRegister} className="grid grid-cols-1 gap-y-4">
        <div className="relative">
            <input name="profilePicFile" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" id="student-profile-pic-upload" type="file" accept="image/*" />
            <label className="flex w-full items-center justify-center rounded-lg border-2 border-dashed border-[#3b3267] p-3 text-sm text-[#9b92c9] transition hover:border-[var(--primary-color)] hover:text-white" htmlFor="student-profile-pic-upload">
                Upload Profile Picture
            </label>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input name="name" className="form-input w-full rounded-lg border-0 bg-[#292348] p-3 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Full Name" type="text" required/>
            <input name="email" className="form-input w-full rounded-lg border-0 bg-[#292348] p-3 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Email" type="email" required/>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input name="password" className="form-input w-full rounded-lg border-0 bg-[#292348] p-3 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Password" type="password" required/>
            <input name="confirmPassword" className="form-input w-full rounded-lg border-0 bg-[#292348] p-3 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Confirm Password" type="password" required/>
        </div>
        <input name="enrollmentNo" className="form-input w-full rounded-lg border-0 bg-[#292348] py-3 pl-3 pr-10 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Enrollment Number" type="text" required/>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <select name="department" defaultValue="" required className="form-select w-full appearance-none rounded-lg border-0 bg-[#292348] bg-[image:var(--select-button-svg)] bg-right-2 bg-no-repeat p-3 text-sm text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition">
                <option disabled value="">Department</option>
                <option className="text-white" value="Computer Science">Computer Science</option>
                <option className="text-white" value="Electrical Engineering">Electrical Engineering</option>
                <option className="text-white" value="Mechanical Engineering">Mechanical Engineering</option>
                <option className="text-white" value="Civil Engineering">Civil Engineering</option>
                <option className="text-white" value="Electronics and Communication Engineering">Electronics and Communication Engineering</option>
            </select>
            <select name="batch" defaultValue="" required className="form-select w-full appearance-none rounded-lg border-0 bg-[#292348] bg-[image:var(--select-button-svg)] bg-right-2 bg-no-repeat p-3 text-sm text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition">
                <option className="text-white" value="2022">2022</option>
                <option className="text-white" value="2023">2023</option>
                <option className="text-white" value="2024">2024</option>
                <option className="text-white" value="2025">2025</option>
                <option className="text-white" value="2026">2026</option>
                <option className="text-white" value="2027">2027</option>
            </select>
        </div>
        <div className="relative">
            <input name="studentIdFile" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" id="student-id-upload" type="file" accept="image/*,application/pdf"/>
            <label className="flex w-full items-center justify-center rounded-lg border-2 border-dashed border-[#3b3267] p-3 text-sm text-[#9b92c9] transition hover:border-[var(--primary-color)] hover:text-white" htmlFor="student-id-upload">
                Upload Student ID
            </label>
        </div>
        <input type="hidden" name="role" value="student" />
        <button className="flex h-12 w-full items-center justify-center rounded-lg bg-[var(--primary-color)] px-4 text-sm font-bold leading-normal tracking-wide text-white transition-all duration-300 hover:bg-opacity-90 hover:shadow-lg hover:shadow-indigo-500/30" type="submit">
            Register as Student
        </button>
    </form>
);

const FacultyForm = ({ onRegister }) => (
    <form onSubmit={onRegister} className="grid grid-cols-1 gap-y-4">
        <div className="relative"><input name="profilePicFile" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" id="faculty-profile-pic-upload" type="file" accept="image/*"/><label className="flex w-full items-center justify-center rounded-lg border-2 border-dashed border-[#3b3267] p-3 text-sm text-[#9b92c9] transition hover:border-[var(--primary-color)] hover:text-white" htmlFor="faculty-profile-pic-upload">Upload Profile Picture</label></div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><input name="name" className="form-input w-full rounded-lg border-0 bg-[#292348] p-3 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Full Name" type="text" required/><input name="email" className="form-input w-full rounded-lg border-0 bg-[#292348] p-3 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Email" type="email" required/></div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><input name="password" className="form-input w-full rounded-lg border-0 bg-[#292348] p-3 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Password" type="password" required/><input name="confirmPassword" className="form-input w-full rounded-lg border-0 bg-[#292348] p-3 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Confirm Password" type="password" required/></div>
        <input name="facultyId" className="form-input w-full rounded-lg border-0 bg-[#292348] p-3 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Faculty ID" type="text" required/>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><select name="department" defaultValue="" required className="form-select w-full appearance-none rounded-lg border-0 bg-[#292348] bg-[image:var(--select-button-svg)] bg-right-2 bg-no-repeat py-3 pl-3 pr-14 text-sm text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition"><option disabled value="">Department</option>
                <option className="text-white" value="Computer Science">Computer Science</option>
                <option className="text-white" value="Electrical Engineering">Electrical Engineering</option>
                <option className="text-white" value="Mechanical Engineering">Mechanical Engineering</option>
                <option className="text-white" value="Civil Engineering">Civil Engineering</option>
                <option className="text-white" value="Electronics and Communication Engineering">Electronics and Communication Engineering</option></select><input name="designation" className="form-input w-full rounded-lg border-0 bg-[#292348] p-3 text-sm placeholder:text-[#9b92c9] focus:ring-2 focus:ring-inset focus:ring-[var(--primary-color)] transition" placeholder="Designation" type="text" required/></div>
        <div className="relative"><input name="facultyIdFile" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" id="faculty-id-upload" type="file" accept="image/*,application/pdf"/><label className="flex w-full items-center justify-center rounded-lg border-2 border-dashed border-[#3b3267] p-3 text-sm text-[#9b92c9] transition hover:border-[var(--primary-color)] hover:text-white" htmlFor="faculty-id-upload">Upload Faculty ID</label></div>
        <input type="hidden" name="role" value="faculty" />
        <button className="flex h-12 w-full items-center justify-center rounded-lg bg-[var(--primary-color)] px-4 text-sm font-bold leading-normal tracking-wide text-white transition-all duration-300 hover:bg-opacity-90 hover:shadow-lg hover:shadow-indigo-500/30" type="submit">Register as Faculty</button>
    </form>
);

export default function RegistrationPage() {
    const [userType, setUserType] = useState('student');
    const navigate = useNavigate();
    const { logout } = useAuth(); // ✅ MOVED TO THE CORRECT LOCATION

    const handleRegister = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newUser = Object.fromEntries(formData.entries());

        if (newUser.password !== newUser.confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {
            if (newUser.profilePicFile && newUser.profilePicFile.size > 0) {
                newUser.avatarUrl = await readFileAsDataURL(newUser.profilePicFile);
            } else {
                newUser.avatarUrl = `https://i.pravatar.cc/150?u=${newUser.email}`;
            }
            if (newUser.studentIdFile && newUser.studentIdFile.size > 0) {
                newUser.studentIdUrl = await readFileAsDataURL(newUser.studentIdFile);
            }
            if (newUser.facultyIdFile && newUser.facultyIdFile.size > 0) {
                newUser.facultyIdUrl = await readFileAsDataURL(newUser.facultyIdFile);
            }
        } catch (error) {
            alert("Error reading files. Please try again.");
            return;
        }
        
        delete newUser.profilePicFile;
        delete newUser.studentIdFile;
        delete newUser.facultyIdFile;
        delete newUser.confirmPassword;

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userExists = users.some(user => user.email === newUser.email || (user.enrollmentNo && user.enrollmentNo === newUser.enrollmentNo));
        if (userExists) {
            alert("An account with this email or ID already exists.");
            return;
        }

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        alert("Registration successful! Please log in.");
        
        logout();

        navigate("/login");
    };

    return (
        <div
            className="relative flex min-h-screen size-full flex-col bg-[#141122] bg-cover bg-center bg-no-repeat text-white"
            style={{"--primary-color": "#8013ec", "--select-button-svg": `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='24px' height='24px' fill='rgb(155,146,201)' viewBox='0 0 256 256'%3e%3cpath d='M181.66,170.34a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-48-48a8,8,0,0,1,11.32-11.32L128,212.69l42.34-42.35A8,8,0,0,1,181.66,170.34Zm-96-84.68L128,43.31l42.34,42.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,85.66,85.66Z'%3e%3c/path%3e%3c/svg%3e")`}}
        >
             <style>{`.glassmorphism { background: rgba(25, 20, 45, 0.6); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(59, 50, 103, 0.3); }`}</style>
            <div className="absolute inset-0 size-full bg-[url('https://www.transparenttextures.com/patterns/wave-grid.png')] opacity-5"></div>
            <div className="relative flex h-full grow flex-col">
                <main className="flex flex-1 items-center justify-center p-4 sm:p-6 md:p-8">
                    <div className="glassmorphism flex w-full max-w-lg flex-col rounded-2xl p-6 sm:p-8">
                        <div className="mb-6 flex flex-col items-center justify-center"><h2 className="text-center text-2xl font-bold text-white sm:text-3xl">Smart Student Hub</h2><p className="mt-2 text-center text-sm text-[#9b92c9] sm:text-base">Register as Student or Faculty</p></div>
                        <div className="mb-6 flex justify-center gap-4">
                            <label className={`flex-1 cursor-pointer rounded-lg border-2 px-4 py-2 text-center text-sm font-semibold transition-all duration-300 ${userType === "student" ? "border-[var(--primary-color)] bg-[var(--primary-color)] text-white" : "border-transparent bg-[#292348]"}`}><input checked={userType === "student"} className="hidden" name="userType" type="radio" value="student" onChange={() => setUserType("student")} />Student</label>
                            <label className={`flex-1 cursor-pointer rounded-lg border-2 px-4 py-2 text-center text-sm font-semibold transition-all duration-300 ${userType === "faculty" ? "border-[var(--primary-color)] bg-[var(--primary-color)] text-white" : "border-transparent bg-[#292348]"}`}><input checked={userType === "faculty"} className="hidden" name="userType" type="radio" value="faculty" onChange={() => setUserType("faculty")} />Faculty</label>
                        </div>
                        {userType === "student" ? <StudentForm onRegister={handleRegister} /> : <FacultyForm onRegister={handleRegister} />}
                        <p className="mt-6 text-center text-sm text-[#9b92c9]">Already have an account?<Link to="/login" className="font-semibold text-white underline-offset-2 hover:underline">{" "}Login</Link></p>
                    </div>
                </main>
            </div>
        </div>
    );
}