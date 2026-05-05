import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileUp, CheckCircle, Clock, XCircle, FileText, 
  TrendingUp, TrendingDown, Search, Filter, AlertTriangle, 
  Lightbulb, Activity, BarChart3, UploadCloud, ChevronRight, Bell,
  Plus, Edit3, ShieldCheck, Zap, Save, Send, Eye, MoreHorizontal
} from 'lucide-react';

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('queue');
  
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : { name: 'Dr. Robert Smith' };

  const metrics = [
    { title: 'Total Cases', value: '1,248', icon: <FileText size={20} />, color: 'var(--primary)', trend: '+12%', up: true },
    { title: 'Pending Review', value: '42', icon: <Clock size={20} />, color: 'var(--warning)', trend: '-5%', up: false },
    { title: 'Completed', value: '1,105', icon: <CheckCircle size={20} />, color: 'var(--tertiary)', trend: '+18%', up: true },
    { title: 'AI Confidence', value: '94.2%', icon: <Zap size={20} />, color: 'var(--secondary)', trend: '+2.1%', up: true },
  ];

  const queueCases = [
    { 
      id: 'AUTH-2026-915', 
      patient: 'Sarah Jenkins', 
      diagnosis: 'M54.5 - Low Back Pain', 
      provider: 'BlueCross', 
      date: '2026-05-04', 
      status: 'Review Required', 
      aiScore: 92,
      critical: true
    },
    { 
      id: 'AUTH-2026-916', 
      patient: 'Michael Chang', 
      diagnosis: 'I10 - Hypertension', 
      provider: 'Aetna', 
      date: '2026-05-04', 
      status: 'Draft', 
      aiScore: 98,
      critical: false
    },
    { 
      id: 'AUTH-2026-914', 
      patient: 'Emily Davis', 
      diagnosis: 'J45.909 - Asthma', 
      provider: 'Cigna', 
      date: '2026-05-03', 
      status: 'Review Required', 
      aiScore: 85,
      critical: false
    },
  ];

  const activityFeed = [
    { id: 1, action: 'AI Extraction Complete', subject: 'Knee MRI (Patient: John Doe)', time: '12m ago', icon: <Zap size={14} />, color: 'var(--secondary)' },
    { id: 2, action: 'Case Approved', subject: 'Physical Therapy (Patient: Alice W.)', time: '1h ago', icon: <CheckCircle size={14} />, color: 'var(--tertiary)' },
    { id: 3, action: 'Draft Saved', subject: 'Inpatient Surgery (Patient: Bob M.)', time: '3h ago', icon: <Save size={14} />, color: 'var(--text-light)' },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved': return <span className="badge badge-approved">Approved</span>;
      case 'Pending': return <span className="badge badge-pending">Pending</span>;
      case 'Draft': return <span className="badge" style={{ backgroundColor: 'var(--surface-container)', color: 'var(--text-muted)' }}>Draft</span>;
      case 'Review Required': return <span className="badge" style={{ backgroundColor: 'var(--primary-container)', color: 'var(--primary)' }}>Review Required</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="fade-in" style={{ padding: '0 0 2rem' }}>
      
      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>Physician Portal</h1>
          <p className="text-muted" style={{ marginTop: '0.25rem' }}>Welcome, {user.name}. There are <strong>12 cases</strong> that need your signature today.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" style={{ width: '44px', padding: '0' }}>
             <Bell size={20} />
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard/upload')} style={{ boxShadow: 'var(--shadow-md)' }}>
            <Plus size={18} /> New Patient Case
          </button>
        </div>
      </div>

      {/* ── Key Metrics ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {metrics.map((m, i) => (
          <div key={i} className="card" style={{ padding: '1.5rem', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ color: m.color, backgroundColor: `${m.color}15`, padding: '0.625rem', borderRadius: '0.75rem', display: 'flex' }}>{m.icon}</div>
              <div style={{ fontSize: '0.75rem', fontWeight: '700', color: m.up ? 'var(--tertiary)' : 'var(--error)', display: 'flex', alignItems: 'center', gap: '2px' }}>
                {m.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {m.trend}
              </div>
            </div>
            <div>
              <div className="text-muted" style={{ fontSize: '0.8125rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.title}</div>
              <div style={{ fontSize: '1.875rem', fontWeight: '800', color: 'var(--text-main)', marginTop: '0.125rem' }}>{m.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2.4fr 1fr', gap: '2rem' }}>
        
        {/* ── Main Workspace ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', gap: '2rem' }}>
             <button 
               onClick={() => setActiveTab('queue')}
               style={{ 
                 padding: '1rem 0', 
                 fontSize: '0.9375rem', 
                 fontWeight: '600', 
                 color: activeTab === 'queue' ? 'var(--primary)' : 'var(--text-light)',
                 borderBottom: activeTab === 'queue' ? '2px solid var(--primary)' : '2px solid transparent',
                 marginBottom: '-1px'
               }}
             >
               Pending Queue
             </button>
             <button 
               onClick={() => setActiveTab('recent')}
               style={{ 
                 padding: '1rem 0', 
                 fontSize: '0.9375rem', 
                 fontWeight: '600', 
                 color: activeTab === 'recent' ? 'var(--primary)' : 'var(--text-light)',
                 borderBottom: activeTab === 'recent' ? '2px solid var(--primary)' : '2px solid transparent',
                 marginBottom: '-1px'
               }}
             >
               Recently Submitted
             </button>
             <button 
               onClick={() => setActiveTab('drafts')}
               style={{ 
                 padding: '1rem 0', 
                 fontSize: '0.9375rem', 
                 fontWeight: '600', 
                 color: activeTab === 'drafts' ? 'var(--primary)' : 'var(--text-light)',
                 borderBottom: activeTab === 'drafts' ? '2px solid var(--primary)' : '2px solid transparent',
                 marginBottom: '-1px'
               }}
             >
               Drafts (5)
             </button>
          </div>

          {/* Search & Filter */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-light)' }} />
              <input type="text" className="form-control" placeholder="Search by patient name, ID, or diagnosis..." style={{ paddingLeft: '2.75rem', height: '44px' }} />
            </div>
            <button className="btn btn-secondary" style={{ height: '44px' }}><Filter size={18} /> Filters</button>
          </div>

          {/* Case Table */}
          <div className="card" style={{ padding: '0' }}>
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Patient & Case ID</th>
                    <th>Diagnosis / ICD-10</th>
                    <th>AI Confidence</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {queueCases.map((c) => (
                    <tr key={c.id} style={{ backgroundColor: c.critical ? 'rgba(186, 26, 26, 0.02)' : 'transparent' }}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          {c.critical && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--error)' }} title="Critical Attention" />}
                          <div>
                            <div style={{ fontWeight: '700', fontSize: '0.9375rem', color: 'var(--text-main)' }}>{c.patient}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{c.id} • {c.provider}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: '600', fontSize: '0.875rem' }}>{c.diagnosis.split(' - ')[0]}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{c.diagnosis.split(' - ')[1]}</div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{ flex: 1, width: '80px', height: '6px', backgroundColor: 'var(--surface-container)', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ 
                              width: `${c.aiScore}%`, 
                              height: '100%', 
                              backgroundColor: c.aiScore > 90 ? 'var(--tertiary)' : 'var(--warning)',
                            }} />
                          </div>
                          <span style={{ fontSize: '0.8125rem', fontWeight: '700', color: c.aiScore > 90 ? 'var(--tertiary)' : 'var(--warning)' }}>{c.aiScore}%</span>
                        </div>
                      </td>
                      <td>{getStatusBadge(c.status)}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                           <button 
                             className="btn btn-primary" 
                             style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem' }}
                             onClick={() => navigate('/dashboard/forms')}
                           >
                             <Edit3 size={14} /> Review
                           </button>
                           <button className="icon-btn"><MoreHorizontal size={18} color="var(--text-light)" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ padding: '1rem', textAlign: 'center', borderTop: '1px solid var(--border-color)' }}>
               <button className="text-btn" style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.875rem' }}>Load More Cases</button>
            </div>
          </div>

          {/* Validation & Extraction Highlight (Preview) */}
          <div className="card" style={{ padding: '1.5rem', backgroundColor: 'var(--bg-color)', border: '1px dashed var(--primary)' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                   <Zap size={20} color="var(--primary)" />
                   <h3 style={{ fontSize: '1.125rem', fontWeight: '700' }}>AI Extraction Review (Quick Preview)</h3>
                </div>
                <button className="text-btn" style={{ fontSize: '0.8125rem', color: 'var(--primary)', fontWeight: '600' }}>Open Full Editor <ChevronRight size={14} /></button>
             </div>
             
             <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem' }}>
                <div style={{ backgroundColor: 'white', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                   <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '0.75rem', fontWeight: '700' }}>Source Text (Extracted)</div>
                   <p style={{ fontSize: '0.875rem', lineHeight: '1.6', color: 'var(--text-main)' }}>
                      Patient reports <mark style={{ backgroundColor: '#DBEAFE', color: '#1E40AF', padding: '0 2px' }}>chronic lower back pain radiating to the right leg</mark> for 6 months. 
                      Physical exam reveals <mark style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '0 2px' }}>positive straight leg raise at 45 degrees</mark>. 
                      Failed conservative treatment including 4 weeks of physical therapy and NSAIDs.
                   </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                   <div style={{ padding: '0.75rem', backgroundColor: 'white', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Primary Diagnosis:</span>
                      <span style={{ fontSize: '0.8125rem', fontWeight: '700' }}>M54.5</span>
                   </div>
                   <div style={{ padding: '0.75rem', backgroundColor: 'white', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Medical Necessity:</span>
                      <span style={{ fontSize: '0.8125rem', fontWeight: '700', color: 'var(--tertiary)' }}>Confirmed (98%)</span>
                   </div>
                   <button className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                      <Send size={16} /> Instant Submit
                   </button>
                </div>
             </div>
          </div>
        </div>

        {/* ── Sidebar ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Quick Stats / Charts */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               <Activity size={18} color="var(--primary)" /> Clinical Throughput
            </h3>
            <div style={{ height: '120px', display: 'flex', alignItems: 'flex-end', gap: '8px', marginBottom: '1rem' }}>
               {[30, 45, 25, 60, 80, 55, 90].map((h, i) => (
                 <div key={i} style={{ flex: 1, backgroundColor: 'var(--primary)', height: `${h}%`, borderRadius: '4px 4px 0 0', opacity: i === 6 ? 1 : 0.4 }} />
               ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-light)' }}>
               <span>Mon</span>
               <span>Wed</span>
               <span>Today</span>
            </div>
            <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-md)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Avg. Process Time</span>
                  <span style={{ fontSize: '0.8125rem', fontWeight: '700' }}>4.2 mins</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>AI Touchless Rate</span>
                  <span style={{ fontSize: '0.8125rem', fontWeight: '700', color: 'var(--tertiary)' }}>68%</span>
               </div>
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               <Clock size={18} color="var(--text-light)" /> Activity Feed
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
               {activityFeed.map(item => (
                 <div key={item.id} style={{ display: 'flex', gap: '1rem', position: 'relative' }}>
                    <div style={{ 
                      width: '32px', 
                      height: '32px', 
                      borderRadius: '50%', 
                      backgroundColor: `${item.color}15`, 
                      color: item.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                       {item.icon}
                    </div>
                    <div>
                       <div style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-main)' }}>{item.action}</div>
                       <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{item.subject}</div>
                       <div style={{ fontSize: '0.6875rem', color: 'var(--text-light)' }}>{item.time}</div>
                    </div>
                 </div>
               ))}
            </div>
            <button className="text-btn" style={{ width: '100%', marginTop: '1.5rem', color: 'var(--primary)', fontWeight: '600', fontSize: '0.8125rem' }}>View Full History</button>
          </div>

          {/* AI Training / Feedback Tip */}
          <div className="card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, var(--secondary) 0%, #312E81 100%)', color: 'white' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <Lightbulb size={24} color="#FDE047" />
                <h3 style={{ fontSize: '1rem', fontWeight: '700', color: 'white' }}>AI Optimization Tip</h3>
             </div>
             <p style={{ fontSize: '0.8125rem', lineHeight: '1.5', opacity: 0.9 }}>
                Adding "failed conservative therapy" details explicitly in your clinical notes improves AI confidence by 15% for orthopedic cases.
             </p>
             <button style={{ 
               marginTop: '1.25rem', 
               width: '100%', 
               padding: '0.625rem', 
               backgroundColor: 'rgba(255,255,255,0.1)', 
               border: '1px solid rgba(255,255,255,0.2)', 
               borderRadius: 'var(--radius-md)', 
               color: 'white', 
               fontSize: '0.75rem', 
               fontWeight: '600' 
             }}>
               Learn More
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
