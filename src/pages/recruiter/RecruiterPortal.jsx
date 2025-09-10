// import React, { useState, useMemo } from "react";
// import { Bar, Pie } from "react-chartjs-2";
// import {
//   Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale,
//   LinearScale, BarElement, Title
// } from "chart.js";

// // Register Chart.js components
// ChartJS.register(
//   ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title
// );

// // --- MOCK DATA ---
// const tpoProfile = {
//     name: "TPO",
//     company: "Placement Cell",
//     avatarUrl: "https://i.pravatar.cc/40?u=tpo",
// };

// const studentDatabase = [
//     { id: 'S001', name: 'Sophia Clark', department: 'Computer Science', batch: 2025, skills: ['React', 'Node.js', 'AI/ML', 'Python'], verifiedActivities: 18, avatar: "https://i.pravatar.cc/150?u=sophia" },
//     { id: 'S002', name: 'Rahul Verma', department: 'Mechanical Engineering', batch: 2024, skills: ['AutoCAD', 'SolidWorks', 'Thermodynamics'], verifiedActivities: 15, avatar: "https://i.pravatar.cc/150?u=rahul" },
//     { id: 'S003', name: 'Ananya Singh', department: 'Electronics', batch: 2025, skills: ['VHDL', 'Embedded Systems', 'IoT'], verifiedActivities: 12, avatar: "https://i.pravatar.cc/150?u=ananya" },
//     { id: 'S004', name: 'Liam Foster', department: 'Computer Science', batch: 2024, skills: ['Java', 'Spring Boot', 'SQL', 'Python'], verifiedActivities: 22, avatar: "https://i.pravatar.cc/150?u=liam" },
//     { id: 'S005', name: 'Olivia Bennett', department: 'Electronics', batch: 2025, skills: ['Signal Processing', 'IoT', 'C++'], verifiedActivities: 17, avatar: "https://i.pravatar.cc/150?u=olivia" },
// ];

// // --- Main Portal Component ---
// const TpoPortal = () => {
//     const [activeView, setActiveView] = useState("search");
//     const [isDarkMode, setIsDarkMode] = useState(true);
//     const [viewingStudent, setViewingStudent] = useState(null);
//     const [sharingStudents, setSharingStudents] = useState(null); // For the share modal

//     const renderView = () => {
//         switch (activeView) {
//             case "dashboard": return <DashboardView isDarkMode={isDarkMode} onSearchSkill={(skill) => setActiveView('search')} />;
//             case "search": return <StudentSearchView isDarkMode={isDarkMode} onViewPortfolio={setViewingStudent} />;
//             case "share": return <ShareProfilesView isDarkMode={isDarkMode} onShare={setSharingStudents} />;
//             case "settings": return <SettingsView isDarkMode={isDarkMode} />;
//             default: return <StudentSearchView isDarkMode={isDarkMode} onViewPortfolio={setViewingStudent} />;
//         }
//     };

//     return (
//         <div className={`min-h-screen font-sans flex transition-colors ${isDarkMode ? 'bg-[#120c18] text-white' : 'bg-gray-100 text-gray-800'}`}>
//             <Sidebar activeView={activeView} setActiveView={setActiveView} isDarkMode={isDarkMode} />
//             <div className="flex-1 flex flex-col">
//                 <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
//                 <main className="flex-1 p-8 overflow-y-auto">
//                     {renderView()}
//                 </main>
//             </div>
//             {viewingStudent && <StudentProfileModal student={viewingStudent} onClose={() => setViewingStudent(null)} isDarkMode={isDarkMode} />}
//             {sharingStudents && <ShareModal students={sharingStudents} onClose={() => setSharingStudents(null)} isDarkMode={isDarkMode} />}
//         </div>
//     );
// };

// // --- Layout Components ---
// const Sidebar = ({ activeView, setActiveView, isDarkMode }) => {
//     const navItems = [
//         { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
//         { id: 'search', label: 'Search Students', icon: '🔍' },
//         { id: 'share', label: 'Share Profiles', icon: '📤' },
//         { id: 'settings', label: 'Settings', icon: '⚙️' },
//     ];
//     return (
//         <aside className={`w-64 flex flex-col p-4 border-r transition-colors ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}>
//             <div className="flex items-center gap-3 p-2 mb-8"><img src="https://placehold.co/48x48/8013ec/white?text=GECV" alt="Logo" className="h-10 w-10 rounded-md" /><h1 className="text-xl font-bold">TPO Portal</h1></div>
//             <nav className="flex-1 space-y-2">{navItems.map(item => (<button key={item.id} onClick={() => setActiveView(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeView === item.id ? 'bg-[#8013ec] text-white font-semibold' : (isDarkMode ? 'hover:bg-[#362348]' : 'hover:bg-gray-200')}`}><span>{item.icon}</span><span>{item.label}</span></button>))}</nav>
//             <div className="mt-auto"><div className={`flex items-center gap-3 p-2 border-t ${isDarkMode ? 'border-[#362348]' : 'border-gray-200'}`}><img src={tpoProfile.avatarUrl} alt="Avatar" className="h-10 w-10 rounded-full" /><div><p className="font-semibold">{tpoProfile.name}</p><p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{tpoProfile.company}</p></div></div><button onClick={() => window.location.href = '/login'} className={`w-full text-center mt-2 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-colors ${isDarkMode ? 'bg-[#362348]' : 'bg-gray-200'}`}>Logout</button></div>
//         </aside>
//     );
// };
// const Header = ({ isDarkMode, setIsDarkMode }) => ( <header className={`flex items-center justify-end px-8 py-4 border-b transition-colors ${isDarkMode ? 'bg-[#1a1122]/80 border-[#362348]' : 'bg-white/80 border-gray-200'}`}><div className="flex items-center gap-4"><button onClick={() => setIsDarkMode(!isDarkMode)} className={`px-3 py-2 rounded-lg font-semibold transition ${isDarkMode ? 'bg-[#362348]' : 'bg-gray-200'}`}>{isDarkMode ? '☀️' : '🌙'}</button><img src={tpoProfile.avatarUrl} alt="Avatar" className="h-10 w-10 rounded-full" /></div></header>);

// // --- View Components ---
// const DashboardView = ({ isDarkMode, onSearchSkill }) => {
//     const pieData = { labels: ["Computer Science", "Mechanical", "Electronics"], datasets: [{ data: [450, 350, 250], backgroundColor: ["#4F46E5", "#8013ec", "#22c55e"] }] };
//     return (
//         <>
//             <h1 className="text-3xl font-bold mb-8">TPO Dashboard</h1>
//             <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//                 <StatCard label="Total Verifiable Students" value="1,200" isDarkMode={isDarkMode} />
//                 <StatCard label="New Profiles This Month" value="45" isDarkMode={isDarkMode} />
//                 <StatCard label="Companies Onboarded" value="25" isDarkMode={isDarkMode} />
//                 <StatCard label="Profiles Shared" value="150" isDarkMode={isDarkMode} />
//             </section>
//             <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//                 <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}><h2 className="text-xl font-bold mb-4">Quick Links to Talent Pools</h2><div className="flex flex-wrap gap-3">{['AI/ML Experts', 'Web Developers', 'CAD Designers', 'IoT Specialists'].map(skill => <button key={skill} onClick={() => onSearchSkill(skill)} className={`px-4 py-2 rounded-full font-semibold transition ${isDarkMode ? 'bg-[#362348] hover:bg-[#8013ec]' : 'bg-gray-200 hover:bg-[#8013ec] hover:text-white'}`}>{skill}</button>)}</div></div>
//                 <div className={`p-6 rounded-xl border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}><h2 className="text-xl font-bold mb-4">Student Distribution</h2><div className="relative h-56"><Pie data={pieData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: isDarkMode ? 'white' : 'black' } } } }} /></div></div>
//             </section>
//         </>
//     );
// };

// const StudentSearchView = ({ isDarkMode, onViewPortfolio }) => {
//     const [filters, setFilters] = useState({ name: '', department: 'All', batch: 'All', skills: '' });
//     const filteredStudents = useMemo(() => studentDatabase.filter(student => { const skillArray = filters.skills.split(',').map(s => s.trim().toLowerCase()).filter(s => s); return ( (filters.name === '' || student.name.toLowerCase().includes(filters.name.toLowerCase())) && (filters.department === 'All' || student.department === filters.department) && (filters.batch === 'All' || student.batch.toString() === filters.batch) && (skillArray.length === 0 || skillArray.every(skill => student.skills.some(s => s.toLowerCase().includes(skill)))) ); }), [filters]);
//     const handleFilterChange = (e) => setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));

//     return (
//         <div>
//             <h1 className="text-4xl font-bold mb-2">Search Student Profiles</h1>
//             <p className={`mb-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Discover verified talent from our institution.</p>
//             <div className={`p-6 mb-8 rounded-xl border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"><input type="text" name="name" placeholder="Search by name..." value={filters.name} onChange={handleFilterChange} className={`w-full px-4 py-2 rounded-lg border ${isDarkMode ? 'bg-[#120c18] border-[#362348]' : 'bg-gray-100 border-gray-300'}`}/><select name="department" value={filters.department} onChange={handleFilterChange} className={`w-full px-4 py-2 rounded-lg border ${isDarkMode ? 'bg-[#120c18] border-[#362348]' : 'bg-gray-100 border-gray-300'}`}><option>All Departments</option><option>Computer Science</option><option>Mechanical Engineering</option><option>Electronics</option></select><select name="batch" value={filters.batch} onChange={handleFilterChange} className={`w-full px-4 py-2 rounded-lg border ${isDarkMode ? 'bg-[#120c18] border-[#362348]' : 'bg-gray-100 border-gray-300'}`}><option>All Batches</option><option>2025</option><option>2024</option><option>2023</option></select><input type="text" name="skills" placeholder="Skills (e.g., React, Python)" value={filters.skills} onChange={handleFilterChange} className={`w-full px-4 py-2 rounded-lg border ${isDarkMode ? 'bg-[#120c18] border-[#362348]' : 'bg-gray-100 border-gray-300'}`}/></div></div>
//             <div className={`rounded-xl border overflow-hidden ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}>
//                  <table className="w-full text-left"><thead className={`${isDarkMode ? 'bg-[#261933]' : 'bg-gray-50'}`}><tr><th className="p-4">Name</th><th className="p-4">Department</th><th className="p-4">Batch</th><th className="p-4 hidden md:table-cell">Key Skills</th><th className="p-4">Action</th></tr></thead><tbody className={`divide-y ${isDarkMode ? 'divide-[#362348]' : 'divide-gray-200'}`}>{filteredStudents.length > 0 ? filteredStudents.map(student => (<tr key={student.id} className={isDarkMode ? 'hover:bg-[#261933]' : 'hover:bg-gray-50'}><td className="p-4 font-semibold">{student.name}</td><td className="p-4">{student.department}</td><td className="p-4">{student.batch}</td><td className="p-4 text-xs hidden md:table-cell">{student.skills.join(', ')}</td><td className="p-4"><button onClick={() => onViewPortfolio(student)} className={`border border-[#8013ec] text-[#8013ec] px-3 py-1 rounded-lg text-sm transition hover:bg-[#8013ec] hover:text-white`}>View Portfolio</button></td></tr>)) : (<tr><td colSpan="5" className="text-center p-8">No students found.</td></tr>)}</tbody></table>
//             </div>
//         </div>
//     );
// };

// const ShareProfilesView = ({ isDarkMode, onShare }) => {
//     const [selectedIds, setSelectedIds] = useState(new Set());
//     const handleSelect = (id) => setSelectedIds(current => { const newSet = new Set(current); if (newSet.has(id)) newSet.delete(id); else newSet.add(id); return newSet; });
//     const handleSelectAll = (e) => { if (e.target.checked) setSelectedIds(new Set(studentDatabase.map(s => s.id))); else setSelectedIds(new Set()); };

//     return(
//         <div>
//             <div className="flex justify-between items-center mb-8">
//                 <h1 className="text-4xl font-bold">Share Student Profiles</h1>
//                 <button onClick={() => onShare(selectedIds)} disabled={selectedIds.size === 0} className="bg-[#8013ec] text-white font-semibold px-5 py-3 rounded-lg hover:scale-105 transition disabled:opacity-50 disabled:cursor-not-allowed">Share {selectedIds.size} Profile(s)</button>
//             </div>
//              <div className={`rounded-xl border overflow-hidden ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}>
//                 <table className="w-full text-left"><thead className={`${isDarkMode ? 'bg-[#261933]' : 'bg-gray-50'}`}><tr><th className="p-4"><input type="checkbox" onChange={handleSelectAll} className="form-checkbox"/></th><th className="p-4">Name</th><th className="p-4">Department</th><th className="p-4">Batch</th></tr></thead><tbody className={`divide-y ${isDarkMode ? 'divide-[#362348]' : 'divide-gray-200'}`}>{studentDatabase.map(student => (<tr key={student.id} className={isDarkMode ? 'hover:bg-[#261933]' : 'hover:bg-gray-50'}><td className="p-4"><input type="checkbox" checked={selectedIds.has(student.id)} onChange={() => handleSelect(student.id)} className="form-checkbox"/></td><td className="p-4 font-semibold">{student.name}</td><td className="p-4">{student.department}</td><td className="p-4">{student.batch}</td></tr>))}</tbody></table>
//             </div>
//         </div>
//     );
// };

// const SettingsView = ({ isDarkMode }) => (<div><h1 className="text-3xl font-bold mb-8">Settings</h1><div className={`p-8 rounded-xl border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}><h2 className="text-xl font-bold mb-4">Profile Information</h2><form className="space-y-4 max-w-md"><div><label className="text-sm font-medium">Name</label><input type="text" defaultValue={tpoProfile.name} className={`w-full mt-1 p-2 rounded-lg border ${isDarkMode ? 'bg-[#120c18] border-[#362348]' : 'bg-gray-50 border-gray-300'}`} /></div><div><label className="text-sm font-medium">Role</label><input type="text" defaultValue={tpoProfile.company} className={`w-full mt-1 p-2 rounded-lg border ${isDarkMode ? 'bg-[#120c18] border-[#362348]' : 'bg-gray-50 border-gray-300'}`} /></div><button type="submit" className="bg-purple-600 text-white font-semibold py-2 px-6 rounded-lg hover:scale-105 transition">Save Changes</button></form></div></div>);

// // --- Reusable Components ---
// const StatCard = ({ label, value, isDarkMode }) => ( <div className={`flex flex-col items-center justify-center p-6 rounded-xl border text-center ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}><p className="text-4xl font-bold">{value}</p><p className={`mt-2 ${isDarkMode ? 'text-white/80' : 'text-gray-600'}`}>{label}</p></div>);

// const StudentProfileModal = ({ student, onClose, isDarkMode }) => (<div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm z-50"><div className={`w-full max-w-3xl h-[80vh] rounded-xl border flex flex-col ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}><header className={`flex justify-between items-center p-4 border-b ${isDarkMode ? 'border-[#362348]' : 'border-gray-200'}`}><h2 className="text-2xl font-bold">Student Portfolio: {student.name}</h2><button onClick={onClose} className={`text-2xl ${isDarkMode ? 'text-white/70 hover:text-white' : 'text-gray-500 hover:text-black'}`}>&times;</button></header><div className="flex-1 p-6 overflow-y-auto space-y-6"><div className="flex items-center gap-6"><img src={student.avatar} alt={student.name} className="h-24 w-24 rounded-full border-2 border-purple-500"/><div className="text-sm"><p><strong>Department:</strong> {student.department}</p><p><strong>Graduation Batch:</strong> {student.batch}</p><p><strong>Verified Activities:</strong> {student.verifiedActivities}</p></div></div><div><h3 className="text-xl font-bold mb-3">Skills</h3><div className="flex flex-wrap gap-2">{student.skills.map(skill => <span key={skill} className={`px-3 py-1 rounded-full text-sm font-semibold ${isDarkMode ? 'bg-[#362348]' : 'bg-gray-200'}`}>{skill}</span>)}</div></div><div><h3 className="text-xl font-bold mb-3">Verified Achievements</h3><ul className="list-disc list-inside space-y-1"><li>Winner - National Level Hackathon 2024</li><li>First Prize - Inter-college Robotics Competition</li><li>Certified Cloud Practitioner - AWS</li></ul></div></div><footer className={`flex justify-end gap-4 p-4 border-t ${isDarkMode ? 'border-[#362348]' : 'border-gray-200'}`}><button onClick={onClose} className={`px-5 py-2 rounded-lg font-semibold text-sm transition-colors ${isDarkMode ? 'bg-[#362348] hover:bg-[#4d3267]' : 'bg-gray-200 hover:bg-gray-300'}`}>Close</button><button className="bg-[#8013ec] text-white px-5 py-2 rounded-lg font-semibold text-sm hover:scale-105 transition">Contact Student</button></footer></div></div>);

// const ShareModal = ({ students, onClose, isDarkMode }) => {
//     const handleSend = () => {
//         const email = document.getElementById('recruiter-email').value;
//         if (!email) {
//             alert("Please enter a recruiter's email.");
//             return;
//         }
//         console.log(`Sharing ${students.size} profiles with ${email}`);
//         onClose();
//     };
//     return (
//     <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm z-50">
//         <div className={`p-8 rounded-xl w-full max-w-md border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}>
//             <h2 className="text-2xl font-bold mb-2">Share Profiles</h2>
//             <p className={`mb-6 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>You are about to share {students.size} selected student profile(s).</p>
//             <div><label htmlFor="recruiter-email" className="text-sm font-medium">Recruiter's Email</label><input type="email" id="recruiter-email" placeholder="e.g., recruiter@company.com" className={`w-full mt-1 p-2 rounded-lg border ${isDarkMode ? 'bg-[#120c18] border-[#362348]' : 'bg-gray-50 border-gray-300'}`} /></div>
//             <div className="flex justify-end gap-4 mt-6">
//                 <button onClick={onClose} className={`px-5 py-2 rounded-lg font-semibold text-sm transition-colors ${isDarkMode ? 'bg-[#362348] hover:bg-[#4d3267]' : 'bg-gray-200 hover:bg-gray-300'}`}>Cancel</button>
//                 <button onClick={handleSend} className="bg-[#8013ec] text-white px-5 py-2 rounded-lg font-semibold text-sm hover:scale-105 transition">Send Profiles</button>
//             </div>
//         </div>
//     </div>
//     )
// };

// export default TpoPortal;
