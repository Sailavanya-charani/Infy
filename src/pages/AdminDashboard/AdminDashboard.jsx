import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import "../TrainerDashboard/TrainerDashboard.css"; // Reuse premium styles

// Sub-pages
import Dashboard from "./pages/Dashboard";
import StudentVerification from "./pages/StudentVerification";
import CourseConfig from "./pages/CourseConfig";
import TrainerApproval from "./pages/TrainerApproval";
import BatchSetup from "./pages/BatchSetup";
import EnrollmentMapping from "./pages/EnrollmentMapping";
import Analytics from "./pages/Analytics";
import LearningActivation from "./pages/LearningActivation";
import Reports from "./pages/Reports";
import Logout from "./pages/Logout";

const AdminDashboard = () => {
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : { username: "Admin" };
  return (
    <div className="trainer-dashboard-layout" style={{ display: "flex", minHeight: "100vh", background: "#f0f6ff" }}>
      
      {/* Sidebar */}
      <div className="sidebar-container" style={{ width: "260px", flexShrink: 0 }}>
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="main-content-wrapper" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Topbar />

        <main className="dashboard-content" style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
          <Routes>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="student-verification" element={<StudentVerification />} />
            <Route path="course-config" element={<CourseConfig />} />
            <Route path="trainer-approval" element={<TrainerApproval />} />
            <Route path="batch-setup" element={<BatchSetup />} />
            <Route path="enrollment" element={<EnrollmentMapping />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="activation" element={<LearningActivation />} />
            <Route path="reports" element={<Reports />} />
            <Route path="logout" element={<Logout />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
