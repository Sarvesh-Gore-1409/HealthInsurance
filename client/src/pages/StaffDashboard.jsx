import React, { useState } from 'react';
import { 
  Users, FileStack, ClipboardList, Settings, 
  Search, Filter, CheckSquare, AlertCircle, UploadCloud,
  FileText, Clock, RefreshCcw, UserPlus, CheckCircle2,
  MoreHorizontal, MessageSquare, Briefcase, ChevronRight,
  AlertTriangle, ArrowUpRight, CheckCircle, Mail, Phone
} from 'lucide-react';

const StaffDashboard = () => {
  const [activeQueue, setActiveQueue] = useState('all');

  const metrics = [
    { title: 'New Submissions', value: '28', icon: <FileStack size={20} />, color: 'var(--primary)' },
    { title: 'Needs Verification', value: '14', icon: <Clock size={20} />, color: 'var(--warning)' },
    { title: 'Resolved Today', value: '84', icon: <CheckCircle size={20} />, color: 'var(--tertiary)' },
    { title: 'Urgent Tickets', value: '5', icon: <AlertTriangle size={20} />, color: 'var(--error)' },
  ];

  const pendingQueue = [
    { 
      id: 'AUTH-2026-910', 
      patient: 'Alice Freeman', 
      type: 'Verification', 
      doctor: 'Dr. House', 
      priority: 'High', 
      status: 'Awaiting Docs',
      timeInQueue: '2h 15m'
    },
    { 
      id: 'AUTH-2026-911', 
      patient: 'John Doe', 
      type: 'Data Correction', 
      doctor: 'Dr. Smith', 
      priority: 'Medium', 
      status: 'In Progress',
      timeInQueue: '4h 30m'
    },
    { 
      id: 'AUTH-2026-912', 
      patient: 'Robert Brown', 
      type: 'Re-submission', 
      doctor: 'Dr. Strange', 
      priority: 'Low', 
      status: 'Rejected by Payer',
      timeInQueue: '1d 2h'
    },
  ];

  const getPriorityBadge = (priority) => {
    const colors = {
      High: { bg: 'var(--error-bg)', text: 'var(--error)' },
      Medium: { bg: 'var(--warning-bg)', text: 'var(--warning)' },
      Low: { bg: 'var(--surface-container)', text: 'var(--text-light)' }
    };
    const style = colors[priority] || colors.Low;
    return <span className="badge" style={{ backgroundColor: style.bg, color: style.text, fontWeight: '700' }}>{priority}</span>;
  };

  return (
    <div className="fade-in" style={{ padding: '0 0 2rem' }}>
      
      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>Operations Command</h1>
          <p className="text-muted" style={{ marginTop: '0.25rem' }}>Manage clinical documentation and payer communication workflows.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary">
             <MessageSquare size={18} /> Communication Hub
          </button>
          <button className="btn btn-primary" style={{ boxShadow: 'var(--shadow-md)' }}>
            <Briefcase size={18} /> Manage Task Queue
          </button>
        </div>
      </div>

      {/* ── Workflow Metrics ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {metrics.map((m, i) => (
          <div key={i} className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', border: '1px solid var(--border-color)' }}>
            <div style={{ color: m.color, backgroundColor: `${m.color}15`, padding: '0.875rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
               {m.icon}
            </div>
            <div>
               <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.title}</div>
               <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)' }}>{m.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '2rem' }}>
        
        {/* ── Main Operations ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Active Operations Queue */}
          <div className="card" style={{ padding: '0' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                 <button onClick={() => setActiveQueue('all')} style={{ fontSize: '0.9375rem', fontWeight: activeQueue === 'all' ? '700' : '500', color: activeQueue === 'all' ? 'var(--primary)' : 'var(--text-light)', borderBottom: activeQueue === 'all' ? '2px solid var(--primary)' : 'none', paddingBottom: '0.5rem' }}>All Cases</button>
                 <button onClick={() => setActiveQueue('urgent')} style={{ fontSize: '0.9375rem', fontWeight: activeQueue === 'urgent' ? '700' : '500', color: activeQueue === 'urgent' ? 'var(--error)' : 'var(--text-light)', borderBottom: activeQueue === 'urgent' ? '2px solid var(--error)' : 'none', paddingBottom: '0.5rem' }}>Urgent Only</button>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                 <div style={{ position: 'relative' }}>
                   <Search size={16} style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--text-light)' }} />
                   <input type="text" className="form-control" placeholder="Search queue..." style={{ paddingLeft: '2.5rem', width: '200px', height: '36px', fontSize: '0.8125rem' }} />
                 </div>
                 <button className="btn btn-secondary" style={{ height: '36px', padding: '0 0.75rem' }}><Filter size={16} /></button>
              </div>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Case & Patient</th>
                    <th>Action Required</th>
                    <th>Status / Wait Time</th>
                    <th>Priority</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingQueue.map(q => (
                    <tr key={q.id}>
                      <td>
                        <div style={{ fontWeight: '700', fontSize: '0.9375rem', color: 'var(--text-main)' }}>{q.patient}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{q.id} • {q.doctor}</div>
                      </td>
                      <td>
                        <div style={{ fontSize: '0.875rem', fontWeight: '600' }}>{q.type}</div>
                      </td>
                      <td>
                        <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', fontWeight: '500' }}>{q.status}</div>
                        <div style={{ fontSize: '0.6875rem', color: 'var(--text-light)' }}>Queue: {q.timeInQueue}</div>
                      </td>
                      <td>{getPriorityBadge(q.priority)}</td>
                      <td style={{ textAlign: 'right' }}>
                        <button className="btn btn-primary" style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem' }}>Process Case</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ padding: '1rem', textAlign: 'center', borderTop: '1px solid var(--border-color)' }}>
               <button className="text-btn" style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.8125rem' }}>View All 142 Pending Cases</button>
            </div>
          </div>

          {/* Quick Support Coordination */}
          <div className="card" style={{ padding: '1.5rem' }}>
             <h2 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '1.5rem' }}>Team Coordination & Outreach</h2>
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                <div style={{ padding: '1.25rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                   <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Mail size={18} />
                      <span style={{ fontWeight: '700', fontSize: '0.875rem' }}>Payer Outreach</span>
                   </div>
                   <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Follow up on 12 cases awaiting payer response.</p>
                   <button className="text-btn" style={{ fontSize: '0.75rem', color: 'var(--primary)', textAlign: 'left', fontWeight: '600' }}>Send Batch Email →</button>
                </div>
                <div style={{ padding: '1.25rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                   <div style={{ color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Phone size={18} />
                      <span style={{ fontWeight: '700', fontSize: '0.875rem' }}>Provider Callback</span>
                   </div>
                   <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>8 Doctors need to provide additional clinical notes.</p>
                   <button className="text-btn" style={{ fontSize: '0.75rem', color: 'var(--secondary)', textAlign: 'left', fontWeight: '600' }}>View Call List →</button>
                </div>
                <div style={{ padding: '1.25rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                   <div style={{ color: 'var(--tertiary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <RefreshCcw size={18} />
                      <span style={{ fontWeight: '700', fontSize: '0.875rem' }}>Sync EHR</span>
                   </div>
                   <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Trigger manual sync for cases with incomplete history.</p>
                   <button className="text-btn" style={{ fontSize: '0.75rem', color: 'var(--tertiary)', textAlign: 'left', fontWeight: '600' }}>Run System Sync →</button>
                </div>
             </div>
          </div>
        </div>

        {/* ── Operational Sidebar ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Workload Analytics */}
          <div className="card" style={{ padding: '1.5rem' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: '700' }}>Operational Load</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--tertiary)', fontWeight: '700' }}>Stable</span>
             </div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Doc Verification</span>
                      <span style={{ fontWeight: '700' }}>85%</span>
                   </div>
                   <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--surface-container)', borderRadius: '3px' }}>
                      <div style={{ width: '85%', height: '100%', backgroundColor: 'var(--primary)', borderRadius: '3px' }} />
                   </div>
                </div>
                <div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Payer Submission</span>
                      <span style={{ fontWeight: '700' }}>42%</span>
                   </div>
                   <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--surface-container)', borderRadius: '3px' }}>
                      <div style={{ width: '42%', height: '100%', backgroundColor: 'var(--warning)', borderRadius: '3px' }} />
                   </div>
                </div>
                <div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Appeal Processing</span>
                      <span style={{ fontWeight: '700' }}>12%</span>
                   </div>
                   <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--surface-container)', borderRadius: '3px' }}>
                      <div style={{ width: '12%', height: '100%', backgroundColor: 'var(--secondary)', borderRadius: '3px' }} />
                   </div>
                </div>
             </div>
             <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.8125rem' }}>Full Load Report</button>
             </div>
          </div>

          {/* Urgent Task Queue */}
          <div className="card" style={{ padding: '1.5rem' }}>
             <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertCircle size={18} color="var(--error)" /> High Priority Tasks
             </h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ padding: '1rem', backgroundColor: 'var(--error-bg)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--error)' }}>
                   <div style={{ fontSize: '0.875rem', fontWeight: '700', color: 'var(--error)', marginBottom: '0.25rem' }}>Urgent Re-submission</div>
                   <p style={{ fontSize: '0.75rem', color: 'var(--text-main)', opacity: 0.8 }}>Case #912 requires corrected NPI number for Dr. Strange.</p>
                </div>
                <div style={{ padding: '1rem', backgroundColor: 'white', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                   <div style={{ fontSize: '0.875rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '0.25rem' }}>Verify Document Integrity</div>
                   <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Scan quality for Patient Alice F. is too low for AI extraction.</p>
                </div>
             </div>
          </div>

          {/* Performance Badge */}
          <div className="card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, var(--tertiary), #005A3C)', color: 'white', textAlign: 'center' }}>
             <CheckCircle2 size={40} style={{ margin: '0 auto 1rem', opacity: 0.9 }} />
             <h3 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '0.5rem' }}>Efficiency Target</h3>
             <p style={{ fontSize: '0.8125rem', opacity: 0.9, marginBottom: '1.25rem' }}>You've processed 15% more cases today than the daily average.</p>
             <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>102 / 120</div>
             <div style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '0.25rem' }}>Daily Target Progress</div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
