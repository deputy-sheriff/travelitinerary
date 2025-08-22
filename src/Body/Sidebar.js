import React from "react";
import { NavLink } from "react-router-dom";
import { PiCaretUpDownLight, PiRoadHorizon, PiBuildingsLight, PiAirplaneTilt, PiStudent, PiNewspaperClipping, PiSuitcaseRolling, PiFirstAidKit, PiPackage } from "react-icons/pi";
import './../output.css';
import './SidebarCustom.css'; // <-- Add this import

const navItems = [
  { to: "/activities-search", icon: <PiRoadHorizon size={18} />, label: "Activities" },
  { to: "/hotel-search", icon: <PiBuildingsLight size={18} />, label: "Hotels" },
  { to: "/flight-search", icon: <PiAirplaneTilt size={18} />, label: "Flights" },
  { to: "/students", icon: <PiStudent size={18} />, label: "Students" },
  { to: "/visa", icon: <PiNewspaperClipping size={18} />, label: "Visa" },
  { to: "/immigration", icon: <PiSuitcaseRolling size={18} />, label: "Immigration" },
  { to: "/medical", icon: <PiFirstAidKit size={18} />, label: "Medical" },
  { to: "/packages", icon: <PiPackage size={18} />, label: "Vacational Packages" },
];

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-white shadow-lg py-8 flex flex-col justify-between">
      <div>
        <nav className="flex flex-col gap-6 pl-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 text-gray-500 hover:text-blue-600 cursor-pointer font-medium py-2 px-2 rounded-lg transition-colors duration-200 ${isActive ? "text-blue-600 bg-gray-100" : ""}`
              }
            >
              {item.icon} <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Custom Go Card */}
      <div className="sidebar-go-card">
        <div className="sidebar-go-avatar-bg" />
        <div className="sidebar-go-content">
          <div className="sidebar-go-account-row">
            <div className="sidebar-go-avatar" />
            <div className="sidebar-go-account-label">Personal Account</div>
            <div className="sidebar-go-btn">Go</div>
          </div>
          <div className="sidebar-go-arrow">
            <PiCaretUpDownLight size={24} className="text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
