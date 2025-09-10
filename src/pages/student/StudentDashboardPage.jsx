import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Pie, Line } from "react-chartjs-2";
import portfolioQrImage from '../../assets/web_portfolio_qr.png';
import studentAvatarM from '../../assets/Student_avatar_male.jpg';
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale,
  LinearScale, PointElement, LineElement, Title,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  ArcElement, Tooltip, Legend, Title,
  CategoryScale, LinearScale, PointElement, LineElement
);

// --- MOCK DATA & CONFIGURATION ---

const creditPointMap = {
    'National Workshop': 20,
    'Hackathon Submission': 25,
    'Tech Fest Volunteer': 10,
    'Annual Sports Meet': 15,
    'Club Volunteering': 5,
};

const initialProfile = {
  name: "Aditya Kumar",
  enrollmentNo: "23CSE67",
  department: "Computer Science Engineering",
  Batch:2023,
  avatarUrl: studentAvatarM,
};

const initialActivities = [
    { 
        id: 1, 
        title: "Workshop on AI Ethics", 
        type: "Workshop", 
        status: "Approved", 
        category: "Technical", 
        verifiedBy: "Dr. Amit Singh", 
        date: "2025-09-10",
        points: creditPointMap['National Workshop'], 
        transactionHash: "0xEB3e74bf0eBE54d927D0819c03b5FA21ab585DCD", 
        ipfsCid: "QmXoW8V1b9g3NQfYwJzP8gC4z5nF3E6h4b7c9D8e7A6f5B",
        remarks: [
            "Exceptional participation and insightful questions.",
            "His final presentation was well-researched and thoughtfully delivered.",
            "Highly recommend for advanced projects in AI ethics."
        ]
    },
    { id: 2, title: "Hackathon Submission", type: "Hackathon", status: "Pending Faculty Approval", category: "Technical", verifiedBy: "Pending", date: "2024-06-01", points: creditPointMap['Hackathon Submission'], transactionHash: null, ipfsCid: null, remarks: null },
    { id: 3, title: "Annual Sports Meet", type: "Sports", status: "Rejected", category: "Sports", verifiedBy: "Dr. Amit Singh", date: "2024-04-20", points: creditPointMap['Annual Sports Meet'], transactionHash: null, ipfsCid: null, remarks: ["Doesn't Meet Criteria"]},
    { id: 4, title: "Tech Fest Volunteer", type: "Volunteering", status: "Approved", category: "Social Service", verifiedBy: "Dr. Arjun Singh", date: "2024-03-10", points: creditPointMap['Tech Fest Volunteer'], transactionHash: "0x456fghij789klmno123abcde456fghij789klmno123abcde456fghij789kl", ipfsCid: "QmYpXoW8V1b9g3NQfYwJzP8gC4z5nF3E6h4b7c9D8e7A6f5C", remarks: ["Demonstrated excellent leadership and organizational skills."] },
    { id: 5, title: "Club Volunteering", type: "Volunteering", status: "Approved", category: "Social Service", verifiedBy: "Dr. Ram Kumar", date: "2024-02-18", points: creditPointMap['Club Volunteering'], transactionHash: "0x789klmno123abcde456fghij789klmno123abcde456fghij789klmno123a", ipfsCid: "QmZpXoW8V1b9g3NQfYwJzP8gC4z5nF3E6h4b7c9D8e7A6f5D", remarks: ["Consistent and reliable volunteer."] },
];

const initialSkills = [
    { name: "Leadership", level: 75, icon: "👑" },
    { name: "Technical", level: 90, icon: "💻" },
    { name: "Communication", level: 60, icon: "🗣️" },
    { name: "Creativity", level: 45, icon: "🎨" },
];

const initialNotifications = [
    { id: 1, message: "✅ Your 'AI Workshop' was approved. +20 Points!", time: "1 day ago" },
    { id: 2, message: "❗️ Your 'Hackathon' submission needs details.", time: "3 days ago" },
    { id: 3, message: "🏆 New Badge Unlocked: Social Contributor!", time: "5 days ago" },
];

const badgeConfig = {
    'Tech Expert': { icon: '🤖', description: 'Participate in 2+ Technical activities', condition: (activities) => activities.filter(a => a.category === 'Technical').length >= 2 },
    'Social Contributor': { icon: '🤝', description: 'Contribute to 2+ Social Service events', condition: (activities) => activities.filter(a => a.category === 'Social Service').length >= 2 },
    'Sports Star': { icon: '🏅', description: 'Excel in a Sports activity', condition: (activities) => activities.filter(a => a.category === 'Sports').length >= 1 },
    'Creative Mind': { icon: '💡', description: 'Complete a Cultural or Creative event', condition: (activities) => activities.filter(a => a.category === 'Cultural').length >= 1 },
};

const leaderboardData = [
    { rank: 1, name: 'Shruti Sharma', points: 125, department: 'CSE' },
    { rank: 2, name: 'Anuj Sharma', points: 110, department: 'ME' },
    { rank: 3, name: 'You', points: 85, department: 'CSE', isCurrentUser: true },
    { rank: 4, name: 'Love Kumar', points: 80, department: 'CE' },
    { rank: 5, name: 'Samrat Bhardwaj', points: 75, department: 'ECE' },
];


// --- Main Component ---
const StudentDashboardPage = () => {
  const navigate = useNavigate();
  const { logout } = useAuth(); 
  const handleLogout = () => {
        logout(); 
        navigate('/login');
    };
  const [activities, setActivities] = useState(initialActivities);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [showActivityDetailsModal, setShowActivityDetailsModal] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [verificationQrCodeUrl, setVerificationQrCodeUrl] = useState('');

  const approvedActivities = activities.filter(a => a.status === "Approved");
  const totalPoints = approvedActivities.reduce((sum, activity) => sum + activity.points, 0);
  leaderboardData[2].points = totalPoints;
  leaderboardData.sort((a,b) => b.points - a.points);
  const userRank = leaderboardData.findIndex(u => u.isCurrentUser) + 1;

  const earnedBadges = Object.entries(badgeConfig)
    .filter(([_, badge]) => badge.condition(approvedActivities))
    .map(([name, badge]) => ({ name, ...badge }));

  useEffect(() => {
    const loadScript = (src, id) => {
        if (!document.getElementById(id)) {
            const script = document.createElement('script');
            script.src = src;
            script.id = id;
            script.async = true;
            document.body.appendChild(script);
        }
    };
    loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js", "html2canvas-script");
    loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js", "jspdf-script");

    const verificationUrl = `${window.location.origin}/verify-credentials/${initialProfile.enrollmentNo}`;
    setVerificationQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(verificationUrl)}&bgcolor=ffffff`);
  }, []);

  const stats = {
    submitted: activities.length,
    approved: approvedActivities.length,
    pending: activities.filter(a => a.status.startsWith("Pending")).length,
    points: totalPoints,
    pointsGoal: 200,
  };

  const handleAddActivity = (newActivityData) => {
    const points = creditPointMap[newActivityData.type] || 0;
    const newActivity = { id: Date.now(), ...newActivityData, status: "Pending AI Scan", verifiedBy: "Pending", points, transactionHash: null, ipfsCid: null, remarks: null };
    setActivities([newActivity, ...activities]);
    setNotifications([{id: Date.now(), message: `📄 '${newActivity.title}' submitted.`, time: "Just now"}, ...notifications]);
    setShowSubmissionModal(false);
  };

  const handleDownloadPDF = async () => {
    if (typeof window.html2canvas === 'undefined' || typeof window.jspdf === 'undefined') {
        alert("PDF generation tools are still loading. Please try again in a moment.");
        return;
    }
    setIsDownloadingPdf(true);
    const portfolioElement = document.getElementById('portfolio-pdf-content');
    portfolioElement.style.opacity = '1';
    try {
        await new Promise(resolve => setTimeout(resolve, 100));
        const canvas = await window.html2canvas(portfolioElement, { useCORS: true, scale: 2 });
        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${initialProfile.name}_Portfolio.pdf`);
    } catch (error) {
        console.error("Error generating PDF:", error);
        alert("Could not generate PDF. Please try again.");
    } finally {
        portfolioElement.style.opacity = '0';
        setIsDownloadingPdf(false);
    }
  };
  
  const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
//   const handleLogout = () => { window.location.href = '/login'; };
  
  const pieData = {
    labels: ["Technical", "Social", "Sports"],
    datasets: [{
      data: [60, 25, 15],
      backgroundColor: ["#ef4444", "#3b82f6", "#22c55e"],
      hoverOffset: 4
    }]
  };
  const lineData = { labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], datasets: [{ label: "Submissions", data: [5, 10, 7, 15, 20, 18], borderColor: "#8013ec", backgroundColor: "rgba(128, 19, 236, 0.3)", fill: true, tension: 0.4 }] };

  return (
    <div className={`min-h-screen font-sans transition-colors ${isDarkMode ? 'bg-[#1a1122] text-white' : 'bg-gray-50 text-gray-800'}`}>
        <Header profile={initialProfile} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} setShowNotifications={setShowNotifications} showNotifications={showNotifications} notifications={notifications} onLogout={handleLogout} scrollToSection={scrollToSection} />
        
        <main className="p-4 md:p-8 max-w-7xl mx-auto">
          <ProfileSection profile={initialProfile} isDarkMode={isDarkMode} />
          <DashboardOverview stats={stats} isDarkMode={isDarkMode} />
          <GamificationSection badges={earnedBadges} leaderboard={leaderboardData} userRank={userRank} isDarkMode={isDarkMode} />
          <SkillsSection skills={initialSkills} isDarkMode={isDarkMode} />
          <AnalyticsSection pieData={pieData} lineData={lineData} isDarkMode={isDarkMode}/>
          <ActivitySection activities={activities} onShowModal={() => setShowSubmissionModal(true)} onViewActivity={setShowActivityDetailsModal} isDarkMode={isDarkMode} />
          {/* This is the CORRECT way to CALL the component */}
          <PortfolioSection 
            onDownloadPDF={handleDownloadPDF} 
            profile={initialProfile} 
            isDarkMode={isDarkMode} 
            isDownloadingPdf={isDownloadingPdf} 
            onShowQr={() => setShowQrModal(true)} 
          />
        </main>

        {showSubmissionModal && <SubmissionModal onClose={() => setShowSubmissionModal(false)} onSubmit={handleAddActivity} isDarkMode={isDarkMode} />}
        {showActivityDetailsModal && <ActivityDetailsModal activity={showActivityDetailsModal} onClose={() => setShowActivityDetailsModal(null)} isDarkMode={isDarkMode} />}
        {showQrModal && <PresentationQRModal onClose={() => setShowQrModal(false)} />}
        
        <div id="portfolio-pdf-container" className="fixed top-0 left-0 -z-10 opacity-0" aria-hidden="true">
            <PortfolioPDF profile={initialProfile} skills={initialSkills} activities={approvedActivities} verificationQrCodeUrl={verificationQrCodeUrl} badges={earnedBadges} />
        </div>
    </div>
  );
};

// --- Child Components ---
// (All helper components are defined here, OUTSIDE the main component)

const Header = ({ profile, isDarkMode, setIsDarkMode, showNotifications, setShowNotifications, notifications, onLogout, scrollToSection }) => (
    <header className={`sticky top-0 z-30 flex items-center justify-between px-4 md:px-10 py-4 border-b backdrop-blur-sm transition-colors ${isDarkMode ? 'bg-[#1a1122]/80 border-[#362348]' : 'bg-white/80 border-gray-200'}`}>
        <h2 className="text-lg md:text-xl font-bold">Smart Student Hub</h2>
        <nav className="hidden md:flex gap-6 font-medium"><button onClick={() => scrollToSection("dashboard")} className="hover:text-[#8013ec] transition-colors">Dashboard</button><button onClick={() => scrollToSection("activities")} className="hover:text-[#8013ec] transition-colors">Activities</button><button onClick={() => scrollToSection("portfolio")} className="hover:text-[#8013ec] transition-colors">Portfolio</button></nav>
        <div className="flex items-center gap-2 md:gap-4">
            <button onClick={() => setIsDarkMode(!isDarkMode)} className={`px-3 py-2 rounded-lg font-semibold transition ${isDarkMode ? 'bg-[#362348]' : 'bg-gray-200'}`}>{isDarkMode ? '☀️' : '🌙'}</button>
            <div className="relative"><button onClick={() => setShowNotifications(!showNotifications)} className={`relative p-2 rounded-full transition ${isDarkMode ? 'hover:bg-[#362348]' : 'hover:bg-gray-200'}`}>🔔<span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span></button>{showNotifications && <NotificationsPanel notifications={notifications} isDarkMode={isDarkMode} />}</div>
            <ProfileDropdown avatarUrl={profile.avatarUrl} onLogout={onLogout} isDarkMode={isDarkMode} />
        </div>
    </header>
);

const ProfileDropdown = ({ avatarUrl, onLogout, isDarkMode }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (<div className="relative"><button onClick={() => setIsOpen(!isOpen)}><img src={avatarUrl} alt="Avatar" className="h-10 w-10 rounded-full" crossOrigin="anonymous" /></button>{isOpen && (<div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><button onClick={onLogout} className={`w-full text-left px-4 py-2 rounded-lg ${isDarkMode ? 'hover:bg-[#362348]' : 'hover:bg-gray-100'}`}>Logout</button></div>)}</div>);
};

const ProfileSection = ({ profile, isDarkMode }) => (<section className="flex flex-col md:flex-row items-center gap-8 mb-12"><img src={profile.avatarUrl} alt="Student" className="h-32 w-32 rounded-full object-cover shadow-lg border-2 border-[#8013ec]" crossOrigin="anonymous" /><div><h1 className="text-3xl md:text-4xl font-bold">{profile.name}</h1><p className={`text-lg mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Enrollment No: {profile.enrollmentNo}</p><p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{profile.department} - Semester {profile.semester}</p></div></section>);

const StatCard = ({ label, value, color, isDarkMode }) => (
    <div className={`flex flex-col gap-2 rounded-lg p-6 items-center justify-center border transition hover:border-[#8013ec] hover:scale-105 ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-gray-100 border-gray-200'}`}>
        <p className={`text-4xl font-bold ${color || ""}`}>{value}</p>
        <p className={`text-sm font-medium text-center ${isDarkMode ? 'text-white/80' : 'text-gray-600'}`}>{label}</p>
    </div>
);

const DashboardOverview = ({ stats, isDarkMode }) => (<section id="dashboard" className="mb-12"><h2 className="text-3xl font-bold mb-6">Dashboard Overview</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"><StatCard label="Total Activities Submitted" value={stats.submitted} isDarkMode={isDarkMode} /><StatCard label="Approved Activities" value={stats.approved} color="text-green-400" isDarkMode={isDarkMode} /><StatCard label="Pending Activities" value={stats.pending} color="text-orange-400" isDarkMode={isDarkMode} /><StatCard label="Total Credit Points" value={stats.points} isDarkMode={isDarkMode} /></div><div className={`mt-8 rounded-lg p-4 border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-gray-100 border-gray-200'}`}><div className="flex justify-between items-center mb-2"><p className={`text-md font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Credit Points Progress</p><p className="font-bold text-lg text-[#8013ec]">{`${stats.points} / ${stats.pointsGoal}`}</p></div><div className={`w-full rounded-full h-4 ${isDarkMode ? 'bg-[#362348]' : 'bg-gray-200'}`}><div className="bg-gradient-to-r from-[#4F46E5] to-[#8013ec] h-4 rounded-full" style={{ width: `${(stats.points / stats.pointsGoal) * 100}%` }}></div></div></div></section>);

const GamificationSection = ({ badges, leaderboard, userRank, isDarkMode }) => ( <section id="gamification" className="mb-12"> <div className="grid grid-cols-1 lg:grid-cols-2 gap-8"> <div className={`p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-gray-100 border-gray-200'}`}> <h3 className="text-2xl font-bold mb-4">Badges & Achievements</h3> <div className="grid grid-cols-2 md:grid-cols-4 gap-4"> {badges.length > 0 ? badges.map(badge => <BadgeCard key={badge.name} {...badge} isDarkMode={isDarkMode} />) : <p className={`col-span-full text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>No badges earned yet. Keep participating!</p>} </div> </div> <div className={`p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-gray-100 border-gray-200'}`}> <h3 className="text-2xl font-bold mb-4">Semester Leaderboard</h3> <LeaderboardTable leaderboard={leaderboard} userRank={userRank} isDarkMode={isDarkMode} /> </div> </div> </section>);

const SkillsSection = ({ skills, isDarkMode }) => (<section id="skills" className="mb-12"><h2 className="text-3xl font-bold mb-6">Skills & Badges</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-6">{skills.map(skill => <SkillCard key={skill.name} {...skill} isDarkMode={isDarkMode} />)}</div><p className={`text-sm text-center mt-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>This section shows your progress in key skill areas.</p></section>);

const AnalyticsSection = ({ pieData, lineData, isDarkMode }) => (<section className="mb-12"><h2 className="text-3xl font-bold mb-6">Analytics</h2><div className="grid grid-cols-1 lg:grid-cols-3 gap-6"><div className={`p-6 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-gray-100 border-gray-200'}`}><h3 className="mb-4 font-semibold text-center">Activities by Category</h3><div className="relative h-52"><Pie data={pieData} options={{ maintainAspectRatio: false, plugins: { legend: { labels: { color: isDarkMode ? 'white' : 'black' } } } }} /></div></div><div className={`p-6 rounded-lg border lg:col-span-2 ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-gray-100 border-gray-200'}`}><h3 className="mb-4 font-semibold text-center">Submissions Over Time</h3><div className="relative h-52"><Line data={lineData} options={{ maintainAspectRatio: false, plugins: { legend: { labels: { color: isDarkMode ? 'white' : 'black' }}}, scales: { x: { ticks: { color: isDarkMode ? 'white' : 'black' }}, y: { ticks: { color: isDarkMode ? 'white' : 'black' }}} }} /></div></div></div></section>);

const ActivitySection = ({ activities, onShowModal, onViewActivity, isDarkMode }) => (<section id="activities" className="mb-12"><div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4"><h2 className="text-3xl font-bold">My Activities</h2><button onClick={onShowModal} className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-[#4F46E5] to-[#8013ec] text-white rounded-lg font-bold hover:scale-105 transition shadow-lg">➕ Submit New Activity</button></div><ActivityTable activities={activities} onViewActivity={onViewActivity} isDarkMode={isDarkMode} /></section>);

const PortfolioSection = ({ onDownloadPDF, profile, isDarkMode, isDownloadingPdf, onShowQr }) => {
    const portfolioUrl = "https://adityaportfolio93.vercel.app/";
    return (
        <section id="portfolio" className={`mb-12 p-8 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-gray-100 border-gray-200'}`}>
            <h2 className="text-3xl font-bold mb-6">My Portfolio & Certificates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                    <h3 className="text-xl font-semibold mb-4">Portfolio Tools</h3>
                    <div className="flex flex-wrap gap-4 mb-6">
                        <button onClick={onDownloadPDF} disabled={isDownloadingPdf} className="bg-[#8013ec] text-white px-5 py-3 rounded-lg font-bold hover:scale-105 transition disabled:opacity-50 disabled:cursor-wait">
                            {isDownloadingPdf ? 'Downloading...' : '⬇ Download PDF'}
                        </button>
                        <a href={portfolioUrl} target="_blank" rel="noopener noreferrer" className={`px-5 py-3 rounded-lg font-bold hover:scale-105 transition border ${isDarkMode ? 'bg-[#1a1122] border-[#4d3267]' : 'bg-gray-200 border-gray-300'}`}>
                            🔗 View Web Portfolio
                        </a>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Certificates Repository</h3>
                        <div className="space-y-4">
                            <CertCard title="AI Workshop Certificate" date="2024-05-10" isDarkMode={isDarkMode}/>
                            <CertCard title="Hackathon Participation" date="2024-06-01" isDarkMode={isDarkMode} />
                        </div>
                        {/* --- THIS IS THE CORRECTED LINE --- */}
                        <Link to="/verify" className={`inline-block mt-6 px-5 py-3 rounded-lg font-bold hover:scale-105 transition border ${isDarkMode ? 'bg-[#1a1122] border-[#4d3267]' : 'bg-gray-200 border-gray-300'}`}>
                            🔍 Verify on Blockchain
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                     <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-[#1a1122]' : 'bg-gray-200'}`}>
                        <img src={portfolioQrImage} alt="Web Portfolio QR Code" className="h-40 w-40 rounded-md" />
                     </div>
                     <button onClick={onShowQr} className="mt-4 w-full bg-[#8013ec]/20 text-[#8013ec] font-semibold py-2 rounded-lg hover:bg-[#8013ec]/40 transition">
                        Present QR Code
                     </button>
                </div>
            </div>
        </section>
    );
};

const PortfolioPDF = ({ profile, skills, activities, verificationQrCodeUrl, badges }) => ( <div id="portfolio-pdf-content" className="w-[210mm] min-h-[297mm] p-8 bg-white text-black font-sans"> <header className="flex items-center justify-between pb-4 border-b-2 border-gray-300"> <h1 className="text-4xl font-bold text-purple-700">{profile.name}</h1></header> <main className="mt-8"> <div className="flex gap-8"> <div className="w-1/3"> <img src={profile.avatarUrl} alt="Student Avatar" className="rounded-full w-40 h-40 mx-auto" crossOrigin="anonymous"/> <h2 className="text-2xl font-semibold mt-6 mb-4 text-purple-700 border-b pb-2">Skills Overview</h2> <div className="space-y-3">{skills.map(s => (<div key={s.name}><p className="font-semibold">{s.name}</p><div className="w-full bg-gray-200 rounded-full h-4"><div className="bg-purple-600 h-4 rounded-full" style={{width: `${s.level}%`}}></div></div></div>))}</div> <h2 className="text-2xl font-semibold mt-6 mb-4 text-purple-700 border-b pb-2">Badges</h2> <div className="flex flex-wrap gap-2">{badges.map(b => (<div key={b.name} className="text-center p-2 rounded-lg bg-gray-100 w-20"><div className="text-3xl">{b.icon}</div><p className="text-xs font-semibold mt-1">{b.name}</p></div>))}</div> </div> <div className="w-2/3"> <h2 className="text-2xl font-semibold mb-4 text-purple-700 border-b pb-2">Approved Activities</h2> <table className="w-full text-left text-sm"> <thead className="bg-gray-100"><tr><th className="p-2">Activity</th><th className="p-2">Type</th><th className="p-2">Date</th><th className="p-2">Points</th></tr></thead> <tbody>{activities.map(act => (<tr key={act.id} className="border-b"><td className="p-2">{act.title}</td><td className="p-2">{act.type}</td><td className="p-2">{act.date}</td><td className="p-2 font-bold text-purple-600">{act.points}</td></tr>))}</tbody> </table> </div> </div> </main> <footer className="flex justify-between items-center text-xs text-gray-500 pt-4 mt-8 border-t"> <p>Portfolio generated on {new Date().toLocaleDateString()}</p> <div className="text-center"> <img src={verificationQrCodeUrl} alt="Verification QR Code" className="h-20 w-20 mx-auto" crossOrigin="anonymous"/> <p className="mt-1 font-semibold">Scan to Verify Credentials</p> </div> </footer> </div>);

const statusColorMap = { Approved: { text: "text-green-400", bg: "bg-green-500/20" }, "Pending Faculty Approval": { text: "text-orange-400", bg: "bg-orange-500/20" }, "Pending AI Scan": { text: "text-yellow-400", bg: "bg-yellow-500/20" }, Rejected: { text: "text-red-400", bg: "bg-red-500/20" },};

const ActivityTable = ({ activities, onViewActivity, isDarkMode }) => ( <div className={`mt-4 overflow-x-auto rounded-lg border ${isDarkMode ? 'border-[#4d3267]' : 'border-gray-200'}`}> <table className="w-full min-w-max"> <thead className={`${isDarkMode ? 'bg-[#261933]' : 'bg-gray-50'}`}> <tr> {["Activity", "Type", "Status", "Points", "Date", "Actions"].map((head) => (<th key={head} className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkMode ? 'text-white/80' : 'text-gray-500'}`}>{head}</th>))} </tr> </thead> <tbody className={`divide-y ${isDarkMode ? 'divide-[#4d3267]' : 'divide-gray-200'}`}> {activities.map(activity => { const color = statusColorMap[activity.status] || { text: 'text-gray-400', bg: 'bg-gray-500/20' }; return ( <tr key={activity.id} className={`${isDarkMode ? 'hover:bg-[#261933]' : 'hover:bg-gray-50'}`}> <td className="px-6 py-4 whitespace-nowrap font-medium">{activity.title}</td> <td className={`px-6 py-4 whitespace-nowrap ${isDarkMode ? 'text-white/80' : 'text-gray-600'}`}>{activity.type}</td> <td className="px-6 py-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${color.bg} ${color.text}`}>{activity.status}</span></td> <td className={`px-6 py-4 whitespace-nowrap font-bold ${isDarkMode ? 'text-[#a78bfa]' : 'text-[#8013ec]'}`}>{activity.status === 'Approved' ? activity.points : '-'}</td> <td className={`px-6 py-4 whitespace-nowrap ${isDarkMode ? 'text-white/80' : 'text-gray-600'}`}>{activity.date}</td> <td className="px-6 py-4 text-[#8013ec] hover:underline cursor-pointer font-medium" onClick={() => onViewActivity(activity)}>View</td> </tr> ) })} </tbody> </table> </div>);

const CertCard = ({ title, date, isDarkMode }) => (<div className={`flex items-center justify-between rounded-lg p-4 border border-transparent hover:border-[#8013ec] ${isDarkMode ? 'bg-[#1a1122]' : 'bg-gray-200'}`}><div><p className="font-medium">{title}</p><p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Issued on {date}</p></div><button className="text-[#8013ec] hover:underline">Download</button></div>);

const SkillCard = ({ name, level, icon, isDarkMode }) => (<div className={`p-4 rounded-lg border flex flex-col items-center justify-center text-center ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-gray-100 border-gray-200'}`}><div className="text-4xl mb-2">{icon}</div><p className="font-semibold">{name}</p><div className={`w-full rounded-full h-2.5 mt-2 ${isDarkMode ? 'bg-[#362348]' : 'bg-gray-200'}`}><div className="bg-gradient-to-r from-[#4F46E5] to-[#8013ec] h-2.5 rounded-full" style={{ width: `${level}%` }}></div></div><p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{level}% Complete</p></div>);

const NotificationsPanel = ({ notifications, isDarkMode }) => (<div className={`absolute right-0 mt-2 w-80 rounded-lg shadow-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-white border-gray-200'}`}><div className={`p-4 border-b ${isDarkMode ? 'border-[#4d3267]' : 'border-gray-200'}`}><h3 className="font-semibold">Notifications</h3></div><div className="space-y-2 p-2 max-h-80 overflow-y-auto">{notifications.map(n => (<div key={n.id} className={`p-2 rounded-md ${isDarkMode ? 'hover:bg-[#362348]' : 'hover:bg-gray-100'}`}><p className="text-sm font-medium">{n.message}</p><p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{n.time}</p></div>))}</div></div>);

const SubmissionModal = ({ onClose, onSubmit, isDarkMode }) => { const [formData, setFormData] = useState({ title: '', category: '', type: '', date: '', file: null }); const handleChange = (e) => { const { name, value, files } = e.target; setFormData(prev => ({ ...prev, [name]: files ? files[0] : value })); }; const handleSubmit = (e) => { e.preventDefault(); if (!formData.title || !formData.category || !formData.date || !formData.type) { alert("Please fill all required fields."); return; } onSubmit(formData); }; return (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"><div className={`relative w-full max-w-2xl p-8 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-gray-100 border-gray-200'}`}><button onClick={onClose} className={`absolute top-4 right-4 ${isDarkMode ? 'text-white/70 hover:text-white' : 'text-gray-600 hover:text-black'}`}>&times;</button><h2 className="text-2xl font-bold mb-1">Submit New Activity</h2><p className={`text-sm mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Fill in the details and upload supporting documents.</p><form onSubmit={handleSubmit} className="flex flex-col gap-5"><input name="title" onChange={handleChange} value={formData.title} className={`px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#8013ec] ${isDarkMode ? 'bg-[#1a1122] border-[#4d3267]' : 'bg-white border-gray-300'}`} placeholder="Activity Title" /><select name="category" onChange={handleChange} value={formData.category} className={`px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#8013ec] ${isDarkMode ? 'bg-[#1a1122] border-[#4d3267]' : 'bg-white border-gray-300'}`}><option value="">Select Category...</option><option>Technical</option><option>Cultural</option><option>Sports</option><option>Social Service</option></select><select name="type" onChange={handleChange} value={formData.type} className={`px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#8013ec] ${isDarkMode ? 'bg-[#1a1122] border-[#4d3267]' : 'bg-white border-gray-300'}`}><option value="">Select Activity Type...</option>{Object.keys(creditPointMap).map(type => <option key={type} value={type}>{type}</option>)}</select><input name="date" type="date" onChange={handleChange} value={formData.date} className={`px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#8013ec] ${isDarkMode ? 'bg-[#1a1122] border-[#4d3267]' : 'bg-white border-gray-300'}`} /><div><label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Upload Certificate/Proof</label><input name="file" type="file" onChange={handleChange} className={`w-full text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#8013ec] file:text-white hover:file:bg-[#6c10c4]`} /></div><textarea name="description" onChange={handleChange} className={`px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#8013ec] ${isDarkMode ? 'bg-[#1a1122] border-[#4d3267]' : 'bg-white border-gray-300'}`} rows="3" placeholder="Brief Description..." /><div className="mt-2"><h4 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Verification Process</h4><div className="flex items-center text-xs text-center text-gray-500 dark:text-gray-400"><div className="flex-1"><div className="w-full h-1 bg-green-500"></div><p className="mt-1 text-green-500 dark:text-green-400">Uploaded</p></div><div className="flex-1"><div className={`w-full h-1 ${isDarkMode ? 'bg-[#4d3267]' : 'bg-gray-300'}`}></div><p className="mt-1">AI Scan</p></div><div className="flex-1"><div className={`w-full h-1 ${isDarkMode ? 'bg-[#4d3267]' : 'bg-gray-300'}`}></div><p className="mt-1">Faculty Review</p></div></div></div><button type="submit" className="bg-purple-600 text-white px-5 py-3 rounded-lg font-bold hover:scale-105 transition mt-2">Submit for Verification</button></form></div></div>);
}

const ActivityDetailsModal = ({ activity, onClose, isDarkMode }) => {
    const color = statusColorMap[activity.status] || {};
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <div className={`relative w-full max-w-2xl p-8 rounded-lg border ${isDarkMode ? 'bg-[#261933] border-[#4d3267]' : 'bg-gray-100 border-gray-200'}`}>
                <button onClick={onClose} className={`absolute top-4 right-4 ${isDarkMode ? 'text-white/70 hover:text-white' : 'text-gray-600 hover:text-black'}`}>&times;</button>
                <h2 className="text-3xl font-bold mb-2">{activity.title}</h2>
                <div className="flex items-center gap-4">
                    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${color.bg} ${color.text}`}>{activity.status}</span>
                    {activity.status === 'Approved' && <span className="font-bold text-lg text-[#8013ec]">{activity.points} Points</span>}
                </div>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <p><strong className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Type:</strong> {activity.type}</p>
                    <p><strong className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Date:</strong> {activity.date}</p>
                    <p><strong className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Verified By:</strong> {activity.verifiedBy}</p>
                </div>
                
                {activity.remarks && activity.remarks.length > 0 && (
                    <div className={`mt-6 border-t pt-6 ${isDarkMode ? 'border-[#4d3267]' : 'border-gray-200'}`}>
                        <h3 className="text-xl font-bold mb-4">Faculty Remarks</h3>
                        <ul className="list-disc list-inside space-y-2 text-sm">
                            {activity.remarks.map((remark, index) => (
                                <li key={index} className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{remark}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {activity.status === 'Approved' && activity.transactionHash && (
                    <div className={`mt-6 border-t pt-6 ${isDarkMode ? 'border-[#4d3267]' : 'border-gray-200'}`}>
                        <h3 className="text-xl font-bold mb-4">Blockchain Verification</h3>
                        <div className="space-y-3 font-mono text-xs break-all">
                            <p><strong className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Transaction Hash:</strong> {activity.transactionHash}</p>
                            <p><strong className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>IPFS CID:</strong> {activity.ipfsCid}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const PresentationQRModal = ({ onClose }) => {
    const portfolioUrl = "https://adityaportfolio93.vercel.app/";
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm cursor-pointer" onClick={onClose}>
            <div className="bg-white p-6 md:p-10 rounded-xl shadow-2xl text-center text-black" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-2xl font-bold mb-2">Scan to View Aditya's Portfolio</h2>
                <p className="text-gray-600 mb-6">{portfolioUrl}</p>
                <img src={portfolioQrImage} alt="Presentation QR Code" className="h-64 w-64 md:h-80 md:w-80 rounded-lg mx-auto" />
                <button onClick={onClose} className="mt-6 text-sm text-gray-500">Click anywhere to close</button>
            </div>
        </div>
    );
};

const BadgeCard = ({ icon, name, description, isDarkMode }) => ( <div className={`p-4 rounded-lg border flex flex-col items-center text-center transition hover:scale-105 hover:border-[#8013ec] ${isDarkMode ? 'bg-[#1a1122] border-[#4d3267]' : 'bg-gray-50 border-gray-200'}`}> <div className="text-5xl mb-2">{icon}</div> <p className="font-bold">{name}</p> <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{description}</p> </div>);

const LeaderboardTable = ({ leaderboard, userRank, isDarkMode }) => ( <div className="space-y-2"> {leaderboard.slice(0, 5).map(user => ( <div key={user.rank} className={`flex items-center justify-between p-3 rounded-lg ${user.isCurrentUser ? 'bg-[#8013ec]/20 border border-[#8013ec]' : (isDarkMode ? 'bg-[#1a1122]' : 'bg-gray-200')}`}> <div className="flex items-center gap-3"> <span className="font-bold text-lg w-6">{user.rank}</span> <span className="font-semibold">{user.name}</span> </div> <span className={`font-bold text-lg ${user.isCurrentUser ? 'text-[#8013ec]' : ''}`}>{user.points} pts</span> </div> ))} <p className={`text-center text-sm pt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Your current rank is <strong className="text-[#8013ec]">{userRank}</strong>. Keep it up!</p> </div>);

export default StudentDashboardPage;