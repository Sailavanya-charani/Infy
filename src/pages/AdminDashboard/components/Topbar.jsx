import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useAdmin } from '../../../context/AdminContext';

const Topbar = () => {
  const { notifications, markNotificationRead } = useAdmin();
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");
  const userName = loggedUser.username || "Admin";
  const [liveDate, setLiveDate] = useState(() => {
    const d = new Date();
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  });
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);
  const location = useLocation();

  const activePage = location.pathname.split('/').pop() || 'dashboard';

  const pageTitles = {
    dashboard: ['Admin Dashboard', `Welcome back, ${userName}! System overview.`],
    'student-verification': ['Student Verification', 'Manage registration approvals'],
    'course-config': ['Course Configuration', 'Setup syllabus and learning modes'],
    'trainer-approval': ['Trainer Approvals', 'Onboard and assign new trainers'],
    'batch-setup': ['Batch Setup', 'Configure and schedule training batches'],
    enrollment: ['Enrollment Mapping', 'Map students to courses and batches'],
    reports: ['Reports & Analytics', 'System performance and data export'],
  };

  const [title, sub] = pageTitles[activePage] || ['Admin Portal', `Welcome, ${userName}.`];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
        <div className="topbar-sub">{sub}</div>
      </div>
      <div className="topbar-actions">
        <div className="date-chip">{liveDate}</div>
        <div className="notification-wrapper" ref={notificationRef} style={{ position: 'relative' }}>
          <div 
            className="icon-btn" 
            title="Alerts" 
            onClick={() => setShowNotifications(!showNotifications)}
            style={{ position: 'relative' }}
          >
            🔔
            {unreadCount > 0 && <span className="notif-dot"></span>}
          </div>
          
          {showNotifications && (
            <div className="notifications-dropdown">
              <div className="notif-header">
                <h4>Notifications</h4>
                {unreadCount > 0 && <span className="badge active-b" style={{ height: '20px', fontSize: '11px' }}>{unreadCount} New</span>}
              </div>
              <div className="notif-list">
                {notifications.length === 0 ? (
                  <div style={{ padding: '20px', textAlign: 'center', color: '#666', fontSize: '13px' }}>
                    No new notifications
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div 
                      key={notif.id} 
                      className={`notif-item ${!notif.read ? 'unread' : ''}`}
                      onClick={() => {
                        markNotificationRead(notif.id);
                        // Optionally close dropdown or keep open
                      }}
                    >
                      <div className="notif-icon" style={{ 
                        background: notif.type === 'error' ? 'var(--red-50)' : 
                                    notif.type === 'success' ? 'var(--green-50)' : 'var(--blue-50)' 
                      }}>
                        {notif.type === 'info' ? 'ℹ️' : notif.type === 'success' ? '✅' : '⚠️'}
                      </div>
                      <div className="notif-content">
                        <div className="notif-msg">{notif.message}</div>
                        <div className="notif-time">{notif.time}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="notif-footer">
                <button onClick={() => setShowNotifications(false)}>View All Alerts</button>
              </div>
            </div>
          )}
        </div>
        <div className="icon-btn" title="Settings">⚙️</div>
      </div>
    </div>
  );
};

export default Topbar;
