import React, { useState } from 'react';
import { 
  User, Shield, Users, FileText, BrainCircuit, Bell, 
  Database, Link as LinkIcon, Settings as ConfigIcon, 
  Save, Upload, Eye, EyeOff, Plus
} from 'lucide-react';
import './Settings.css'; // Optional custom CSS if needed

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  // Dummy State for Toggles
  const [toggles, setToggles] = useState({
    twoFactor: true,
    autoFill: true,
    riskAnalysis: true,
    aiSuggestions: true,
    emailAlerts: true,
    inAppAlerts: true,
    dataMasking: true,
    darkMode: false
  });

  const handleToggle = (key) => setToggles({ ...toggles, [key]: !toggles[key] });

  const tabs = [
    { id: 'profile', label: 'User Profile', icon: <User size={18} /> },
    { id: 'security', label: 'Security', icon: <Shield size={18} /> },
    { id: 'access', label: 'Role & Access', icon: <Users size={18} /> },
    { id: 'insurance', label: 'Insurance Config', icon: <FileText size={18} /> },
    { id: 'ai', label: 'AI Settings', icon: <BrainCircuit size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'privacy', label: 'Data & Privacy', icon: <Database size={18} /> },
    { id: 'integrations', label: 'Integrations', icon: <LinkIcon size={18} /> },
    { id: 'system', label: 'System Preferences', icon: <ConfigIcon size={18} /> },
  ];

  return (
    <div className="fade-in" style={{ padding: '0 0 2rem', maxWidth: '1400px', margin: '0 auto', height: '100%' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Platform Settings</h1>
        <p className="text-muted">Manage your account, system preferences, and AI configurations.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem', alignItems: 'start' }}>
        
        {/* Settings Navigation Sidebar */}
        <div className="card" style={{ padding: '1rem' }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {tabs.map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem',
                  borderRadius: '0.5rem', border: 'none', backgroundColor: activeTab === tab.id ? '#eff6ff' : 'transparent',
                  color: activeTab === tab.id ? '#2563eb' : '#475569', fontWeight: activeTab === tab.id ? '600' : '500',
                  cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left', width: '100%'
                }}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content Area */}
        <div className="card" style={{ padding: '2rem', minHeight: '600px' }}>
          
          {/* USER PROFILE */}
          {activeTab === 'profile' && (
            <div className="fade-in">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>User Profile</h2>
              
              <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', alignItems: 'center' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img src="https://i.pravatar.cc/150?img=11" alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <button className="btn btn-secondary" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Upload size={16}/> Change Picture</button>
                  <p className="text-muted" style={{ fontSize: '0.875rem' }}>JPG, GIF or PNG. Max size 2MB.</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="form-group mb-0">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-control" defaultValue="Dr. Robert Smith" />
                </div>
                <div className="form-group mb-0">
                  <label className="form-label">Role</label>
                  <input type="text" className="form-control" defaultValue="Senior Attending Physician" disabled style={{ backgroundColor: '#f8fafc' }} />
                </div>
                <div className="form-group mb-0">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-control" defaultValue="robert.smith@hospital.org" />
                </div>
                <div className="form-group mb-0">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" className="form-control" defaultValue="+1 (555) 019-8472" />
                </div>
              </div>
              <button className="btn btn-primary"><Save size={18}/> Save Profile Changes</button>
            </div>
          )}

          {/* SECURITY */}
          {activeTab === 'security' && (
            <div className="fade-in">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>Security Settings</h2>
              
              <div style={{ marginBottom: '2.5rem' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Change Password</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '500px' }}>
                  <input type="password" className="form-control" placeholder="Current Password" />
                  <input type="password" className="form-control" placeholder="New Password" />
                  <input type="password" className="form-control" placeholder="Confirm New Password" />
                  <button className="btn btn-secondary" style={{ width: 'fit-content' }}>Update Password</button>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Two-Factor Authentication (2FA)</h3>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}>
                  <div>
                    <p style={{ fontWeight: '500', color: '#0f172a' }}>Authenticator App</p>
                    <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Use an app like Google Authenticator to generate verification codes.</p>
                  </div>
                  <button onClick={() => handleToggle('twoFactor')} style={{ width: '44px', height: '24px', borderRadius: '12px', border: 'none', backgroundColor: toggles.twoFactor ? '#10b981' : '#cbd5e1', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#fff', position: 'absolute', top: '2px', left: toggles.twoFactor ? '22px' : '2px', transition: '0.3s' }} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* AI SETTINGS */}
          {activeTab === 'ai' && (
            <div className="fade-in">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>AI Extraction Engine</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ fontWeight: '600', color: '#0f172a' }}>Automatic Form Mapping</h4>
                    <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Automatically map extracted clinical data to standard insurance form fields.</p>
                  </div>
                  <button onClick={() => handleToggle('autoFill')} style={{ width: '44px', height: '24px', borderRadius: '12px', border: 'none', backgroundColor: toggles.autoFill ? '#2563eb' : '#cbd5e1', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#fff', position: 'absolute', top: '2px', left: toggles.autoFill ? '22px' : '2px', transition: '0.3s' }} />
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ fontWeight: '600', color: '#0f172a' }}>Risk Analysis Engine</h4>
                    <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Predict rejection probabilities before submitting the pre-authorization.</p>
                  </div>
                  <button onClick={() => handleToggle('riskAnalysis')} style={{ width: '44px', height: '24px', borderRadius: '12px', border: 'none', backgroundColor: toggles.riskAnalysis ? '#2563eb' : '#cbd5e1', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#fff', position: 'absolute', top: '2px', left: toggles.riskAnalysis ? '22px' : '2px', transition: '0.3s' }} />
                  </button>
                </div>

                <div style={{ padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ fontWeight: '600', color: '#0f172a', marginBottom: '1rem' }}>Confidence Score Threshold</h4>
                  <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1rem' }}>
                    Data extracted with a confidence score below this threshold will automatically be flagged for manual review in yellow/red.
                  </p>
                  <input type="range" min="50" max="100" defaultValue="85" style={{ width: '100%', marginBottom: '0.5rem' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: '600', color: '#2563eb' }}>
                    <span>50%</span>
                    <span>85% (Current)</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
              <button className="btn btn-primary" style={{ marginTop: '2rem' }}><Save size={18}/> Save AI Configuration</button>
            </div>
          )}

          {/* ROLE & ACCESS (Admin) */}
          {activeTab === 'access' && (
            <div className="fade-in">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>Role & Access Management (Admin)</h2>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <p className="text-muted">Manage system access levels and permissions for hospital staff.</p>
                <button className="btn btn-secondary btn-sm"><Plus size={16}/> Add New Role</button>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b', fontSize: '0.875rem' }}>
                    <th style={{ padding: '1rem 0' }}>Role Name</th>
                    <th style={{ padding: '1rem 0' }}>Upload Cases</th>
                    <th style={{ padding: '1rem 0' }}>Review AI Data</th>
                    <th style={{ padding: '1rem 0' }}>Submit Forms</th>
                    <th style={{ padding: '1rem 0' }}>System Config</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '1rem 0', fontWeight: '600' }}>System Admin</td>
                    <td><input type="checkbox" checked readOnly /></td>
                    <td><input type="checkbox" checked readOnly /></td>
                    <td><input type="checkbox" checked readOnly /></td>
                    <td><input type="checkbox" checked readOnly /></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '1rem 0', fontWeight: '600' }}>Senior Doctor</td>
                    <td><input type="checkbox" checked readOnly /></td>
                    <td><input type="checkbox" checked readOnly /></td>
                    <td><input type="checkbox" checked readOnly /></td>
                    <td><input type="checkbox" readOnly /></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '1rem 0', fontWeight: '600' }}>Billing Staff</td>
                    <td><input type="checkbox" checked readOnly /></td>
                    <td><input type="checkbox" readOnly /></td>
                    <td><input type="checkbox" checked readOnly /></td>
                    <td><input type="checkbox" readOnly /></td>
                  </tr>
                </tbody>
              </table>
              <button className="btn btn-primary" style={{ marginTop: '2rem' }}><Save size={18}/> Update Permissions</button>
            </div>
          )}

          {/* INSURANCE CONFIG */}
          {activeTab === 'insurance' && (
            <div className="fade-in">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>Insurance Configuration</h2>
              <p className="text-muted" style={{ marginBottom: '1.5rem' }}>Manage active insurance providers and their custom authorization form requirements.</p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                {['BlueCross BlueShield', 'Aetna', 'Medicare', 'Cigna', 'UnitedHealthcare'].map((provider, i) => (
                  <div key={i} style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: '500', color: '#0f172a' }}>{provider}</span>
                    <button className="text-btn" style={{ color: '#2563eb', fontSize: '0.875rem' }}>Edit Mapping</button>
                  </div>
                ))}
                <div style={{ padding: '1rem', border: '1px dashed #cbd5e1', borderRadius: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', backgroundColor: '#f8fafc' }}>
                  <span style={{ color: '#64748b', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Plus size={16}/> Add Provider</span>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="fade-in">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>Notification Preferences</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ fontWeight: '600', color: '#0f172a' }}>Email Alerts</h4>
                    <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Receive daily summaries of approvals and rejections via email.</p>
                  </div>
                  <button onClick={() => handleToggle('emailAlerts')} style={{ width: '44px', height: '24px', borderRadius: '12px', border: 'none', backgroundColor: toggles.emailAlerts ? '#2563eb' : '#cbd5e1', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#fff', position: 'absolute', top: '2px', left: toggles.emailAlerts ? '22px' : '2px', transition: '0.3s' }} />
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ fontWeight: '600', color: '#0f172a' }}>In-App Notifications</h4>
                    <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Get real-time UI popups when an AI extraction finishes processing.</p>
                  </div>
                  <button onClick={() => handleToggle('inAppAlerts')} style={{ width: '44px', height: '24px', borderRadius: '12px', border: 'none', backgroundColor: toggles.inAppAlerts ? '#2563eb' : '#cbd5e1', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#fff', position: 'absolute', top: '2px', left: toggles.inAppAlerts ? '22px' : '2px', transition: '0.3s' }} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PRIVACY */}
          {activeTab === 'privacy' && (
            <div className="fade-in">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>Data & Privacy (HIPAA)</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="form-group mb-0" style={{ maxWidth: '400px' }}>
                  <label className="form-label">Data Retention Policy</label>
                  <select className="form-control">
                    <option>Store for 30 days post-approval</option>
                    <option>Store for 90 days post-approval</option>
                    <option>Store for 1 year (Audit requirement)</option>
                    <option>Purge immediately upon submission</option>
                  </select>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '0.5rem', border: '1px solid #bbf7d0' }}>
                  <div>
                    <h4 style={{ fontWeight: '600', color: '#065f46' }}>PHI Masking Enabled</h4>
                    <p style={{ fontSize: '0.875rem', color: '#047857' }}>Sensitive patient identifiers (SSN, contact info) are masked in the UI for non-clinical staff.</p>
                  </div>
                  <button onClick={() => handleToggle('dataMasking')} style={{ width: '44px', height: '24px', borderRadius: '12px', border: 'none', backgroundColor: toggles.dataMasking ? '#10b981' : '#cbd5e1', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#fff', position: 'absolute', top: '2px', left: toggles.dataMasking ? '22px' : '2px', transition: '0.3s' }} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* INTEGRATIONS */}
          {activeTab === 'integrations' && (
            <div className="fade-in">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>System Integrations</h2>
              <p className="text-muted" style={{ marginBottom: '1.5rem' }}>Connect the AI platform to your Hospital Management System (HMS) or external Electronic Health Record (EHR) APIs.</p>
              
              <div style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ fontWeight: '600' }}>Epic EHR Integration</h4>
                  <span style={{ padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', backgroundColor: '#d1fae5', color: '#047857' }}>Connected</span>
                </div>
                <div className="form-group mb-0">
                  <label className="form-label text-muted">API Key</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input type="password" value="************************" readOnly className="form-control" />
                    <button className="btn btn-secondary p-2"><Eye size={18}/></button>
                  </div>
                </div>
              </div>

              <div style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ fontWeight: '600' }}>Cerner API</h4>
                  <span style={{ padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', backgroundColor: '#f1f5f9', color: '#64748b' }}>Disconnected</span>
                </div>
                <button className="btn btn-secondary">Configure Connection</button>
              </div>
            </div>
          )}

          {/* SYSTEM PREFERENCES */}
          {activeTab === 'system' && (
            <div className="fade-in">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>System Preferences</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div className="form-group">
                  <label className="form-label">Default Language</label>
                  <select className="form-control">
                    <option>English (US)</option>
                    <option>Spanish (ES)</option>
                    <option>French (FR)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Default Dashboard View</label>
                  <select className="form-control">
                    <option>Overview Metrics</option>
                    <option>Submission History</option>
                    <option>Upload Case Priority</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}>
                <div>
                  <h4 style={{ fontWeight: '600', color: '#0f172a' }}>Dark Mode</h4>
                  <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Switch the interface to a darker theme for reduced eye strain.</p>
                </div>
                <button onClick={() => handleToggle('darkMode')} style={{ width: '44px', height: '24px', borderRadius: '12px', border: 'none', backgroundColor: toggles.darkMode ? '#2563eb' : '#cbd5e1', position: 'relative', cursor: 'pointer', transition: '0.3s' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#fff', position: 'absolute', top: '2px', left: toggles.darkMode ? '22px' : '2px', transition: '0.3s' }} />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;
