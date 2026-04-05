import React from 'react';
import { NavLink } from 'react-router-dom';

// ✅ SVG Icons
const DashboardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7"/>
    <rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/>
    <rect x="3" y="14" width="7" height="7"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2">
    <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6z"/>
  </svg>
);

const SettingsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a7.97 7.97 0 0 0 .1-2l2.1-1.6-2-3.4-2.5 1a8 8 0 0 0-1.7-1L13 2h-2l-.4 3a8 8 0 0 0-1.7 1l-2.5-1-2 3.4L6.5 13a7.97 7.97 0 0 0 .1 2l-2.1 1.6 2 3.4 2.5-1a8 8 0 0 0 1.7 1L11 22h2l.4-3a8 8 0 0 0 1.7-1l2.5 1 2-3.4z"/>
  </svg>
);

const TrainerIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="7" r="4"/>
    <path d="M5.5 21a6.5 6.5 0 0 1 13 0"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
  </svg>
);

const LinkIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2">
    <path d="M10 13a5 5 0 0 1 7 0l1 1a5 5 0 0 1-7 7l-1-1"/>
    <path d="M14 11a5 5 0 0 0-7 0l-1 1a5 5 0 0 0 7 7l1-1"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const LogoutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
    <polyline points="16 17 21 12 16 7"/>
    <line x1="21" y1="12" x2="9" y2="12"/>
  </svg>
);

const Sidebar = () => {
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");
  const userName = loggedUser.username || "Admin";
  const userInitial = userName ? userName.charAt(0).toUpperCase() : 'A';

  return (
    <aside className="sidebar" id="sidebar">
      <div className="brand-section">
        <div className="logo-container">
          <img 
            src="https://image2url.com/r2/default/images/1773904682881-8c279e0e-742e-4d5d-9f55-df1bf46bce45.png" 
            alt="InfyCode Logo" 
            className="infycode-logo" 
          />
          <div className="brand-text">
            <span className="brand-name">INFYCODE</span>
            <span className="brand-tagline">Admin Portal</span>
          </div>
        </div>
      </div>

      <div className="trainer-card">
        <div className="trainer-avatar">{userInitial}</div>
        <div>
          <div className="trainer-name">{userName}</div>
          <div className="trainer-role">
            <span className="status-dot"></span>System Admin
          </div>
        </div>
      </div>

      <div className="nav-section">Core Operations</div>

      <NavLink to="/admin-dashboard/dashboard"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon"><DashboardIcon /></span> Overview
      </NavLink>

      <NavLink to="/admin-dashboard/student-verification"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon"><ShieldIcon /></span> Student Verification
        <span className="nav-badge amber">12</span>
      </NavLink>

      <div className="nav-section">Academics & Config</div>

      <NavLink to="/admin-dashboard/course-config"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon"><SettingsIcon /></span> Course Setup
      </NavLink>

      <NavLink to="/admin-dashboard/trainer-approval"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon"><TrainerIcon /></span> Trainer Approvals
        <span className="nav-badge green">3</span>
      </NavLink>

      <NavLink to="/admin-dashboard/batch-setup"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon"><CalendarIcon /></span> Batch Management
      </NavLink>

      <NavLink to="/admin-dashboard/enrollment"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon"><LinkIcon /></span> Enrolment Mapping
      </NavLink>

      <div className="nav-section">System</div>

      <NavLink to="/admin-dashboard/analytics"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon"><ChartIcon /></span> Analytics & Monitoring
      </NavLink>

      <NavLink to="/admin-dashboard/activation"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon"><ShieldIcon /></span> Learning Activation
      </NavLink>

      <div className="nav-section">System</div>

      <NavLink to="/admin-dashboard/reports"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon"><ChartIcon /></span> Reports & Logs
      </NavLink>



      <div className="sidebar-footer">
        <NavLink to="/admin-dashboard/logout" className="logout-btn">
          <LogoutIcon /> Logout
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;