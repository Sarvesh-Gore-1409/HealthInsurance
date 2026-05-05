import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { 
  CheckCircle2, FileText, AlertTriangle, MessageSquare, Clock, 
  ShieldAlert, Activity, ShieldCheck, ChevronRight, Save, 
  Send, Edit3, X
} from 'lucide-react';

const ReviewForms = () => {
  const navigate = useNavigate();

  // State
  const [showModal, setShowModal] = useState(false);
  const [caseId, setCaseId] = useState(null);
  const [formData, setFormData] = useState({
    diagnosis: '',
    treatmentPlan: '',
    medicines: '',
    estimatedStay: '',
    policyNumber: '',
    hospitalName: '',
    procedureType: '',
    estimatedCost: ''
  });

  const [comments, setComments] = useState('');
  
  const [caseSummary, setCaseSummary] = useState({
    patientName: '',
    age: 42,
    gender: 'Female',
    provider: '',
    caseId: '',
    uploadDate: ''
  });

  useEffect(() => {
    // Fetch the latest pending case for review
    const fetchLatestCase = async () => {
      try {
        const { data } = await api.get('/cases');
        const pendingCase = data.find(c => c.status === 'pending');
        if (pendingCase) {
          setCaseId(pendingCase._id);
          setFormData({
            diagnosis: pendingCase.diagnosis || 'Acute Appendicitis (K35.80)',
            treatmentPlan: pendingCase.treatment || 'Laparoscopic Appendectomy',
            medicines: 'Ceftriaxone 1g IV, Ketorolac 30mg IV',
            estimatedStay: '2 Days',
            policyNumber: pendingCase.insuranceProvider ? 'BCBS-84759201' : 'Pending...',
            hospitalName: 'City General Hospital',
            procedureType: 'Inpatient Surgery',
            estimatedCost: '$12,500'
          });
          setCaseSummary({
            patientName: pendingCase.patientName || 'Sarah Jenkins',
            age: 42,
            gender: 'Female',
            provider: pendingCase.insuranceProvider || 'BlueCross BlueShield',
            caseId: pendingCase._id.slice(-8).toUpperCase(),
            uploadDate: new Date(pendingCase.createdAt).toLocaleString()
          });
        }
      } catch (err) {
        console.error("Failed to load case", err);
      }
    };
    fetchLatestCase();
  }, []);

  const activityLog = [
    { time: '10:15 AM', text: 'Document uploaded securely by Dr. Smith.' },
    { time: '10:16 AM', text: 'AI processing completed. 94% extraction accuracy.' },
    { time: '10:18 AM', text: 'Case moved to Doctor Review queue.' }
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleApprove = async () => {
    if (!caseId) return;
    try {
      // First update the case with any edits the doctor made
      await api.put(`/case/${caseId}`, formData);
      setShowModal(true);
    } catch (err) {
      console.error("Failed to update case", err);
    }
  };

  const confirmSubmit = async () => {
    if (!caseId) return;
    try {
      // Finalize the submission
      await api.post(`/submit/${caseId}`);
      setShowModal(false);
      navigate('/dashboard/history');
    } catch (err) {
      console.error("Failed to submit case", err);
    }
  };

  // Helper for confidence badge
  const ConfidenceBadge = ({ score }) => {
    let color = score >= 90 ? '#10b981' : (score >= 70 ? '#f59e0b' : '#ef4444');
    let bg = score >= 90 ? '#d1fae5' : (score >= 70 ? '#fef3c7' : '#fee2e2');
    return (
      <span style={{ backgroundColor: bg, color: color, fontSize: '0.7rem', padding: '2px 6px', borderRadius: '12px', fontWeight: '700', marginLeft: 'auto' }}>
        {score}% Confidence
      </span>
    );
  };

  return (
    <div className="fade-in" style={{ padding: '0 0 2rem', maxWidth: '1400px', margin: '0 auto' }}>
      
      {/* ── Top Header & Actions ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Review AI Extraction <span style={{ fontSize: '1rem', color: '#64748b', fontWeight: '400' }}>#{caseSummary.caseId}</span>
          </h1>
          
          {/* Visual Workflow Tracker */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#64748b', marginTop: '0.5rem' }}>
            <span style={{ color: '#2563eb', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={16}/> Uploaded</span>
            <ChevronRight size={14}/>
            <span style={{ color: '#2563eb', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={16}/> Processing</span>
            <ChevronRight size={14}/>
            <span style={{ color: '#0f172a', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 8px', backgroundColor: '#f1f5f9', borderRadius: '4px' }}><Edit3 size={16}/> Review</span>
            <ChevronRight size={14}/>
            <span>Ready for Submission</span>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary"><Save size={18}/> Save Draft</button>
          <button className="btn btn-primary" onClick={handleApprove} style={{ boxShadow: '0 4px 14px 0 rgba(37,99,235,0.39)' }}><Send size={18}/> Approve & Submit</button>
        </div>
      </div>

      {/* ── Case Summary Panel ── */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem', borderLeft: '4px solid #2563eb' }}>
        <div>
          <div className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Patient Name</div>
          <div style={{ fontWeight: '600', color: '#0f172a' }}>{caseSummary.patientName}</div>
        </div>
        <div>
          <div className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Age / Gender</div>
          <div style={{ fontWeight: '600', color: '#0f172a' }}>{caseSummary.age} yrs, {caseSummary.gender}</div>
        </div>
        <div>
          <div className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Insurance Provider</div>
          <div style={{ fontWeight: '600', color: '#0f172a' }}>{caseSummary.provider}</div>
        </div>
        <div>
          <div className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Upload Date</div>
          <div style={{ fontWeight: '600', color: '#0f172a' }}>{caseSummary.uploadDate}</div>
        </div>
      </div>

      {/* ── Main Split View ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '2rem' }}>
        
        {/* LEFT COLUMN: Document & Logs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Document Preview */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '600px' }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={18}/> Source Document</h3>
              <div style={{ fontSize: '0.75rem', color: '#64748b', padding: '4px 8px', backgroundColor: '#f1f5f9', borderRadius: '4px' }}>Click fields on right to highlight source</div>
            </div>
            <div style={{ flex: 1, backgroundColor: '#cbd5e1', position: 'relative', overflow: 'hidden' }}>
              {/* Fake Document UI */}
              <div style={{ width: '80%', height: '90%', margin: '5% auto', backgroundColor: '#fff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ width: '40%', height: '12px', backgroundColor: '#e2e8f0' }} />
                <div style={{ width: '60%', height: '24px', backgroundColor: '#e2e8f0', marginBottom: '2rem' }} />
                <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9' }} />
                <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9' }} />
                
                {/* Highlighted portion simulating traceability */}
                <div style={{ width: '90%', padding: '0.5rem', backgroundColor: '#fef9c3', border: '1px solid #fde047', borderRadius: '4px', marginTop: '1rem' }}>
                  <div style={{ width: '100%', height: '8px', backgroundColor: '#eab308', marginBottom: '8px', opacity: 0.5 }} />
                  <div style={{ width: '70%', height: '8px', backgroundColor: '#eab308', opacity: 0.5 }} />
                </div>

                <div style={{ width: '100%', height: '8px', backgroundColor: '#f1f5f9', marginTop: '1rem' }} />
                <div style={{ width: '80%', height: '8px', backgroundColor: '#f1f5f9' }} />
              </div>
            </div>
          </div>

          {/* Activity Log */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={18}/> Activity Log</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '7px', top: '10px', bottom: '10px', width: '2px', backgroundColor: '#e2e8f0', zIndex: 0 }} />
              {activityLog.map((log, i) => (
                <div key={i} style={{ display: 'flex', gap: '1rem', zIndex: 1, position: 'relative' }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#fff', border: '4px solid #cbd5e1', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <p style={{ fontSize: '0.875rem', color: '#334155' }}>{log.text}</p>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Extracted Data & Validation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* AI Validation Alerts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ padding: '1rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.5rem', display: 'flex', gap: '1rem' }}>
              <ShieldAlert size={20} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ color: '#991b1b', fontSize: '0.875rem', fontWeight: '600' }}>Missing Medical History</h4>
                <p style={{ color: '#dc2626', fontSize: '0.8125rem', marginTop: '0.25rem' }}>No prior surgeries listed. BlueCross requires medical history for this procedure code.</p>
              </div>
            </div>
            <div style={{ padding: '1rem', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '0.5rem', display: 'flex', gap: '1rem' }}>
              <ShieldCheck size={20} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h4 style={{ color: '#065f46', fontSize: '0.875rem', fontWeight: '600' }}>AI Suggestion</h4>
                <p style={{ color: '#059669', fontSize: '0.8125rem', marginTop: '0.25rem' }}>Adding "Emergency Admission" to notes will increase approval likelihood by 22%.</p>
              </div>
            </div>
          </div>

          {/* Clinical Data Section */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.5rem', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={18} color="#2563eb" />
              <h3 style={{ fontSize: '1.125rem', color: '#0f172a' }}>Clinical Extraction</h3>
            </div>
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div className="form-group mb-0">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label className="form-label" style={{ marginBottom: 0 }}>Diagnosis</label>
                  <ConfidenceBadge score={98} />
                </div>
                <input type="text" name="diagnosis" className="form-control" style={{ backgroundColor: '#f0f9ff', border: '1px solid #bae6fd', color: '#0369a1' }} value={formData.diagnosis} onChange={handleInputChange} />
              </div>

              <div className="form-group mb-0">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label className="form-label" style={{ marginBottom: 0 }}>Treatment Plan</label>
                  <ConfidenceBadge score={92} />
                </div>
                <textarea name="treatmentPlan" className="form-control" rows={2} style={{ backgroundColor: '#f0f9ff', border: '1px solid #bae6fd', color: '#0369a1' }} value={formData.treatmentPlan} onChange={handleInputChange} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="form-group mb-0">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <label className="form-label" style={{ marginBottom: 0 }}>Medicines</label>
                    <ConfidenceBadge score={74} />
                  </div>
                  <input type="text" name="medicines" className="form-control" style={{ backgroundColor: '#fffbeb', border: '1px solid #fde68a', color: '#92400e' }} value={formData.medicines} onChange={handleInputChange} />
                </div>
                <div className="form-group mb-0">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <label className="form-label" style={{ marginBottom: 0 }}>Est. Stay</label>
                    <ConfidenceBadge score={88} />
                  </div>
                  <input type="text" name="estimatedStay" className="form-control" style={{ backgroundColor: '#f0f9ff', border: '1px solid #bae6fd', color: '#0369a1' }} value={formData.estimatedStay} onChange={handleInputChange} />
                </div>
              </div>

            </div>
          </div>

          {/* Insurance Mapping Section */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.5rem', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={18} color="#8b5cf6" />
              <h3 style={{ fontSize: '1.125rem', color: '#0f172a' }}>Insurance Form Mapping</h3>
            </div>
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="form-group mb-0">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <label className="form-label" style={{ marginBottom: 0 }}>Policy Number</label>
                    <ConfidenceBadge score={99} />
                  </div>
                  <input type="text" name="policyNumber" className="form-control" style={{ backgroundColor: '#f0f9ff', border: '1px solid #bae6fd', color: '#0369a1' }} value={formData.policyNumber} onChange={handleInputChange} />
                </div>
                <div className="form-group mb-0">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <label className="form-label" style={{ marginBottom: 0 }}>Hospital Name</label>
                    <ConfidenceBadge score={99} />
                  </div>
                  <input type="text" name="hospitalName" className="form-control" style={{ backgroundColor: '#f0f9ff', border: '1px solid #bae6fd', color: '#0369a1' }} value={formData.hospitalName} onChange={handleInputChange} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="form-group mb-0">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <label className="form-label" style={{ marginBottom: 0 }}>Procedure Code</label>
                    <ConfidenceBadge score={65} />
                  </div>
                  <input type="text" name="procedureType" className="form-control" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b' }} value={formData.procedureType} onChange={handleInputChange} />
                </div>
                <div className="form-group mb-0">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <label className="form-label" style={{ marginBottom: 0 }}>Estimated Cost</label>
                    <ConfidenceBadge score={85} />
                  </div>
                  <input type="text" name="estimatedCost" className="form-control" style={{ backgroundColor: '#f0f9ff', border: '1px solid #bae6fd', color: '#0369a1' }} value={formData.estimatedCost} onChange={handleInputChange} />
                </div>
              </div>

            </div>
          </div>

          {/* Internal Comments */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MessageSquare size={18}/> Internal Notes</h3>
            <textarea className="form-control" rows={3} placeholder="Add comments for the billing team..." value={comments} onChange={e => setComments(e.target.value)} />
          </div>

        </div>
      </div>

      {/* ── Submission Confirmation Modal ── */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,23,42,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, backdropFilter: 'blur(4px)' }}>
          <div className="card fade-in" style={{ padding: '2rem', maxWidth: '500px', width: '90%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldCheck size={24} color="#10b981"/> Confirm Submission</h2>
              <button className="text-btn" onClick={() => setShowModal(false)}><X size={20}/></button>
            </div>
            <p style={{ color: '#475569', marginBottom: '1.5rem', lineHeight: '1.5' }}>
              You are about to submit the pre-authorization form for <strong>{caseSummary.patientName}</strong> to <strong>{caseSummary.provider}</strong>. Please ensure all AI-extracted data is verified.
            </p>
            <div style={{ padding: '1rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.5rem', marginBottom: '2rem', display: 'flex', gap: '0.75rem' }}>
              <AlertTriangle size={18} color="#dc2626" style={{ flexShrink: 0 }} />
              <p style={{ fontSize: '0.875rem', color: '#991b1b' }}>Warning: Procedure Code confidence is low (65%). Verify before submitting.</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel Review</button>
              <button className="btn btn-primary" onClick={confirmSubmit}><Send size={18}/> Confirm & Submit</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ReviewForms;
