import React, { useState, useRef, useEffect } from 'react';
import { Bell, User, LogOut, Settings, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);
  
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    // Navigate to landing/login page
    navigate('/');
  };

  const navigateToSettings = () => {
    setShowProfileMenu(false);
    navigate('/dashboard/settings');
  };

  return (
    <header className="header">
      <div className="header-left">
        <h2 className="header-title">AI Pre-Auth System</h2>
      </div>
      
      <div className="header-right">
        {/* Notifications */}
        <div className="dropdown-container" ref={notifRef}>
          <button 
            className={`icon-btn ${showNotifications ? 'active' : ''}`} 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
          >
            <Bell size={20} />
            <span className="notification-badge"></span>
          </button>
          
          {showNotifications && (
            <div className="dropdown-menu notifications-menu fade-in">
              <div className="dropdown-header">
                <h3>Notifications</h3>
                <span className="badge-count">3 New</span>
              </div>
              <div className="dropdown-content">
                <div className="notif-item unread">
                  <div className="notif-icon success"><CheckCircle2 size={16}/></div>
                  <div className="notif-text">
                    <p><strong>Case AUTH-2026-8943</strong> approved by BlueCross.</p>
                    <span>10 mins ago</span>
                  </div>
                </div>
                <div className="notif-item unread">
                  <div className="notif-icon warning"><AlertTriangle size={16}/></div>
                  <div className="notif-text">
                    <p><strong>Case AUTH-2026-8941</strong> requires manual review.</p>
                    <span>1 hour ago</span>
                  </div>
                </div>
                <div className="notif-item">
                  <div className="notif-icon info"><FileText size={16}/></div>
                  <div className="notif-text">
                    <p>System update completed successfully.</p>
                    <span>Yesterday</span>
                  </div>
                </div>
              </div>
              <div className="dropdown-footer">
                <button className="text-btn">Mark all as read</button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="dropdown-container user-profile-wrapper" ref={profileRef}>
          <div 
            className="user-profile interactive"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
          >
            <div className="avatar">
              <User size={20} />
            </div>
            <div className="user-info">
              <span className="user-name">{user ? user.name : 'Dr. Robert Smith'}</span>
              <span className="user-role" style={{ textTransform: 'capitalize' }}>{user ? user.role : 'Doctor'}</span>
            </div>
          </div>

          {showProfileMenu && (
            <div className="dropdown-menu profile-menu fade-in">
              <div className="profile-header">
                <div className="avatar large">
                  <User size={24} />
                </div>
                <div>
                  <h4>{user ? user.name : 'Dr. Robert Smith'}</h4>
                  <p>{user ? user.email : 'robert.smith@hospital.org'}</p>
                </div>
              </div>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item" onClick={navigateToSettings}>
                <Settings size={16} />
                <span>Account Settings</span>
              </button>
              <button className="dropdown-item" onClick={navigateToSettings}>
                <User size={16} />
                <span>Manage Profile</span>
              </button>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item text-error" onClick={handleLogout}>
                <LogOut size={16} />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>

        {/* Quick Logout Button (Optional, keeping it as requested) */}
        <button className="icon-btn logout-btn" title="Logout" onClick={handleLogout}>
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
