import React, { useState } from 'react';
import { 
  FileText, Clock, CheckCircle, Bell, 
  Calendar, Shield, User, Download, PlusCircle, 
  Upload, HelpCircle, Phone, Mail, ArrowRight, 
  Activity, X, ChevronRight, FileCheck, Info
} from 'lucide-react';

const PatientDashboard = () => {
  const [showNotification, setShowNotification] = useState(true);
  
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : { name: 'Sarah Jenkins' };

  const metrics = [
    { title: 'Active Cases', value: '2', icon: <Activity size={20} />, color: 'var(--primary)' },
    { title: 'Approvals', value: '8', icon: <CheckCircle size={20} />, color: 'var(--tertiary)' },
    { title: 'Pending', value: '1', icon: <Clock size={20} />, color: 'var(--warning)' },
  ];

  const recentCases = [
    { 
      id: 'AUTH-2026-901', 
      service: 'MRI Brain Scan', 
      provider: 'General Hospital', 
      date: '2026-05-01', 
      status: 'Approved', 
      update: 'Ready for scheduling',
      aiSummary: 'Based on clinical history of chronic migraines and recent neurological findings, medical necessity is high. AI confirms alignment with standard care protocols.'
    },
    { 
      id: 'AUTH-2026-905', 
      service: 'Physical Therapy', 
      provider: 'HealthPlus Clinic', 
      date: '2026-04-15', 
      status: 'Pending', 
      update: 'Awaiting doctor signature',
      aiSummary: 'AI analysis suggests pending status due to missing secondary referral form. Extraction complete, waiting for manual verification.'
    },
    { 
      id: 'AUTH-2026-898', 
      service: 'Dental Implant', 
      provider: 'City Dental', 
      date: '2026-03-10', 
      status: 'Approved', 
      update: 'Completed',
      aiSummary: 'Case approved. Historical data and clinical images support the necessity for implant over bridge.'
    },
  ];

  const notifications = [
    { id: 1, title: 'Case Approved', message: 'Your MRI Brain Scan (AUTH-2026-901) has been approved.', time: '2h ago' },
    { id: 2, title: 'New Message', message: 'Dr. Smith added a note to your physical therapy request.', time: '5h ago' },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved': return <span className="badge badge-approved">Approved</span>;
      case 'Pending': return <span className="badge badge-pending">Pending</span>;
      case 'Rejected': return <span className="badge badge-rejected">Rejected</span>;
      default: return null;
    }
  };

  return (
    <div className="fade-in" style={{ padding: '0 0 2rem' }}>
      
      {/* ── Top Alert ── */}
      {showNotification && (
        <div style={{ 
          backgroundColor: 'var(--primary-container)', 
          color: 'var(--on-primary-container)', 
          padding: '1rem 1.5rem', 
          borderRadius: 'var(--radius-lg)', 
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Bell size={20} />
            <span style={{ fontSize: '0.9375rem', fontWeight: '500' }}>Your authorization for <strong>MRI Brain Scan</strong> has been <strong>Approved</strong>. You can now download the form.</span>
          </div>
          <button onClick={() => setShowNotification(false)} style={{ color: 'var(--on-primary-container)', opacity: 0.7 }}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '700', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>Patient Dashboard</h1>
          <p className="text-muted" style={{ marginTop: '0.25rem' }}>Welcome back, {user.name}. Your healthcare journey is being prioritized by AI.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" style={{ boxShadow: 'var(--shadow-sm)' }}>
             <User size={18} /> My Profile
          </button>
          <button className="btn btn-primary" style={{ boxShadow: 'var(--shadow-md)' }}>
            <PlusCircle size={18} /> New Request
          </button>
        </div>
      </div>

      {/* ── Summary Metrics ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {metrics.map((m, i) => (
          <div key={i} className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', border: '1px solid var(--border-color)' }}>
            <div style={{ padding: '0.875rem', borderRadius: '1rem', backgroundColor: `${m.color}15`, color: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {m.icon}
            </div>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.025em' }}>{m.title}</div>
              <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)' }}>{m.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '2rem' }}>
        
        {/* ── Main Content ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Active Case Detail / Timeline */}
          <div className="card" style={{ padding: '2rem', background: 'linear-gradient(to bottom right, #ffffff, #f0f7ff)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
              <div>
                <span className="badge badge-pending" style={{ marginBottom: '0.75rem' }}>In Progress</span>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Active: Knee MRI Authorization</h2>
                <p className="text-muted" style={{ fontSize: '0.9375rem' }}>Submitted on May 03, 2026 • Case ID: AUTH-2026-912</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                 <div style={{ fontSize: '0.8125rem', fontWeight: '600', color: 'var(--primary)' }}>Estimated Decision</div>
                 <div style={{ fontSize: '1.125rem', fontWeight: '700' }}>In 24-48 Hours</div>
              </div>
            </div>

            {/* Timeline */}
            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', marginBottom: '2.5rem' }}>
              <div style={{ position: 'absolute', top: '15px', left: '0', right: '0', height: '2px', backgroundColor: 'var(--border-color)', zIndex: 0 }} />
              <div style={{ position: 'absolute', top: '15px', left: '0', width: '66%', height: '2px', backgroundColor: 'var(--primary)', zIndex: 0 }} />
              
              {[
                { label: 'Submitted', status: 'completed' },
                { label: 'AI Processing', status: 'completed' },
                { label: 'Payer Review', status: 'active' },
                { label: 'Final Decision', status: 'pending' }
              ].map((step, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', zIndex: 1, flex: 1 }}>
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    backgroundColor: step.status === 'completed' ? 'var(--primary)' : step.status === 'active' ? 'white' : 'white',
                    border: step.status === 'pending' ? '2px solid var(--border-color)' : `2px solid var(--primary)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: step.status === 'completed' ? 'white' : 'var(--primary)',
                    boxShadow: step.status === 'active' ? '0 0 0 4px var(--primary-container)' : 'none'
                  }}>
                    {step.status === 'completed' ? <CheckCircle size={18} /> : (idx + 1)}
                  </div>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    fontWeight: step.status === 'active' ? '700' : '500', 
                    color: step.status === 'pending' ? 'var(--text-light)' : 'var(--text-main)' 
                  }}>{step.label}</span>
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: 'white', border: '1px solid var(--primary-container)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{ color: 'var(--primary)', padding: '0.5rem', backgroundColor: 'var(--primary-container)', borderRadius: '0.75rem' }}>
                <Info size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.9375rem', fontWeight: '700', marginBottom: '0.25rem' }}>AI Summary of Case</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  Patient presents with persistent internal derangement of the right knee. AI has extracted all clinical markers from the uploaded MRI report and physician notes. High confidence in medical necessity (89%).
                </p>
              </div>
            </div>
          </div>

          {/* Case History Table */}
          <div className="card" style={{ padding: '0' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Case History</h2>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-secondary" style={{ padding: '0.5rem 0.75rem', fontSize: '0.8125rem' }}>Filters</button>
                <button className="btn btn-secondary" style={{ padding: '0.5rem 0.75rem', fontSize: '0.8125rem' }}>Export PDF</button>
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Case ID</th>
                    <th>Service & Provider</th>
                    <th>Status</th>
                    <th>Update</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentCases.map((c) => (
                    <tr key={c.id}>
                      <td style={{ fontWeight: '600', fontSize: '0.875rem' }}>{c.id}</td>
                      <td>
                        <div style={{ fontWeight: '600', fontSize: '0.9375rem' }}>{c.service}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{c.provider} • {c.date}</div>
                      </td>
                      <td>{getStatusBadge(c.status)}</td>
                      <td>
                        <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{c.update}</div>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                           <button className="icon-btn" title="View Details"><FileText size={18} color="var(--text-light)" /></button>
                           {c.status === 'Approved' && (
                             <button className="icon-btn" title="Download Form"><Download size={18} color="var(--primary)" /></button>
                           )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── Sidebar ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Quick Upload */}
          <div className="card" style={{ padding: '1.5rem', border: '1px solid var(--primary-container)', backgroundColor: 'white' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Upload size={18} color="var(--primary)" /> Quick Upload
            </h3>
            <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '1.25rem' }}>Upload medical reports or clinical images for AI analysis.</p>
            <div style={{ 
              border: '2px dashed var(--border-color)', 
              borderRadius: 'var(--radius-lg)', 
              padding: '2rem 1rem', 
              textAlign: 'center',
              backgroundColor: 'var(--bg-color)',
              cursor: 'pointer'
            }}>
               <PlusCircle size={32} color="var(--text-light)" style={{ marginBottom: '0.75rem' }} />
               <div style={{ fontSize: '0.875rem', fontWeight: '600' }}>Drop files here</div>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>PDF, JPG up to 10MB</div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: '1.25rem' }}>Choose Files</button>
          </div>

          {/* Insurance Card */}
          <div className="card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, var(--primary), #4648D4)', color: 'white' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <Shield size={24} />
                <FileCheck size={24} style={{ opacity: 0.5 }} />
             </div>
             <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', opacity: 0.8, letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Primary Insurance</div>
             <div style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>BlueCross BlueShield</div>
             <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
               <div>
                  <div style={{ opacity: 0.7, fontSize: '0.75rem' }}>Member ID</div>
                  <div style={{ fontWeight: '600' }}>BC-228394-01</div>
               </div>
               <div style={{ textAlign: 'right' }}>
                  <div style={{ opacity: 0.7, fontSize: '0.75rem' }}>Group #</div>
                  <div style={{ fontWeight: '600' }}>GRP-9928</div>
               </div>
             </div>
          </div>

          {/* Support & Privacy */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem' }}>Support & Help</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem' }}>
                  <Phone size={16} color="var(--text-light)" />
                  <span>+1 (800) 555-0199</span>
               </div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem' }}>
                  <Mail size={16} color="var(--text-light)" />
                  <span>support@medauth.ai</span>
               </div>
            </div>
            <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0 0 1.25rem' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light)', fontSize: '0.75rem' }}>
               <Shield size={14} />
               <span>Your data is HIPAA compliant and encrypted.</span>
            </div>
            <button className="text-btn" style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '600', marginTop: '0.5rem' }}>View Privacy Policy</button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
