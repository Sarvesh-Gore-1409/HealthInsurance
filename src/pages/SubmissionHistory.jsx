import React, { useState, useEffect } from 'react';
import api from '../api';
import { 
  Search, Filter, Download, FileText, CheckCircle2, 
  XCircle, Clock, ChevronLeft, ChevronRight, Eye, RefreshCw, AlertTriangle
} from 'lucide-react';
import './SubmissionHistory.css';

const SubmissionHistory = () => {
  // States
  const [selectedCase, setSelectedCase] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const metrics = [
    { label: 'Total Submissions', value: '2,845' },
    { label: 'Approval Rate', value: '94.2%', color: '#10b981' },
    { label: 'Rejection Rate', value: '4.8%', color: '#ef4444' },
    { label: 'Avg Processing', value: '1.2 Days' }
  ];

  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const { data } = await api.get('/cases');
        const formatted = data.map(c => ({
          id: c._id.slice(-8).toUpperCase(), // Short mock ID
          dbId: c._id,
          patient: c.patientName || 'Unknown Patient',
          provider: c.insuranceProvider || 'Unknown Provider',
          subDate: new Date(c.createdAt).toLocaleString(),
          updated: new Date(c.updatedAt).toLocaleString(),
          status: c.status === 'submitted' ? 'Approved' : 'Pending',
          raw: c
        }));
        setHistoryData(formatted);
      } catch (err) {
        console.error("Failed to load history", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved': return <span style={{ padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', backgroundColor: '#d1fae5', color: '#047857', display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}><CheckCircle2 size={12}/> Approved</span>;
      case 'Pending': return <span style={{ padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', backgroundColor: '#fef3c7', color: '#b45309', display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}><Clock size={12}/> Pending</span>;
      case 'Rejected': return <span style={{ padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', backgroundColor: '#fee2e2', color: '#b91c1c', display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}><XCircle size={12}/> Rejected</span>;
      default: return null;
    }
  };

  const filteredData = historyData.filter(item => {
    const matchesSearch = item.patient.toLowerCase().includes(searchTerm.toLowerCase()) || item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Render Detailed View
  if (selectedCase) {
    return (
      <div className="fade-in" style={{ padding: '0 0 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <button className="text-btn" onClick={() => setSelectedCase(null)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: '#64748b', fontWeight: '500' }}>
          <ChevronLeft size={18} /> Back to History
        </button>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Case {selectedCase.id}</h1>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              {getStatusBadge(selectedCase.status)}
              <span className="text-muted" style={{ fontSize: '0.875rem' }}>Submitted: {selectedCase.subDate}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {selectedCase.status === 'Rejected' && (
              <button className="btn btn-primary"><RefreshCw size={18}/> Re-submit Case</button>
            )}
            <button className="btn btn-secondary"><Download size={18}/> Download PDF</button>
          </div>
        </div>

        {selectedCase.status === 'Rejected' && (
          <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <AlertTriangle size={24} color="#dc2626" style={{ flexShrink: 0 }} />
              <div>
                <h3 style={{ fontSize: '1.125rem', color: '#991b1b', marginBottom: '0.5rem' }}>Rejection Reason</h3>
                <p style={{ color: '#b91c1c', marginBottom: '1rem' }}>{selectedCase.reason}</p>
                <div style={{ padding: '1rem', backgroundColor: '#fff', borderRadius: '0.5rem', border: '1px solid #fca5a5' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#7f1d1d', marginBottom: '0.25rem' }}>Suggested Action</h4>
                  <p style={{ fontSize: '0.875rem', color: '#991b1b' }}>{selectedCase.suggestion}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Details */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>Submission Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <div className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Patient Name</div>
                <div style={{ fontWeight: '500', color: '#0f172a' }}>{selectedCase.patient}</div>
              </div>
              <div>
                <div className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Insurance Provider</div>
                <div style={{ fontWeight: '500', color: '#0f172a' }}>{selectedCase.provider}</div>
              </div>
              <div>
                <div className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Procedure Type</div>
                <div style={{ fontWeight: '500', color: '#0f172a' }}>Laparoscopic Appendectomy (44970)</div>
              </div>
              <div>
                <div className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Diagnosis Code</div>
                <div style={{ fontWeight: '500', color: '#0f172a' }}>K35.80</div>
              </div>
              <div>
                <div className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Estimated Cost</div>
                <div style={{ fontWeight: '500', color: '#0f172a' }}>$12,500</div>
              </div>
              <div>
                <div className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>Reviewer</div>
                <div style={{ fontWeight: '500', color: '#0f172a' }}>Dr. Smith</div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>Audit Timeline</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '7px', top: '10px', bottom: '10px', width: '2px', backgroundColor: '#e2e8f0', zIndex: 0 }} />
              
              <div style={{ display: 'flex', gap: '1rem', zIndex: 1, position: 'relative' }}>
                <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#fff', border: '4px solid #3b82f6', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#0f172a', fontWeight: '500' }}>Final Decision Received</p>
                  <p style={{ fontSize: '0.8125rem', color: '#64748b' }}>{selectedCase.updated}</p>
                  <div style={{ marginTop: '0.5rem' }}>{getStatusBadge(selectedCase.status)}</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', zIndex: 1, position: 'relative' }}>
                <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#fff', border: '4px solid #cbd5e1', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#334155', fontWeight: '500' }}>Form Submitted via API</p>
                  <p style={{ fontSize: '0.8125rem', color: '#64748b' }}>{selectedCase.subDate}</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', zIndex: 1, position: 'relative' }}>
                <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#fff', border: '4px solid #cbd5e1', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#334155', fontWeight: '500' }}>Doctor Review Completed</p>
                  <p style={{ fontSize: '0.8125rem', color: '#64748b' }}>2026-04-27 10:18 AM</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', zIndex: 1, position: 'relative' }}>
                <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#fff', border: '4px solid #cbd5e1', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#334155', fontWeight: '500' }}>Documents Uploaded</p>
                  <p style={{ fontSize: '0.8125rem', color: '#64748b' }}>2026-04-27 10:15 AM</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render List View
  return (
    <div className="fade-in" style={{ padding: '0 0 2rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Submission History</h1>
          <p className="text-muted">Track, manage, and review all insurance pre-authorization cases.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary"><Download size={18}/> Export CSV</button>
        </div>
      </div>

      {/* Metrics Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
        {metrics.map((m, i) => (
          <div key={i} className="card" style={{ padding: '1.5rem' }}>
            <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>{m.label}</div>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: m.color || '#0f172a' }}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Filters and Table */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          
          <div style={{ display: 'flex', gap: '1rem', flex: 1 }}>
            <div style={{ position: 'relative', width: '300px' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '10px', color: '#94a3b8' }} />
              <input type="text" className="form-control" placeholder="Search Patient Name or Case ID..." style={{ paddingLeft: '2.5rem' }} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem', backgroundColor: '#f8fafc' }}>
              <Filter size={16} color="#64748b" />
              <select style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: '#0f172a', fontWeight: '500', fontSize: '0.875rem', cursor: 'pointer' }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                <option value="all">All Statuses</option>
                <option value="approved">Approved</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>Date Range</button>
            <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>Provider</button>
          </div>
        </div>

        {/* Responsive Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b', fontSize: '0.875rem' }}>
                <th style={{ padding: '1rem', width: '40px' }}><input type="checkbox" /></th>
                <th style={{ padding: '1rem', fontWeight: '600' }}>Case ID</th>
                <th style={{ padding: '1rem', fontWeight: '600' }}>Patient Name</th>
                <th style={{ padding: '1rem', fontWeight: '600' }}>Provider</th>
                <th style={{ padding: '1rem', fontWeight: '600' }}>Submission Date</th>
                <th style={{ padding: '1rem', fontWeight: '600' }}>Status</th>
                <th style={{ padding: '1rem', fontWeight: '600', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background-color 0.2s' }} onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <td style={{ padding: '1rem' }}><input type="checkbox" /></td>
                  <td style={{ padding: '1rem', fontWeight: '500', color: '#2563eb' }}>{row.id}</td>
                  <td style={{ padding: '1rem', fontWeight: '500', color: '#0f172a' }}>{row.patient}</td>
                  <td style={{ padding: '1rem', color: '#475569' }}>{row.provider}</td>
                  <td style={{ padding: '1rem', color: '#475569' }}>{row.subDate}</td>
                  <td style={{ padding: '1rem' }}>{getStatusBadge(row.status)}</td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                      <button className="text-btn p-1" title="View Details" onClick={() => setSelectedCase(row)}><Eye size={18} color="#64748b" /></button>
                      <button className="text-btn p-1" title="Download PDF"><FileText size={18} color="#64748b" /></button>
                      {row.status === 'Rejected' && (
                        <button className="text-btn p-1" title="Re-submit"><RefreshCw size={18} color="#2563eb" /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredData.length === 0 && (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
              <p>No cases found matching your criteria.</p>
            </div>
          )}
        </div>

        {/* Pagination Placeholder */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Showing {filteredData.length} of 2,845 results</div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '4px 8px' }} disabled><ChevronLeft size={16} /></button>
            <button className="btn btn-primary" style={{ padding: '4px 12px' }}>1</button>
            <button className="btn btn-secondary" style={{ padding: '4px 12px' }}>2</button>
            <button className="btn btn-secondary" style={{ padding: '4px 12px' }}>3</button>
            <button className="btn btn-secondary" style={{ padding: '4px 8px' }}><ChevronRight size={16} /></button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SubmissionHistory;
