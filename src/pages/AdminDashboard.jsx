import React, { useState } from 'react';
import { 
  ShieldCheck, UserCog, Activity, Database, 
  Lock, AlertTriangle, BarChart3, Server, Globe,
  Users, FileStack, TrendingUp, Settings2, History,
  Plus, MoreVertical, Trash2, Edit2, Shield, Zap,
  Cpu, Key, Cloud, Search, Filter, Download
} from 'lucide-react';

const AdminDashboard = () => {
  const [activePanel, setActivePanel] = useState('overview');

  const globalMetrics = [
    { title: 'Total Users', value: '4,821', icon: <Users size={20} />, color: 'var(--primary)', trend: '+5.2%' },
    { title: 'System Cases', value: '12,402', icon: <FileStack size={20} />, color: 'var(--secondary)', trend: '+18.4%' },
    { title: 'AI Accuracy', value: '96.8%', icon: <Zap size={20} />, color: 'var(--tertiary)', trend: '+0.4%' },
    { title: 'Avg. Decision', value: '1.4d', icon: <Activity size={20} />, color: 'var(--warning)', trend: '-12%' },
  ];

  const recentUsers = [
    { id: '1', name: 'Dr. Robert Smith', email: 'r.smith@hospital.org', role: 'Doctor', status: 'Active', lastLogin: '12m ago' },
    { id: '2', name: 'Sarah Jenkins', email: 's.jenkins@gmail.com', role: 'Patient', status: 'Active', lastLogin: '2h ago' },
    { id: '3', name: 'Mark Wilson', email: 'm.wilson@medadmin.com', role: 'Staff', status: 'Pending', lastLogin: 'Never' },
  ];

  const systemStatus = [
    { name: 'Core API', status: 'Operational', latency: '42ms', load: '14%', icon: <Cloud size={16} />, color: 'var(--tertiary)' },
    { name: 'AI Inference', status: 'High Load', latency: '850ms', load: '82%', icon: <Cpu size={16} />, color: 'var(--warning)' },
    { name: 'Primary DB', status: 'Operational', latency: '12ms', load: '28%', icon: <Database size={16} />, color: 'var(--tertiary)' },
  ];

  return (
    <div className="fade-in" style={{ padding: '0 0 2rem' }}>
      
      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>System Administration</h1>
          <p className="text-muted" style={{ marginTop: '0.25rem' }}>Global monitoring, user governance, and AI configuration panel.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary">
             <Download size={18} /> System Audit
          </button>
          <button className="btn btn-primary" style={{ boxShadow: 'var(--shadow-md)' }}>
            <Settings2 size={18} /> Configuration
          </button>
        </div>
      </div>

      {/* ── Global Metrics ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {globalMetrics.map((m, i) => (
          <div key={i} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div style={{ color: m.color, backgroundColor: `${m.color}15`, padding: '0.75rem', borderRadius: '0.75rem', display: 'flex' }}>
                  {m.icon}
               </div>
               <div style={{ fontSize: '0.75rem', fontWeight: '700', color: m.trend.startsWith('+') ? 'var(--tertiary)' : 'var(--error)' }}>
                  {m.trend}
               </div>
            </div>
            <div>
               <div className="text-muted" style={{ fontSize: '0.8125rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.title}</div>
               <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)', marginTop: '0.125rem' }}>{m.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Main Workspace Navigation */}
          <div className="card" style={{ padding: '1.5rem' }}>
             <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>Management Modules</h2>
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.25rem' }}>
                {[
                   { label: 'User Management', icon: <Users size={20} />, desc: 'Roles & Permissions' },
                   { label: 'AI Configuration', icon: <Zap size={20} />, desc: 'Thresholds & Models' },
                   { label: 'Insurance Templates', icon: <FileStack size={20} />, desc: 'Forms & Mapping' },
                   { label: 'Security & Auth', icon: <Lock size={20} />, desc: 'RBAC & API Keys' },
                   { label: 'Integration Hub', icon: <Globe size={20} />, desc: 'EHR & Payers' },
                   { label: 'Audit Logs', icon: <History size={20} />, desc: 'Compliance & Activity' },
                ].map((mod, idx) => (
                   <div key={idx} style={{ padding: '1.25rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', cursor: 'pointer', transition: 'all 0.2s' }} 
                     onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                     onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
                   >
                      <div style={{ color: 'var(--primary)', marginBottom: '0.75rem' }}>{mod.icon}</div>
                      <div style={{ fontWeight: '700', fontSize: '0.9375rem', marginBottom: '0.25rem' }}>{mod.label}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{mod.desc}</div>
                   </div>
                ))}
             </div>
          </div>

          {/* User Management Preview */}
          <div className="card" style={{ padding: '0' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Active System Users</h2>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                 <div style={{ position: 'relative' }}>
                   <Search size={16} style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--text-light)' }} />
                   <input type="text" className="form-control" placeholder="Search users..." style={{ paddingLeft: '2.5rem', width: '200px', height: '36px', fontSize: '0.8125rem' }} />
                 </div>
                 <button className="btn btn-primary" style={{ height: '36px', padding: '0 1rem' }}><Plus size={16} /> Add User</button>
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>User Identity</th>
                    <th>Access Role</th>
                    <th>Status</th>
                    <th>Last Activity</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map(u => (
                    <tr key={u.id}>
                      <td>
                        <div style={{ fontWeight: '700', fontSize: '0.9375rem' }}>{u.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{u.email}</div>
                      </td>
                      <td>
                         <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary)', backgroundColor: 'var(--primary-container)', padding: '2px 8px', borderRadius: '4px' }}>{u.role.toUpperCase()}</span>
                      </td>
                      <td>
                         <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: u.status === 'Active' ? 'var(--tertiary)' : 'var(--warning)' }} />
                            <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{u.status}</span>
                         </div>
                      </td>
                      <td>
                         <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{u.lastLogin}</div>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                           <button className="icon-btn" title="Edit Permissions"><UserCog size={18} color="var(--text-light)" /></button>
                           <button className="icon-btn" title="Delete User"><Trash2 size={18} color="var(--error)" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ padding: '1rem', textAlign: 'center', borderTop: '1px solid var(--border-color)' }}>
               <button className="text-btn" style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.875rem' }}>Manage All 4,821 Users</button>
            </div>
          </div>
        </div>

        {/* ── Infrastructure Sidebar ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* System Health */}
          <div className="card" style={{ padding: '1.5rem' }}>
             <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Server size={18} color="var(--primary)" /> Infrastructure Health
             </h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {systemStatus.map((sys, idx) => (
                   <div key={idx} style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                         <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ color: sys.color }}>{sys.icon}</div>
                            <span style={{ fontWeight: '700', fontSize: '0.875rem' }}>{sys.name}</span>
                         </div>
                         <span style={{ fontSize: '0.6875rem', fontWeight: '800', color: sys.color }}>{sys.status.toUpperCase()}</span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                         <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Latency: <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>{sys.latency}</span></div>
                         <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Load: <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>{sys.load}</span></div>
                      </div>
                   </div>
                ))}
             </div>
             <button className="btn btn-secondary" style={{ width: '100%', marginTop: '1.5rem', fontSize: '0.8125rem' }}>Advanced Monitoring</button>
          </div>

          {/* Security Alerts */}
          <div className="card" style={{ padding: '1.5rem', backgroundColor: 'var(--error-bg)', border: '1px solid var(--error)' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <AlertTriangle size={24} color="var(--error)" />
                <h3 style={{ fontSize: '1.125rem', color: 'var(--error)', fontWeight: '800' }}>Critical Alerts</h3>
             </div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--error)' }}>
                   <div style={{ fontSize: '0.875rem', fontWeight: '800', color: 'var(--error)' }}>HIPAA Audit Fail</div>
                   <p style={{ fontSize: '0.75rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>Data retention policy mismatch on Node-04. Immediate action required.</p>
                </div>
                <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--warning)' }}>
                   <div style={{ fontSize: '0.875rem', fontWeight: '800', color: 'var(--warning)' }}>High Failure Rate</div>
                   <p style={{ fontSize: '0.75rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>BlueCross API returning 503 for batch requests.</p>
                </div>
             </div>
          </div>

          {/* AI Confidence Thresholds */}
          <div className="card" style={{ padding: '1.5rem' }}>
             <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.25rem' }}>AI Governance</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Auto-fill Threshold</span>
                      <span style={{ fontWeight: '700' }}>95%</span>
                   </div>
                   <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--surface-container)', borderRadius: '4px' }}>
                      <div style={{ width: '95%', height: '100%', backgroundColor: 'var(--primary)', borderRadius: '4px' }} />
                   </div>
                </div>
                <div style={{ padding: '1rem', backgroundColor: 'var(--primary-container)', borderRadius: 'var(--radius-md)', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                   <Info size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
                   <p style={{ fontSize: '0.75rem', color: 'var(--on-primary-container)', lineHeight: '1.4' }}>
                      AI is currently operating on <strong>v4.2-clinical</strong> model. Next evaluation scheduled for May 15.
                   </p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
