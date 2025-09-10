import React, { useState, useEffect } from "react";
import adminAvatar from '../../assets/admin_profile_pic.jpg';
import { Line, Pie, Bar } from "react-chartjs-2";

import {
  Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale,
  LinearScale, PointElement, LineElement, BarElement, Title
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  ArcElement, Tooltip, Legend, CategoryScale, LinearScale,
  PointElement, LineElement, BarElement, Title
);

// --- MOCK DATA ---
const adminProfile = {
    name: "Institute",
    role: "Admin",
    avatarUrl: adminAvatar,
};
const mockUsers = {
    students: [
        { id: 'S001', name: 'Aditya Kumar', department: 'Computer Science', batch: 2025, status: 'Active' },
        { id: 'S002', name: 'Rahul Verma', department: 'Mechanical Engineering', batch: 2024, status: 'Active' },
        { id: 'S003', name: 'Ananya Singh', department: 'Electronics', batch: 2025, status: 'Inactive' },
    ],
    faculty: [
        { id: 'F001', name: 'Dr. Amit ingh', department: 'Computer Science', role: 'Professor', status: 'Active' },
        { id: 'F002', name: 'Dr. Ananya Singh', department: 'Mechanical Engineering', role: 'Asst. Professor', status: 'Active' },
    ],
};
const mockReportsLog = [
    { id: 'R01', name: 'NAAC Annual Report 2024', date: '2024-12-15', type: 'NAAC', generatedBy: 'Admin' },
    { id: 'R02', name: 'CSE Department Q3', date: '2024-10-05', type: 'Department', generatedBy: 'Admin' },
];
const reportMockData = {
    naac: { title: "NAAC Annual Report 2025", criteria: [ { id: 1, name: "Curricular Aspects", value: "85%" }, { id: 2, name: "Teaching-Learning", value: "92%" } ] },
    nirf: { title: "NIRF Data Submission 2025", criteria: [ { id: 1, name: "Teaching, Learning & Resources", value: "88/100" }, { id: 2, name: "Research and Professional Practice", value: "75/100" } ]},
    department: { title: "Computer Science Dept. Report", criteria: [ { id: 1, name: "Student Publications", value: 45 }, { id: 2, name: "Faculty Workshops", value: 12 } ]},
};

// --- NEW: Standardized Department Analytics Data ---
const ALL_CATEGORIES = ["Technical", "Research", "Internships", "Workshops", "Industrial Visits", "Projects"];
const CATEGORY_COLORS = ["#8013ec", "#4F46E5", "#22c55e", "#f59e0b", "#ef4444", "#14b8a6"];

const departmentAnalyticsData = {
    'Computer Science': {
        stats: { students: 450, faculty: 30, activities: 800 },
        categoryDistribution: { 
            labels: ALL_CATEGORIES, 
            datasets: [{ data: [500, 200, 100, 80, 50, 43], backgroundColor: CATEGORY_COLORS }] 
        },
        activityTrend: { labels: ["Sem 1", "Sem 3", "Sem 5"], datasets: [{ label: "CS Activities", data: [150, 250, 400], borderColor: "#4F46E5", fill: true, backgroundColor: "rgba(79, 70, 229, 0.2)" }] },
    },
    'Mechanical Engineering': {
        stats: { students: 350, faculty: 25, activities: 650 },
        categoryDistribution: { 
            labels: ALL_CATEGORIES, 
            datasets: [{ data: [50, 20, 30, 300, 150, 200], backgroundColor: CATEGORY_COLORS }] 
        },
        activityTrend: { labels: ["Sem 1", "Sem 3", "Sem 5"], datasets: [{ label: "ME Activities", data: [120, 220, 310], borderColor: "#4F46E5", fill: true, backgroundColor: "rgba(245, 158, 11, 0.2)" }] },
    },
    'Civil Engineering': {
        stats: { students: 320, faculty: 22, activities: 550 },
        categoryDistribution: {
            labels: ALL_CATEGORIES,
            datasets: [{ data: [40, 15, 25, 250, 150, 120], backgroundColor: CATEGORY_COLORS }]
        },
        activityTrend: { labels: ["Sem 1", "Sem 3", "Sem 5"], datasets: [{ label: "CE Activities", data: [100, 180, 270], borderColor: "#4F46E5", fill: true, backgroundColor: "rgba(16, 185, 129, 0.2)" }] },
    },
    'Electrical Engineering': {
        stats: { students: 380, faculty: 28, activities: 720 },
        categoryDistribution: {
            labels: ALL_CATEGORIES,
            datasets: [{ data: [200, 100, 80, 220, 40, 80], backgroundColor: CATEGORY_COLORS }]
        },
        activityTrend: { labels: ["Sem 1", "Sem 3", "Sem 5"], datasets: [{ label: "EE Activities", data: [140, 240, 340], borderColor: "#4F46E5", fill: true, backgroundColor: "rgba(59, 130, 246, 0.2)" }] },
    },
    'Electronics and Communication': {
        stats: { students: 410, faculty: 29, activities: 750 },
        categoryDistribution: {
            labels: ALL_CATEGORIES,
            datasets: [{ data: [350, 150, 120, 80, 20, 30], backgroundColor: CATEGORY_COLORS }]
        },
        activityTrend: { labels: ["Sem 1", "Sem 3", "Sem 5"], datasets: [{ label: "ECE Activities", data: [160, 260, 330], borderColor: "#4F46E5", fill: true, backgroundColor: "rgba(99, 102, 241, 0.2)" }] },
    }
};

const mockIntegrations = [
    { id: 'lms1', name: 'Moodle LMS', type: 'LMS', status: 'Connected', lastSync: '2025-09-08 10:00 AM' },
    { id: 'erp1', name: 'SAP ERP', type: 'ERP', status: 'Connected', lastSync: '2025-09-08 11:30 AM' },
    { id: 'lms2', name: 'Blackboard Learn', type: 'LMS', status: 'Disconnected', lastSync: 'N/A' },
];
const mockSyncLog = [
    { id: 'sync1', system: 'Moodle LMS', date: '2025-09-08 10:00 AM', records: 150, status: 'Success' },
    { id: 'sync2', system: 'SAP ERP', date: '2025-09-08 11:30 AM', records: 85, status: 'Success' },
    { id: 'sync3', system: 'Moodle LMS', date: '2025-09-07 10:00 AM', records: 148, status: 'Success' },
    { id: 'sync4', system: 'Blackboard Learn', date: '2025-09-06 09:00 AM', records: 0, status: 'Failed' },
];

const AdminDashboard = () => {
    const [activeView, setActiveView] = useState("dashboard");
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
    const [reportToGenerate, setReportToGenerate] = useState(null);

    // Load PDF generation scripts
    useEffect(() => {
        const loadScript = (src, id) => { if (!document.getElementById(id)) { const script = document.createElement('script'); script.src = src; script.id = id; script.async = true; document.body.appendChild(script); } };
        loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js", "html2canvas-script");
        loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js", "jspdf-script");
    }, []);

    const handleGenerateReport = (reportConfig) => {
        if (typeof window.html2canvas === 'undefined' || typeof window.jspdf === 'undefined') {
            alert("PDF tools are still loading. Please try again in a moment.");
            return;
        }
        
        setReportToGenerate(reportConfig);
        setIsGeneratingPdf(true);

        setTimeout(() => {
            const reportElement = document.getElementById('pdf-report-content');
            if (reportElement) {
                window.html2canvas(reportElement, { scale: 2, useCORS: true })
                .then(canvas => {
                    const imgData = canvas.toDataURL('image/png');
                    const { jsPDF } = window.jspdf;
                    const pdf = new jsPDF('p', 'mm', 'a4');
                    const pdfWidth = pdf.internal.pageSize.getWidth();
                    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                    pdf.save(`${reportConfig.type}_Report.pdf`);
                })
                .catch(err => console.error("PDF generation failed:", err))
                .finally(() => {
                    setIsGeneratingPdf(false);
                    setReportToGenerate(null);
                });
            } else {
                 setIsGeneratingPdf(false);
                 setReportToGenerate(null);
            }
        }, 100);
    };

    const renderView = () => {
        switch (activeView) {
            case "dashboard": return <DashboardView isDarkMode={isDarkMode} />;
            case "users": return <UserManagementView isDarkMode={isDarkMode} />;
            case "departmentAnalytics": return <DepartmentAnalyticsView isDarkMode={isDarkMode} />;
            case "reports": return <ReportsView isDarkMode={isDarkMode} onGenerateReport={handleGenerateReport} isGeneratingPdf={isGeneratingPdf} />;
            case "integrations": return <IntegrationsView isDarkMode={isDarkMode} />;
            case "settings": return <SettingsView isDarkMode={isDarkMode} />;
            default: return <DashboardView isDarkMode={isDarkMode} />;
        }
    };

    return (
        <div className={`min-h-screen font-sans flex transition-colors ${isDarkMode ? 'bg-[#120c18] text-white' : 'bg-gray-100 text-gray-800'}`}>
            <Sidebar activeView={activeView} setActiveView={setActiveView} isDarkMode={isDarkMode} />
            <div className="flex-1 flex flex-col">
                <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
                <main className="flex-1 p-8 overflow-y-auto">
                    {renderView()}
                </main>
            </div>
             {/* Hidden container for rendering PDF templates */}
            <div className={`fixed top-0 left-0 z-[-1] ${isGeneratingPdf ? 'opacity-100' : 'opacity-0'}`}>
                {reportToGenerate && <PDFReportTemplate data={reportToGenerate.data} type={reportToGenerate.type} />}
            </div>
        </div>
    );
};

// --- Layout Components ---
const Sidebar = ({ activeView, setActiveView, isDarkMode }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
        { id: 'users', label: 'User Management', icon: '👥' },
        { id: 'departmentAnalytics', label: 'Dept. Analytics', icon: '🏢' },
        { id: 'reports', label: 'Reports', icon: '📄' },
        { id: 'integrations', label: 'Integrations', icon: '🔗' },
        { id: 'settings', label: 'System Health', icon: '⚙️' },
    ];
    return (
        <aside className={`w-64 flex flex-col p-4 border-r transition-colors ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'}`}>
            <div className="flex items-center gap-3 p-2 mb-8">
                <h1 className="text-xl font-bold">Smart Student Hub</h1>
            </div>
            <nav className="flex-1 space-y-2">
                {navItems.map(item => (
                    <button key={item.id} onClick={() => setActiveView(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeView === item.id ? 'bg-[#8013ec] text-white font-semibold' : (isDarkMode ? 'hover:bg-[#362348]' : 'hover:bg-gray-200')}`}>
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>
            <div className="mt-auto">
                 <div className={`flex items-center gap-3 p-2 border-t ${isDarkMode ? 'border-[#362348]' : 'border-gray-200'}`}>
                    <img src={adminProfile.avatarUrl} alt="Avatar" className="h-10 w-10 rounded-full" />
                    <div>
                        <p className="font-semibold">{adminProfile.name}</p>
                        <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{adminProfile.role}</p>
                    </div>
                 </div>
                 <button onClick={() => window.location.href = '/login'} className={`w-full text-center mt-2 py-2 rounded-lg hover:bg-red-600 hover:text-white transition-colors ${isDarkMode ? 'bg-[#362348]' : 'bg-gray-200'}`}>Logout</button>
            </div>
        </aside>
    );
};

const Header = ({ isDarkMode, setIsDarkMode }) => (
    <header className={`flex items-center justify-end px-8 py-4 border-b transition-colors ${isDarkMode ? 'bg-[#1a1122]/80 border-[#362348]' : 'bg-white/80 border-gray-200'}`}>
        <div className="flex items-center gap-4">
            <button className={`relative p-2 rounded-full ${isDarkMode ? 'hover:bg-[#362348]' : 'hover:bg-gray-200'}`}>🔔<span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span></button>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className={`px-3 py-2 rounded-lg font-semibold transition ${isDarkMode ? 'bg-[#362348]' : 'bg-gray-200'}`}>{isDarkMode ? '☀️' : '🌙'}</button>
            <img src={adminProfile.avatarUrl} alt="Avatar" className="h-10 w-10 rounded-full" />
        </div>
    </header>
);

// --- View Components ---
const DashboardView = ({ isDarkMode }) => {
    const lineData = { labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], datasets: [{ label: "Activities", data: [100, 120, 150, 170, 160, 200], borderColor: "#8013ec", backgroundColor: "rgba(128,19,236,0.3)", fill: true }] };
    const pieData = { labels: ["Academics", "Events", "MOOCs", "Internships"], datasets: [{ data: [40, 25, 15, 10], backgroundColor: ["#4F46E5", "#22c55e", "#f59e0b", "#ef4444"] }] };
    const chartOptions = { maintainAspectRatio: false, plugins: { legend: { labels: { color: isDarkMode ? 'white' : 'black' }}}, scales: { x: { ticks: { color: isDarkMode ? 'white' : 'black' }}, y: { ticks: { color: isDarkMode ? 'white' : 'black' }}} };

    return(
        <>
            <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <StatCard label="Total Students" value="1,200" isDarkMode={isDarkMode} />
                <StatCard label="Total Faculty" value="85" isDarkMode={isDarkMode} />
                <StatCard label="Activities Submitted" value="2,500" isDarkMode={isDarkMode} />
                <StatCard label="Reports Generated" value="15" isDarkMode={isDarkMode} />
            </section>
            <section className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-12">
                <div className={`lg:col-span-3 p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><h2 className="text-xl font-bold mb-4">Activities Trend</h2><div className="relative h-64"><Line data={lineData} options={chartOptions}/></div></div>
                <div className={`lg:col-span-2 p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><h2 className="text-xl font-bold mb-4">Activities by Category</h2><div className="relative h-64"><Pie data={pieData} options={{...chartOptions, plugins: {legend: {position: 'bottom', labels: {color: isDarkMode ? 'white' : 'black'}}}} }/></div></div>
            </section>
        </>
    );
};

const UserManagementView = ({ isDarkMode }) => {
    const [userType, setUserType] = useState('students');
    return(
        <div>
            <h1 className="text-3xl font-bold mb-8">User Management</h1>
            <div className={`flex border-b mb-6 ${isDarkMode ? 'border-[#4d3267]' : 'border-gray-200'}`}>
                <button onClick={() => setUserType('students')} className={`py-2 px-4 ${userType === 'students' ? 'border-b-2 border-[#8013ec] font-semibold' : (isDarkMode ? 'text-gray-400' : 'text-gray-500')}`}>Students</button>
                <button onClick={() => setUserType('faculty')} className={`py-2 px-4 ${userType === 'faculty' ? 'border-b-2 border-[#8013ec] font-semibold' : (isDarkMode ? 'text-gray-400' : 'text-gray-500')}`}>Faculty</button>
            </div>
            <div className={`p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}>
                {userType === 'students' ? <UserTable users={mockUsers.students} type="Student" isDarkMode={isDarkMode} /> : <UserTable users={mockUsers.faculty} type="Faculty" isDarkMode={isDarkMode} />}
            </div>
        </div>
    );
};

const DepartmentAnalyticsView = ({ isDarkMode }) => {
    const [selectedDept, setSelectedDept] = useState('Computer Science');
    const data = departmentAnalyticsData[selectedDept];
    const chartOptions = { maintainAspectRatio: false, plugins: { legend: { labels: { color: isDarkMode ? 'white' : 'black' }}}, scales: { x: { ticks: { color: isDarkMode ? 'white' : 'black' }}, y: { ticks: { color: isDarkMode ? 'white' : 'black' }}} };

    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold">Department Analytics</h1>
                <select onChange={(e) => setSelectedDept(e.target.value)} value={selectedDept} className={`p-3 rounded-lg border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-300'}`}>
                    {Object.keys(departmentAnalyticsData).map(dept => <option key={dept} value={dept}>{dept}</option>)}
                </select>
            </div>
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                <StatCard label="Total Students" value={data.stats.students} isDarkMode={isDarkMode}/>
                <StatCard label="Total Faculty" value={data.stats.faculty} isDarkMode={isDarkMode}/>
                <StatCard label="Activities Submitted" value={data.stats.activities} isDarkMode={isDarkMode}/>
            </section>
            <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className={`lg:col-span-3 p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><h2 className="text-xl font-bold mb-4">Activity Trend</h2><div className="relative h-64"><Line data={data.activityTrend} options={chartOptions} /></div></div>
                <div className={`lg:col-span-2 p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><h2 className="text-xl font-bold mb-4">Category Distribution</h2><div className="relative h-64"><Bar data={data.categoryDistribution} options={{...chartOptions, indexAxis: 'y', plugins: {legend: {display: false}}}} /></div></div>
            </section>
        </div>
    );
};

const ReportsView = ({ isDarkMode, onGenerateReport, isGeneratingPdf }) => {
    // This component remains unchanged
    const [reportType, setReportType] = useState('NAAC');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const handleSubmit = (e) => { e.preventDefault(); const reportConfig = { type: reportType, date: date, data: reportMockData[reportType.toLowerCase()] }; onGenerateReport(reportConfig); };
    return ( <div> <h1 className="text-3xl font-bold mb-8">Reports</h1> <div className="grid grid-cols-1 lg:grid-cols-3 gap-8"> <div className={`lg:col-span-1 p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}> <h2 className="text-xl font-bold mb-4">Generate New Report</h2> <form className="space-y-4" onSubmit={handleSubmit}> <div> <label className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Report Type</label> <select value={reportType} onChange={(e) => setReportType(e.target.value)} className={`w-full mt-1 p-2 rounded-lg border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-gray-50 border-gray-300'}`}><option>NAAC</option><option>NIRF</option><option>Department</option></select> </div> <div> <label className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Date Range</label> <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={`w-full mt-1 p-2 rounded-lg border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-gray-50 border-gray-300'}`}/> </div> <button type="submit" disabled={isGeneratingPdf} className="w-full bg-purple-600 text-white font-semibold py-3 rounded-lg hover:scale-105 transition disabled:opacity-50 disabled:cursor-wait"> {isGeneratingPdf ? 'Generating...' : 'Generate & Download'} </button> </form> </div> <div className={`lg:col-span-2 p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}> <h2 className="text-xl font-bold mb-4">Generated Reports Log</h2> <div className="overflow-x-auto"> <table className="w-full text-left text-sm"><thead className={`${isDarkMode ? 'bg-[#1a1122]' : 'bg-gray-50'}`}><tr><th className="p-3">Report Name</th><th className="p-3">Date</th><th className="p-3">Type</th><th className="p-3">Action</th></tr></thead><tbody className={`divide-y ${isDarkMode ? 'divide-[#362348]' : 'divide-gray-200'}`}>{mockReportsLog.map(r => <tr key={r.id}><td className="p-3">{r.name}</td><td className="p-3">{r.date}</td><td className="p-3">{r.type}</td><td className="p-3"><button className="text-[#8013ec] hover:underline">Download</button></td></tr>)}</tbody></table> </div> </div> </div> </div> )
};

const IntegrationsView = ({ isDarkMode }) => {
    // This component remains unchanged
    const [integrations, setIntegrations] = useState(mockIntegrations);
    const [syncingId, setSyncingId] = useState(null);
    const handleSync = (id) => { setSyncingId(id); setTimeout(() => { setIntegrations(current => current.map(int => int.id === id ? { ...int, lastSync: new Date().toLocaleString() } : int )); setSyncingId(null); }, 2000); };
    return ( <div> <h1 className="text-3xl font-bold mb-8">LMS & ERP Integrations</h1> <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"> {integrations.map(integration => ( <IntegrationCard key={integration.id} integration={integration} isDarkMode={isDarkMode} onSync={handleSync} isSyncing={syncingId === integration.id} /> ))} </div> <div> <h2 className="text-2xl font-bold mb-4">Recent Sync Activity</h2> <div className={`p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}> <SyncLogTable logs={mockSyncLog} isDarkMode={isDarkMode} /> </div> </div> </div> );
};

const SettingsView = ({ isDarkMode }) => (
    // This component remains unchanged
    <div> <h1 className="text-3xl font-bold mb-8">System Health & Settings</h1> <div className="grid grid-cols-1 md:grid-cols-2 gap-8"> <div className={`p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}> <h2 className="text-xl font-bold mb-4">System Status</h2> <div className="space-y-3"> <div className="flex justify-between items-center"><p>API Service</p><span className="flex items-center gap-2 text-green-400 font-semibold"><div className="h-3 w-3 rounded-full bg-green-400 animate-pulse"></div>Online</span></div> <div className="flex justify-between items-center"><p>Database Connection</p><span className="text-green-400 font-semibold">Healthy</span></div> <div className="flex justify-between items-center"><p>Blockchain Node</p><span className="text-green-400 font-semibold">Synced</span></div> </div> </div> <div className={`p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}> <h2 className="text-xl font-bold mb-4">General Settings</h2> <div className="space-y-4"> <div className="flex justify-between items-center"><label htmlFor="maintenance">Maintenance Mode</label><input type="checkbox" id="maintenance" className="toggle"/></div> <div className="flex justify-between items-center"><label htmlFor="registration">New Registrations</label><input type="checkbox" id="registration" className="toggle" defaultChecked/></div> </div> </div> </div> </div>
);

// --- Reusable Components ---
const StatCard = ({ label, value, isDarkMode }) => (<div className={`flex flex-col items-center justify-center p-6 rounded-lg border text-center ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><p className="text-4xl font-bold">{value}</p><p className={`mt-2 ${isDarkMode ? 'text-white/80' : 'text-gray-600'}`}>{label}</p></div>);
const UserTable = ({ users, type, isDarkMode }) => (<div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className={`${isDarkMode ? 'bg-[#1a1122]' : 'bg-gray-50'}`}><tr><th className="p-3">ID</th><th className="p-3">Name</th><th className="p-3">Department</th><th className="p-3">{type === 'Student' ? 'Batch' : 'Role'}</th><th className="p-3">Status</th><th className="p-3">Action</th></tr></thead><tbody className={`divide-y ${isDarkMode ? 'divide-[#362348]' : 'divide-gray-200'}`}>{users.map(user => (<tr key={user.id}><td className="p-3">{user.id}</td><td className="p-3">{user.name}</td><td className="p-3">{user.department}</td><td className="p-3">{user.batch || user.role}</td><td className="p-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>{user.status}</span></td><td className="p-3"><button className="text-[#8013ec] hover:underline">Edit</button></td></tr>))}</tbody></table></div>);
const IntegrationCard = ({ integration, isDarkMode, onSync, isSyncing }) => (<div className={`p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><div className="flex justify-between items-start"><div><h3 className="text-lg font-bold">{integration.name}</h3><p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{integration.type}</p></div><span className={`px-2 py-1 rounded-full text-xs font-semibold ${integration.status === 'Connected' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>{integration.status}</span></div><p className={`text-xs mt-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Last Sync: {integration.lastSync}</p><div className="flex gap-2 mt-4"><button disabled={isSyncing || integration.status === 'Disconnected'} onClick={() => onSync(integration.id)} className="flex-1 bg-purple-600 text-white font-semibold py-2 rounded-lg hover:scale-105 transition disabled:opacity-50 disabled:cursor-not-allowed">{isSyncing ? 'Syncing...' : 'Sync Now'}</button><button disabled={integration.status === 'Disconnected'} className={`flex-1 py-2 rounded-lg border font-semibold ${isDarkMode ? 'border-[#4d3267] hover:bg-[#362348]' : 'border-gray-300 hover:bg-gray-200'}`}>Configure</button></div></div>);
const SyncLogTable = ({ logs, isDarkMode }) => (<table className="w-full text-left text-sm"><thead className={`${isDarkMode ? 'bg-[#1a1122]' : 'bg-gray-50'}`}><tr><th className="p-3">System</th><th className="p-3">Date</th><th className="p-3">Records Synced</th><th className="p-3">Status</th></tr></thead><tbody className={`divide-y ${isDarkMode ? 'divide-[#362348]' : 'divide-gray-200'}`}>{logs.map(log => (<tr key={log.id}><td className="p-3">{log.system}</td><td className="p-3">{log.date}</td><td className="p-3">{log.records}</td><td><span className={`px-2 py-1 rounded-full text-xs font-semibold ${log.status === 'Success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{log.status}</span></td></tr>))}</tbody></table>);

// --- PDF Template Component ---
const PDFReportTemplate = ({ data, type }) => (<div id="pdf-report-content" className="w-[210mm] min-h-[297mm] p-8 bg-white text-black font-sans"><header className="flex justify-between items-center pb-4 border-b-2 border-gray-300"><div><h1 className="text-3xl font-bold text-purple-700">{data.title}</h1><p className="text-gray-600">Generated on: {new Date().toLocaleDateString()}</p></div><img src="https://placehold.co/80x80/8013ec/white?text=GECV" alt="Logo" crossOrigin="anonymous"/></header><main className="mt-8"><h2 className="text-2xl font-semibold mb-4 text-purple-700 border-b pb-2">{type} Criteria Overview</h2><table className="w-full text-left text-sm"><thead className="bg-gray-100"><tr><th className="p-3">Criterion</th><th className="p-3">Value / Score</th></tr></thead><tbody>{data.criteria.map(c => (<tr key={c.id} className="border-b"><td className="p-3">{c.name}</td><td className="p-3 font-semibold">{c.value}</td></tr>))}</tbody></table></main><footer className="text-center text-xs text-gray-500 pt-4 mt-auto absolute bottom-8 left-0 right-0">Official Report Generated by Smart Student Hub</footer></div>);

export default AdminDashboard;