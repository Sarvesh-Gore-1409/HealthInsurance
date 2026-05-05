import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, FileUp, FileText, History, 
  Settings, Activity, LogOut, Shield, User 
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : { name: 'Demo User', role: 'doctor' };
  const role = user?.role || 'doctor';

  const navItems = [
    { path: '/dashboard', name: 'Dashboard', icon: <LayoutDashboard size={20} />, roles: ['patient', 'doctor', 'staff', 'admin'] },
    { path: '/dashboard/upload', name: 'Upload Case', icon: <FileUp size={20} />, roles: ['doctor', 'staff'] },
    { path: '/dashboard/forms', name: 'Review Forms', icon: <FileText size={20} />, roles: ['doctor', 'staff'] },
    { path: '/dashboard/history', name: 'Submission History', icon: <History size={20} />, roles: ['patient', 'doctor', 'staff', 'admin'] },
    { path: '/dashboard/settings', name: 'Settings', icon: <Settings size={20} />, roles: ['patient', 'doctor', 'staff', 'admin'] },
  ];

  const filteredItems = navItems.filter(item => item.roles.includes(role));

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div style={{ backgroundColor: 'var(--primary-container)', padding: '0.5rem', borderRadius: '0.75rem', display: 'flex' }}>
           <Activity size={24} className="brand-icon" color="var(--primary)" />
        </div>
        <span className="brand-text">MedAuth AI</span>
      </div>
      
      <nav className="sidebar-nav">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-snippet">
           <div className="user-avatar">
              {user.name.charAt(0)}
           </div>
           <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{role}</span>
           </div>
        </div>
        <button 
          onClick={handleLogout}
          className="nav-item" 
          style={{ width: '100%', marginTop: '0.5rem', border: 'none', background: 'none', cursor: 'pointer' }}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
