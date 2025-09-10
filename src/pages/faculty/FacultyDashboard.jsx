import React, { useState, useEffect } from "react";
import facultyAvatar from '../../assets/faculty_profile_pic.jpg';
import studentAvatarM from '../../assets/Student_avatar_male.jpg';
import studentAvatarF from '../../assets/student_avatar.jpg';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
} from "chart.js";


// Register Chart.js components
ChartJS.register(
  ArcElement, Tooltip, Legend, Title,
  CategoryScale, LinearScale, BarElement, PointElement, LineElement
);

// --- MOCK DATA ---
const facultyProfile = {
    name: "Dr. Amit Singh",
    department: "Computer Science Engineering",
    avatarUrl: facultyAvatar,
};
const initialPendingApprovals = [
    { id: 1, student: "Aditya Kumar", activity: "Workshop on Deep Learning", date: "2025-08-01", aiConfidence: 75, docUrl: "https://placehold.co/600x400/261933/ffffff?text=Certificate.pdf" },
    { id: 2, student: "Rahul Verma", activity: "National Hackathon", date: "2025-07-28", aiConfidence: 78, docUrl: "https://placehold.co/600x400/261933/ffffff?text=Participation_Proof.jpg" },
    { id: 3, student: "Ananya Singh", activity: "Social Service Camp", date: "2025-07-25", aiConfidence: 65, docUrl: "https://placehold.co/600x400/261933/ffffff?text=NGO_Letter.pdf" },
];
const initialMentees = [
    { id: 101, name: "Aditya Kumar", progress: 85, avatar: studentAvatarM},
    { id: 102, name: "Rahul Verma", progress: 60, avatar:  studentAvatarM},
    { id: 103, name: "Ananya Singh", progress: 72, avatar: studentAvatarF },
];
const initialEvents = [
    { id: 1, title: "Effective Teaching Strategies Workshop", date: "2025-07-15", venue: "Room 203", status: "Completed", category: "Workshop" },
    { id: 2, title: "Seminar on Modern Research Methods", date: "2025-08-22", venue: "Auditorium", status: "Active", category: "Seminar" },
    { id: 3, title: "Workshop on Data Analysis Techniques", date: "2025-09-10", venue: "Lab 301", status: "Completed", category: "Workshop" },
    { id: 4, title: "Annual Tech Conference", date: "2025-10-05", venue: "Main Hall", status: "Upcoming", category: "Conference" },
];
const initialStudentsForResume = [
    { id: 201, name: "Rishi Sharma", enrollmentNo: "23CSE34", batch: "2025" },
    { id: 202, name: "Suraj Kumar", enrollmentNo: "22CSE38", batch: "2022" },
    { id: 203, name: "Aman Raj", enrollmentNo: "25CSE45", batch: "2025" },
    { id: 204, name: "Anshika Verma", enrollmentNo: "23CSE21", batch: "2023" },
];
const initialPastAttendees = {
    1: [
        { id: 101, name: "Aditya Kumar", enrollmentNo: "27CSE67" },
        { id: 102, name: "Rahul Verma", enrollmentNo: "23CSE09" },
    ],
    3: [
        { id: 103, name: "Ananya Singh", enrollmentNo: "24ECE12" },
        { id: 201, name: "Rishi Sharma", enrollmentNo: "23CSE34" },
        { id: 204, name: "Anshika Verma", enrollmentNo: "23CSE21" },
    ]
};


const FacultyDashboard = () => {
  // --- State Management ---
  const [activeView, setActiveView] = useState("dashboard");
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [selectedPastEvent, setSelectedPastEvent] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();
  // Data states
  const [pendingApprovals, setPendingApprovals] = useState(initialPendingApprovals);
  const [events, setEvents] = useState(initialEvents);
  const [students, setStudents] = useState(initialStudentsForResume);
  const [mentees, setMentees] = useState(initialMentees);
  const [pastAttendees, setPastAttendees] = useState(initialPastAttendees);

  // --- Handlers ---
  const handleApprovalAction = (activityId, action) => {
    console.log(`Activity ${activityId} has been ${action}.`);
    setPendingApprovals(current => current.filter(a => a.id !== activityId));
    setSelectedActivity(null);
  };
  
  const handleLogout = () => {
        logout();
        navigate('/login'); 
    };

  const handleBulkAction = (selectedIds, action) => {
    console.log(`Activities ${[...selectedIds]} have been ${action}.`);
    setPendingApprovals(current => current.filter(a => !selectedIds.has(a.id)));
  };

  const handleSaveEvent = (eventData) => {
    if (eventData.id) {
      setEvents(current => current.map(e => e.id === eventData.id ? eventData : e));
    } else {
      const newEvent = { ...eventData, id: Date.now() };
      setEvents(current => [newEvent, ...current]);
    }
  };

  const handleDeleteEvent = (eventId) => {
    setEvents(current => current.filter(e => e.id !== eventId));
  };

  const handleAttendanceUpload = (eventId, file) => {
    if (!file) return;
    console.log(`Uploading attendance for event ${eventId} from file: ${file.name}`);
    const newAttendee = { id: Date.now(), name: "New Attendee", enrollmentNo: "25CSE99" };
    setPastAttendees(current => {
        const updatedAttendees = current[eventId] ? [...current[eventId], newAttendee] : [newAttendee];
        return { ...current, [eventId]: updatedAttendees };
    });
    alert(`Attendance for "${file.name}" uploaded successfully! A new attendee has been added.`);
  };


  const renderView = () => {
    switch (activeView) {
      case "dashboard":
        return <DashboardView onVerify={setSelectedActivity} isDarkMode={isDarkMode} pendingApprovals={pendingApprovals} mentees={mentees} handleBulkAction={handleBulkAction} />;
      case "analytics":
        return <DepartmentAnalyticsView isDarkMode={isDarkMode} />;
      case "events":
        return <EventsView isDarkMode={isDarkMode} events={events} onSaveEvent={handleSaveEvent} onDeleteEvent={handleDeleteEvent} />;
      case "past-events":
        return <PastEventsView events={events} isDarkMode={isDarkMode} onViewAttendees={setSelectedPastEvent} />;
      case "students":
        return <StudentResumesView isDarkMode={isDarkMode} students={students} />;
      default:
        return <DashboardView onVerify={setSelectedActivity} isDarkMode={isDarkMode} pendingApprovals={pendingApprovals} mentees={mentees} handleBulkAction={handleBulkAction}/>;
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-[#120c18] text-white' : 'bg-gray-100 text-gray-800'} font-sans flex transition-colors`}>
      <Sidebar activeView={activeView} setActiveView={setActiveView} isDarkMode={isDarkMode} onLogout={handleLogout}/>
      <div className="flex-1 flex flex-col">
          <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
          <main className="flex-1 p-8 overflow-y-auto">
            {renderView()}
          </main>
      </div>
      {selectedActivity && (
        <VerificationModal activity={selectedActivity} onClose={() => setSelectedActivity(null)} onAction={handleApprovalAction} isDarkMode={isDarkMode} />
      )}
      {selectedPastEvent && (
        <AttendeesModal 
          event={selectedPastEvent}
          attendees={pastAttendees[selectedPastEvent.id] || []}
          onClose={() => setSelectedPastEvent(null)}
          onUpload={handleAttendanceUpload}
          isDarkMode={isDarkMode}
        />
      )}
    </div>
  );
};


// --- Main Layout Components (Sidebar, Header) ---
// --- Replace your entire old Sidebar component with this ---
const Sidebar = ({ activeView, setActiveView, isDarkMode, onLogout }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
        { id: 'analytics', label: 'Department Analytics', icon: '📊' },
        { id: 'events', label: 'Events', icon: '📅' },
        { id: 'past-events', label: 'Past Events', icon: '📜' },
        { id: 'students', label: 'Student Portfolios', icon: '👥' },
    ];

    // The incorrect handleLogout function has been REMOVED from here.

    return (
        <aside className={`w-64 ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-white border-gray-200'} flex flex-col p-4 border-r transition-colors`}>
            <div className="flex items-center gap-3 p-2 mb-8">
                <h1 className="text-xl font-bold">Smart Student Hub</h1>
            </div>
            <nav className="flex-1 space-y-2">
                {navItems.map(item => (
                    <button key={item.id} onClick={() => setActiveView(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeView === item.id ? 'bg-[#8013ec] text-white font-semibold' : isDarkMode ? 'hover:bg-[#362348]' : 'hover:bg-gray-200'}`}>
                        <span>{item.icon}</span>
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>
            <div className="mt-auto">
                <div className={`flex items-center gap-3 p-2 border-t ${isDarkMode ? 'border-[#362348]' : 'border-gray-200'} transition-colors`}>
                    <img src={facultyProfile.avatarUrl} alt="Avatar" className="h-10 w-10 rounded-full" />
                    <div>
                        <p className="font-semibold">{facultyProfile.name}</p>
                        <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{facultyProfile.department}</p>
                    </div>
                </div>
                {/* This button now calls the function passed in via props */}
                <button onClick={onLogout} className={`w-full text-center mt-2 ${isDarkMode ? 'bg-[#362348]' : 'bg-gray-200'} py-2 rounded-lg hover:bg-red-600 hover:text-white transition-colors`}>Logout</button>
            </div>
        </aside>
    );
};
const Header = ({ isDarkMode, setIsDarkMode }) => (
    <header className={`flex items-center justify-end px-8 py-4 ${isDarkMode ? 'bg-[#1a1122]/80 border-[#362348]' : 'bg-white/80 border-gray-200'} border-b transition-colors`}>
        <div className="flex items-center gap-4">
            <button className={`relative p-2 rounded-full ${isDarkMode ? 'hover:bg-[#362348]' : 'hover:bg-gray-200'}`}>🔔<span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span></button>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className={`px-3 py-2 rounded-lg font-semibold transition ${isDarkMode ? 'bg-[#362348]' : 'bg-gray-200'}`}>
                {isDarkMode ? '☀️' : '🌙'}
            </button>
            <img src={facultyProfile.avatarUrl} alt="Avatar" className="h-10 w-10 rounded-full" />
        </div>
    </header>
);

// --- View Components ---

const DashboardView = ({ onVerify, isDarkMode, pendingApprovals, mentees, handleBulkAction }) => {
    const doughnutData = { labels: ["Approved", "Pending", "Rejected"], datasets: [{ data: [45, pendingApprovals.length, 5], backgroundColor: ["#22c55e", "#f59e0b", "#ef4444"], hoverOffset: 4 }] };
    const [selectedIds, setSelectedIds] = useState(new Set());
    const handleSelect = (id) => { setSelectedIds(current => { const newSet = new Set(current); if (newSet.has(id)) { newSet.delete(id); } else { newSet.add(id); } return newSet; }); };
    const handleSelectAll = (e) => { if (e.target.checked) { setSelectedIds(new Set(pendingApprovals.map(a => a.id))); } else { setSelectedIds(new Set()); } };
    return (
        <>
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                <StatCard label="Pending Approvals" value={pendingApprovals.length} color="text-orange-400" isDarkMode={isDarkMode}/>
                <StatCard label="Approved This Month" value="45" color="text-green-400" isDarkMode={isDarkMode}/>
                <StatCard label="Total Students Mentored" value={mentees.length} isDarkMode={isDarkMode} />
            </section>
            <section className={`p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'} mb-12`}>
                <h2 className="text-xl font-bold mb-4 text-center">Approvals Distribution</h2>
                <div className="relative h-56 w-56 mx-auto"><Doughnut data={doughnutData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: isDarkMode ? 'white' : 'black' } } } }} /></div>
            </section>
            <section className="mb-12">
                <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-4">
                    <h2 className="text-3xl font-bold">Pending Approvals</h2>
                    <div className="flex gap-2">
                        <button onClick={() => { handleBulkAction(selectedIds, 'approved'); setSelectedIds(new Set()); }} disabled={selectedIds.size === 0} className="bg-green-600/20 text-green-400 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-600/40 disabled:opacity-50 disabled:cursor-not-allowed">Approve Selected</button>
                        <button onClick={() => { handleBulkAction(selectedIds, 'rejected'); setSelectedIds(new Set()); }} disabled={selectedIds.size === 0} className="bg-red-600/20 text-red-400 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600/40 disabled:opacity-50 disabled:cursor-not-allowed">Reject Selected</button>
                    </div>
                </div>
                <div className={`rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}>
                    {pendingApprovals.length > 0 ? 
                        <ApprovalTable approvals={pendingApprovals} onVerify={onVerify} isDarkMode={isDarkMode} selectedIds={selectedIds} onSelect={handleSelect} onSelectAll={handleSelectAll} /> : 
                        <p className="text-center py-8">No pending approvals. Great job! 🎉</p> 
                    }
                </div>
            </section>
            <section>
                <h2 className="text-3xl font-bold mb-4">Mentee Monitoring</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{mentees.map(mentee => <MenteeCard key={mentee.id} mentee={mentee} isDarkMode={isDarkMode}/>)}</div>
            </section>
        </>
    );
};

const DepartmentAnalyticsView = ({ isDarkMode }) => {
    const categoryData = { labels: ["Research", "Teaching", "Admin", "Outreach", "Student Affairs"], datasets: [{ data: [65, 59, 80, 81, 56], backgroundColor: ["#4F46E5", "#22c55e", "#f59e0b", "#ef4444"] }] };
    const trendData = { labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5"], datasets: [{ label: "Activity Trend", data: [65, 59, 80, 81, 56], fill: true, borderColor: "#8013ec", tension: 0.4, backgroundColor: 'rgba(128, 19, 236, 0.2)' }] };
    const chartOptions = { maintainAspectRatio: false, plugins: { legend: { labels: { color: isDarkMode ? 'white' : 'black' }}}, scales: { x: { ticks: { color: isDarkMode ? 'white' : 'black' }}, y: { ticks: { color: isDarkMode ? 'white' : 'black' }}} };
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Department Analytics</h1>
            <div className={`lg:col-span-2 p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><h3 className="font-semibold mb-4">Activities per Category</h3><div className="relative h-64"><Bar data={categoryData} options={{...chartOptions, plugins: { legend: { display: false }}}} /></div></div>
            <div className={`p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><h3 className="font-semibold mb-4">Activity Trend over Semesters</h3><div className="relative h-72"><Line data={trendData} options={chartOptions} /></div></div>
        </div>
    );
};

const EventsView = ({ isDarkMode, events, onSaveEvent, onDeleteEvent }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);
    const handleEdit = (event) => { setEditingEvent(event); setIsModalOpen(true); };
    const handleAddNew = () => { setEditingEvent(null); setIsModalOpen(true); };
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <h1 className="text-3xl font-bold">Events Management</h1>
                <button onClick={handleAddNew} className="bg-[#8013ec] px-5 py-3 rounded-lg font-semibold hover:scale-105 transition">✨ Initialize New Event</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.filter(e => e.status !== 'Completed').map(event => <EventCard key={event.id} event={event} isDarkMode={isDarkMode} onEdit={() => handleEdit(event)} onDelete={() => onDeleteEvent(event.id)} />)}
            </div>
            {isModalOpen && <EventModal event={editingEvent} onClose={() => setIsModalOpen(false)} onSave={onSaveEvent} isDarkMode={isDarkMode} />}
        </div>
    );
};

const PastEventsView = ({ events, isDarkMode, onViewAttendees }) => {
    const completedEvents = events.filter(e => e.status === 'Completed');
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Past Events & Attendance</h1>
              <div className={`rounded-lg border overflow-hidden ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}>
                <table className="w-full text-left">
                    <thead className={`${isDarkMode ? 'bg-[#1a1122]' : 'bg-gray-50'}`}>
                        <tr>
                            <th className="p-4 font-semibold">Event Title</th>
                            <th className="p-4 font-semibold">Date Completed</th>
                            <th className="p-4 font-semibold">Action</th>
                        </tr>
                    </thead>
                    <tbody className={`divide-y ${isDarkMode ? 'divide-[#362348]' : 'divide-gray-200'}`}>
                        {completedEvents.map(event => (
                            <tr key={event.id}>
                                <td className="p-4">{event.title}</td>
                                <td className="p-4">{event.date}</td>
                                <td className="p-4">
                                    <button onClick={() => onViewAttendees(event)} className={`border border-[#8013ec] text-[#8013ec] px-3 py-1 rounded-lg text-sm transition hover:bg-[#8013ec] hover:text-white`}>
                                        View Attendees
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
              </div>
        </div>
    )
};

// --- UPDATED StudentResumesView Component ---
const StudentResumesView = ({ isDarkMode, students }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [batchFilter, setBatchFilter] = useState('All');
    const [selectedStudents, setSelectedStudents] = useState(new Set());
  
    const filteredStudents = students.filter(student => {
      const matchesBatch = batchFilter === 'All' || student.batch === batchFilter;
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            student.enrollmentNo.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesBatch && matchesSearch;
    });
  
    const handleSelectAll = (e) => {
      if (e.target.checked) {
        setSelectedStudents(new Set(filteredStudents.map(s => s.id)));
      } else {
        setSelectedStudents(new Set());
      }
    };
  
    const handleSelectOne = (studentId) => {
      const newSelection = new Set(selectedStudents);
      if (newSelection.has(studentId)) {
        newSelection.delete(studentId);
      } else {
        newSelection.add(studentId);
      }
      setSelectedStudents(newSelection);
    };
  
    const handleDownloadSelected = () => {
      if (selectedStudents.size === 0) return;
      // In a real app, you would trigger a download process here
      alert(`Simulating portfolio download for ${selectedStudents.size} selected students.`);
      console.log("Downloading portfolios for students:", Array.from(selectedStudents));
    };
  
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Student Portfolios</h1>
        
        {/* Filter and Action Bar */}
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 p-4 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}">
            <div className="flex flex-wrap items-center gap-4">
                <input
                    type="text"
                    placeholder="Search by name or enrollment..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`px-4 py-2 rounded-lg border flex-grow md:flex-grow-0 ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-gray-100 border-gray-300'}`}
                />
                <select
                    value={batchFilter}
                    onChange={(e) => setBatchFilter(e.target.value)}
                    className={`px-4 py-2 rounded-lg border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-gray-100 border-gray-300'}`}
                >
                    <option value="All">All Batches</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                </select>
            </div>
            <button
                onClick={handleDownloadSelected}
                disabled={selectedStudents.size === 0}
                className="bg-[#8013ec] text-white px-4 py-2 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Download Selected ({selectedStudents.size})
            </button>
        </div>
  
        {/* Student Table */}
        <div className={`rounded-lg border overflow-hidden ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}>
          <table className="w-full text-left">
            <thead className={`${isDarkMode ? 'bg-[#1a1122]' : 'bg-gray-50'}`}>
              <tr>
                <th className="p-4 w-12">
                  <input
                    type="checkbox"
                    onChange={handleSelectAll}
                    checked={filteredStudents.length > 0 && selectedStudents.size === filteredStudents.length}
                    className={`bg-transparent ${isDarkMode ? 'border-gray-600' : 'border-gray-300'}`}
                  />
                </th>
                <th className="p-4 font-semibold">Student Name</th>
                <th className="p-4 font-semibold">Enrollment No.</th>
                <th className="p-4 font-semibold">Batch</th>
                <th className="p-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isDarkMode ? 'divide-[#362348]' : 'divide-gray-200'}`}>
              {filteredStudents.map(student => (
                <tr key={student.id}>
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedStudents.has(student.id)}
                      onChange={() => handleSelectOne(student.id)}
                      className={`bg-transparent ${isDarkMode ? 'border-gray-600' : 'border-gray-300'}`}
                    />
                  </td>
                  <td className="p-4">{student.name}</td>
                  <td className="p-4">{student.enrollmentNo}</td>
                  <td className="p-4">{student.batch}</td>
                  <td className="p-4">
                    <button className={`border border-[#8013ec] text-[#8013ec] px-3 py-1 rounded-lg text-sm transition hover:bg-[#8013ec] hover:text-white`}>Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
};


// --- Reusable Sub-Components & Modals ---
const StatCard = ({ label, value, color, isDarkMode }) => (<div className={`flex flex-col items-center justify-center p-6 rounded-lg border text-center ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><p className={`text-5xl font-bold ${color || ""}`}>{value}</p><p className={`mt-2 ${isDarkMode ? 'text-white/80' : 'text-gray-600'}`}>{label}</p></div>);
const ApprovalTable = ({ approvals, onVerify, isDarkMode, selectedIds, onSelect, onSelectAll }) => (<div className="overflow-x-auto"><table className="w-full text-left min-w-max"><thead><tr className={`border-b text-sm ${isDarkMode ? 'border-[#4d3267] text-white/80' : 'border-gray-200 text-gray-500'}`}><th className="p-3"><input type="checkbox" onChange={onSelectAll} className={`bg-transparent ${isDarkMode ? 'border-gray-600' : 'border-gray-300'}`} /></th><th className="p-3">Student</th><th className="p-3">Activity</th><th className="p-3">AI Confidence</th><th className="p-3">Date</th><th className="p-3">Action</th></tr></thead><tbody>{approvals.map(item => (<tr key={item.id} className={`border-b ${isDarkMode ? 'border-[#362348] hover:bg-[#362348]/50' : 'border-gray-200 hover:bg-gray-50'}`}><td className="p-3"><input type="checkbox" checked={selectedIds.has(item.id)} onChange={() => onSelect(item.id)} className={`bg-transparent ${isDarkMode ? 'border-gray-600' : 'border-gray-300'}`} /></td><td className="p-3">{item.student}</td><td className="p-3">{item.activity}</td><td className={`p-3 font-semibold`}>{item.aiConfidence}%</td><td className="p-3">{item.date}</td><td className="p-3"><button onClick={() => onVerify(item)} className="bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:scale-105 transition">Verify</button></td></tr>))}</tbody></table></div>);
const VerificationModal = ({ activity, onClose, onAction, isDarkMode }) => (<div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm z-50"><div className={`p-6 rounded-lg w-full max-w-4xl relative border flex flex-col md:flex-row gap-6 ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><button className={`absolute top-4 right-4 ${isDarkMode ? 'text-white/70 hover:text-white' : 'text-gray-500 hover:text-black'}`} onClick={onClose}>&times;</button><div className={`flex-1 rounded-lg p-4 ${isDarkMode ? 'bg-[#1a1122]' : 'bg-gray-100'}`}><h3 className="text-lg font-bold mb-2">Document Viewer</h3><div className="w-full h-96 bg-black rounded flex items-center justify-center"><img src={activity.docUrl} alt="Document Preview" className="max-h-full max-w-full"/></div></div><div className="w-full md:w-1/3"><h2 className="text-2xl font-bold mb-2">Verify Activity</h2><p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{activity.student} - {activity.activity}</p><textarea className={`w-full p-3 rounded-lg border text-sm ${isDarkMode ? 'bg-[#1a1122] border-[#362348] text-white' : 'bg-gray-100 border-gray-300 text-black'}`} rows="4" placeholder="Add feedback or comments..."></textarea><div className="flex gap-3 mt-4"><button onClick={() => onAction(activity.id, 'approved')} className="bg-green-600 px-4 py-3 rounded-lg flex-1 font-semibold text-white hover:scale-105 transition">Approve</button><button onClick={() => onAction(activity.id, 'rejected')} className="bg-red-600 px-4 py-3 rounded-lg flex-1 font-semibold text-white hover:scale-105 transition">Reject</button></div></div></div></div>);
const EventCard = ({ event, isDarkMode, onEdit, onDelete }) => (<div className={`rounded-lg border p-4 flex flex-col ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><h3 className="font-bold text-lg">{event.title}</h3><span className={`px-2 py-1 text-xs rounded-full self-start ${event.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>{event.status}</span><p className="text-sm text-gray-400 mt-2">Date: {event.date}</p><p className="text-sm text-gray-400 mb-4">Venue: {event.venue}</p><div className="mt-auto flex gap-2"><button onClick={onEdit} className={`flex-1 py-2 rounded-lg text-sm ${isDarkMode ? 'bg-[#362348] hover:bg-purple-600' : 'bg-gray-200 hover:bg-purple-600 hover:text-white'}`}>Edit</button><button onClick={onDelete} className={`flex-1 py-2 rounded-lg text-sm ${isDarkMode ? 'bg-[#362348] hover:bg-red-600' : 'bg-gray-200 hover:bg-red-600 hover:text-white'}`}>Delete</button></div></div>);
const EventModal = ({ event, onClose, onSave, isDarkMode }) => {
    const [formData, setFormData] = useState(event || { title: '', date: '', venue: '', category: 'Workshop', status: 'Upcoming' });
    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});
    const handleSubmit = (e) => { e.preventDefault(); onSave(formData); onClose(); };
    return (<div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm z-50"><div className={`p-8 rounded-lg w-full max-w-lg relative border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><button className={`absolute top-4 right-4 ${isDarkMode ? 'text-white/70 hover:text-white' : 'text-gray-500 hover:text-black'}`} onClick={onClose}>&times;</button><h2 className="text-2xl font-bold mb-6">{event ? 'Edit Event' : 'Initialize New Event'}</h2><form onSubmit={handleSubmit} className="space-y-4"><input name="title" value={formData.title} onChange={handleChange} placeholder="Event Title" className={`w-full px-4 py-2 rounded-lg border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-gray-100 border-gray-300'}`} required /><input name="date" type="date" value={formData.date} onChange={handleChange} className={`w-full px-4 py-2 rounded-lg border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-gray-100 border-gray-300'}`} required /><input name="venue" value={formData.venue} onChange={handleChange} placeholder="Venue" className={`w-full px-4 py-2 rounded-lg border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-gray-100 border-gray-300'}`} required /><select name="category" value={formData.category} onChange={handleChange} className={`w-full px-4 py-2 rounded-lg border ${isDarkMode ? 'bg-[#1a1122] border-[#362348]' : 'bg-gray-100 border-gray-300'}`}><option>Workshop</option><option>Seminar</option><option>Conference</option></select><button type="submit" className="w-full bg-[#8013ec] text-white py-3 rounded-lg font-semibold hover:scale-105 transition">Save Event</button></form></div></div>);
}
const MenteeCard = ({ mentee, isDarkMode }) => (<div className={`p-4 rounded-lg border flex flex-col items-center text-center cursor-pointer transition hover:scale-105 ${isDarkMode ? "bg-[#261933] border-[#4d3267]" : "bg-white border-gray-200"}`}><img src={mentee.avatar} alt={mentee.name} className="h-20 w-20 rounded-full mb-3" /><h3 className="font-bold">{mentee.name}</h3><p className={`text-sm mb-2 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>Progress: {mentee.progress}%</p><div className={`w-full rounded-full h-2 ${isDarkMode ? "bg-[#362348]" : "bg-gray-200"}`}><div className="bg-gradient-to-r from-[#4F46E5] to-[#8013ec] h-2 rounded-full" style={{ width: `${mentee.progress}%` }}></div></div></div>);

const AttendeesModal = ({ event, attendees, onClose, onUpload, isDarkMode }) => {
    const fileInputRef = React.useRef(null);
    const handleFileChange = (e) => { const file = e.target.files[0]; if (file) { onUpload(event.id, file); } };
    const triggerFileUpload = () => { fileInputRef.current.click(); };
    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm z-50">
            <div className={`p-8 rounded-lg w-full max-w-2xl relative border flex flex-col ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`} style={{maxHeight: '90vh'}}>
                <button className={`absolute top-4 right-4 ${isDarkMode ? 'text-white/70 hover:text-white' : 'text-gray-500 hover:text-black'}`} onClick={onClose}>&times;</button>
                <div className="flex-shrink-0 mb-4">
                    <h2 className="text-2xl font-bold">Attendees for "{event.title}"</h2>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Attendees: {attendees.length}</p>
                </div>
                <div className="flex-grow overflow-y-auto mb-4">
                    <table className="w-full text-left">
                        <thead className={`sticky top-0 ${isDarkMode ? 'bg-[#261933]' : 'bg-white'}`}>
                            <tr>
                                <th className="p-2 font-semibold">Student Name</th>
                                <th className="p-2 font-semibold">Enrollment No.</th>
                            </tr>
                        </thead>
                        <tbody className={`divide-y ${isDarkMode ? 'divide-[#362348]' : 'divide-gray-200'}`}>
                            {attendees.map(student => (
                                <tr key={student.id}>
                                    <td className="p-2">{student.name}</td>
                                    <td className="p-2">{student.enrollmentNo}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="flex-shrink-0 mt-auto">
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" />
                    <button onClick={triggerFileUpload} className="w-full bg-[#8013ec] text-white py-3 rounded-lg font-semibold hover:scale-105 transition">
                        ↑ Upload Attendance Sheet
                    </button>
                </div>
            </div>
        </div>
    );
};


export default FacultyDashboard;