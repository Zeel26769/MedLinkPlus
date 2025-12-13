import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { useNavigate, Link, useLocation } from "react-router-dom";
import DashboardAppointments from "./DashboardAppointments";
import MedicalRecords from "./MedicalRecords";
import BodyScanner3D from "./BodyScanner3D";
import SmartReport from "./SmartReport";
import { FaUser, FaCalendar, FaFileMedical, FaHeartbeat, FaEnvelope, FaCog, FaChartLine } from "react-icons/fa";
import { motion } from "framer-motion";
import { Activity, Heart, Thermometer, Wind } from "lucide-react";

const UserDashboard = () => {
  const { userData, token } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [scanResults, setScanResults] = useState(null);
  const [heartRate, setHeartRate] = useState(72);
  const [pulse, setPulse] = useState(false);

  // Simulated Vitals Update
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate(prev => Math.min(100, Math.max(60, prev + Math.floor(Math.random() * 5) - 2)));
      setPulse(true);
      setTimeout(() => setPulse(false), 200);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  if (!token || !userData) {
    navigate("/login");
    return null;
  }

  const menuItems = [
    { icon: FaUser, label: "Profile", path: "/myprofile" },
    { icon: FaCalendar, label: "Appointments", path: "/userappoint" },
    { icon: FaEnvelope, label: "Messages", path: "/messages" },
    { icon: FaFileMedical, label: "Records", path: "/medical-records" },
    { icon: FaHeartbeat, label: "Analytics", path: "/health-analytics" },
    { icon: FaCog, label: "Settings", path: "/settings" },
  ];

  return (
    <div className="flex min-h-screen bg-[#f0f4f8] pt-24 pb-10 px-4 gap-6 container mx-auto">
      {/* Glass Sidebar */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-20 lg:w-72 hidden md:flex flex-col glass-panel rounded-2xl h-[calc(100vh-8rem)] sticky top-24 overflow-hidden"
      >
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="p-2 bg-[#e6f4ea] rounded-full text-[#1c7856]">
            <FaChartLine size={20} />
          </div>
          <span className="font-bold text-gray-700 hidden lg:block">Overview</span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-300 group ${isActive ? 'bg-[#1c7856] text-white shadow-lg' : 'hover:bg-gray-50 text-gray-600'
                  }`}
              >
                <item.icon className={`transition-transform duration-300 ${!isActive && 'group-hover:text-[#1c7856] group-hover:scale-110'}`} size={20} />
                <span className="font-medium hidden lg:block">{item.label}</span>
                {isActive && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 bg-white rounded-full hidden lg:block" />}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="glass-card p-4 rounded-xl flex items-center gap-3">
            <img src={userData.image} alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
            <div className="hidden lg:block overflow-hidden">
              <p className="text-sm font-bold text-gray-800 truncate">{userData.name}</p>
              <p className="text-xs text-green-600 font-medium">Patient Account</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 space-y-6">
        {/* Header Section */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center glass-panel p-6 rounded-2xl gap-4"
        >
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              Welcome back, {userData.name} <span className="text-2xl">👋</span>
            </h1>
            <p className="text-gray-500 text-sm mt-1">Here is your health overview for today.</p>
          </div>
          <div className="flex gap-3">
            <motion.button whileHover={{ scale: 1.05 }} className="bg-[#1c7856] text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-green-900/10">
              Book Appointment
            </motion.button>
          </div>
        </motion.div>

        {/* Live Vitals Config */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Heart Rate Card */}
          <motion.div whileHover={{ y: -5 }} className="glass-card p-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Heart size={60} className="text-red-500" />
            </div>
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-full ${pulse ? 'bg-red-100 ring-4 ring-red-50' : 'bg-gray-100'} transition-all duration-200`}>
                <Activity size={18} className="text-red-500" />
              </div>
              <span className="text-sm font-medium text-gray-500">Heart Rate</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-gray-800">{heartRate}</span>
              <span className="text-xs text-gray-400 mb-1">bpm</span>
            </div>
            <div className="mt-2 h-1 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-red-400"
                initial={{ width: '50%' }}
                animate={{ width: `${(heartRate / 120) * 100}%` }}
                transition={{ type: 'spring' }}
              />
            </div>
          </motion.div>

          {/* Blood Pressure Card */}
          <motion.div whileHover={{ y: -5 }} className="glass-card p-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Activity size={60} className="text-blue-500" />
            </div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-full bg-blue-50 text-blue-500">
                <Activity size={18} />
              </div>
              <span className="text-sm font-medium text-gray-500">Blood Pressure</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-gray-800">120/80</span>
              <span className="text-xs text-gray-400 mb-1">mmHg</span>
            </div>
            <div className="mt-2 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-md inline-block">
              Normal
            </div>
          </motion.div>

          {/* Temperature Card */}
          <motion.div whileHover={{ y: -5 }} className="glass-card p-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Thermometer size={60} className="text-orange-500" />
            </div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-full bg-orange-50 text-orange-500">
                <Thermometer size={18} />
              </div>
              <span className="text-sm font-medium text-gray-500">Temperature</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-gray-800">98.6</span>
              <span className="text-xs text-gray-400 mb-1">°F</span>
            </div>
            <div className="mt-2 text-xs text-gray-400">
              Last checked: 2h ago
            </div>
          </motion.div>

          {/* Respiration Card */}
          <motion.div whileHover={{ y: -5 }} className="glass-card p-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Wind size={60} className="text-teal-500" />
            </div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-full bg-teal-50 text-teal-500">
                <Wind size={18} />
              </div>
              <span className="text-sm font-medium text-gray-500">Oxygen (SpO2)</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-gray-800">98</span>
              <span className="text-xs text-gray-400 mb-1">%</span>
            </div>
            <div className="mt-2 h-1 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-400 w-[98%]"></div>
            </div>
          </motion.div>
        </div>


        {/* NEW SECTIONS: Smart Reports & Body Scanner */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-800 border-l-4 border-[#1c7856] pl-3">Interactive Health Check</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <BodyScanner3D onScanComplete={(symptoms) => setScanResults(symptoms)} />
            </div>
            <div className="lg:col-span-2">
              <SmartReport scanResults={scanResults} />
            </div>
          </div>
        </div>

        {/* Legacy Components wrapped in glass-panel if needed, or left as is */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-700 ml-1">Appointments</h3>
            <DashboardAppointments />
          </div>
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-700 ml-1">Medical Records</h3>
            <MedicalRecords />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
