import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadFile } from '../api';
import { 
  UploadCloud, FileText, FileImage, FileCode, CheckCircle2, 
  AlertCircle, X, Eye, Settings2, ShieldCheck, Tag, Loader2, Sparkles
} from 'lucide-react';
import './UploadCase.css';

const UploadCase = () => {
  const navigate = useNavigate();
  
  // States
  const [files, setFiles] = useState([]);
  const [patientData, setPatientData] = useState({
    name: '', age: '', gender: '', provider: '', policy: '', docType: 'Clinical Notes', tag: 'routine'
  });
  const [advanced, setAdvanced] = useState({ autoMap: true, riskAnalysis: false });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, uploading, processing, success, error
  const [progressMsg, setProgressMsg] = useState('');
  
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(Array.from(e.dataTransfer.files));
  };
  const handleFileChange = (e) => handleFiles(Array.from(e.target.files));

  const handleFiles = (newFiles) => {
    const validExtensions = ['pdf', 'png', 'jpg', 'jpeg', 'txt'];
    const processedFiles = newFiles.map(file => {
      const ext = file.name.split('.').pop().toLowerCase();
      if (!validExtensions.includes(ext)) {
        return { file, error: 'Invalid file format. Only PDF, JPG, PNG, TXT allowed.' };
      }
      if (file.size > 10 * 1024 * 1024) {
        return { file, error: 'File exceeds 10MB limit.' };
      }
      return { file, progress: 100, error: null };
    });
    setFiles(prev => [...prev, ...processedFiles]);
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const simulateProcessing = async () => {
    if (files.length === 0 || !consent) return;
    setStatus('uploading');
    setProgressMsg('Uploading documents securely...');
    
    try {
      const validFileObj = files.find(f => !f.error);
      if (!validFileObj) throw new Error("No valid file found to upload.");

      setStatus('processing');
      setProgressMsg('Extracting medical data via AI...');
      
      // Call the actual backend API
      const response = await uploadFile(validFileObj.file);
      
      setProgressMsg('Data extracted successfully!');
      setStatus('success');
      
      // We could navigate to a specific case, but for now we go to the forms page
      setTimeout(() => navigate('/dashboard/forms'), 1500);
    } catch (error) {
      console.error("Upload error:", error);
      setStatus('error');
      setProgressMsg(error.response?.data?.error || error.message || 'Could not connect to AI engine.');
    }
  };

  const getFileIcon = (fileName) => {
    const ext = fileName.split('.').pop().toLowerCase();
    if (ext === 'pdf') return <FileText size={24} color="#ef4444" />;
    if (['png', 'jpg', 'jpeg'].includes(ext)) return <FileImage size={24} color="#3b82f6" />;
    return <FileCode size={24} color="#64748b" />;
  };

  return (
    <div className="fade-in" style={{ padding: '0 0 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Upload Patient Case</h1>
        <p className="text-muted">Upload patient documents securely for automatic AI data extraction and insurance form generation.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
        
        {/* LEFT COLUMN: Upload & Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Drag & Drop Area */}
          <div className="card" style={{ padding: '2.5rem', textAlign: 'center', border: '2px dashed #cbd5e1', backgroundColor: '#f8fafc', transition: 'all 0.2s ease' }}
            onDragOver={handleDragOver} onDrop={handleDrop}>
            <UploadCloud size={48} color="#94a3b8" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Drag & Drop files here</h3>
            <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>Supports PDF, JPG, PNG, TXT (Max 10MB)</p>
            <input type="file" multiple id="file-upload" style={{ display: 'none' }} onChange={handleFileChange} accept=".pdf,.png,.jpg,.jpeg,.txt" />
            <label htmlFor="file-upload" className="btn btn-primary" style={{ cursor: 'pointer' }}>Browse Files</label>
          </div>

          {/* File List / Validation */}
          {files.length > 0 && (
            <div className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Attached Documents ({files.length})</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {files.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: f.error ? '#fef2f2' : '#f1f5f9', borderRadius: '0.5rem', border: f.error ? '1px solid #fecaca' : '1px solid transparent' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      {getFileIcon(f.file.name)}
                      <div>
                        <p style={{ fontSize: '0.875rem', fontWeight: '500', color: f.error ? '#991b1b' : '#0f172a' }}>{f.file.name}</p>
                        <p style={{ fontSize: '0.75rem', color: f.error ? '#dc2626' : '#64748b' }}>
                          {f.error || `${(f.file.size / 1024 / 1024).toFixed(2)} MB`}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {!f.error && <button className="text-btn p-1"><Eye size={16} color="#64748b" /></button>}
                      <button className="text-btn p-1" onClick={() => removeFile(i)}><X size={16} color="#ef4444" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Document Preview Placeholder */}
          {files.filter(f => !f.error).length > 0 && (
            <div className="card" style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Eye size={18} /> Document Preview
              </h3>
              <div style={{ backgroundColor: '#e2e8f0', flex: 1, borderRadius: '0.5rem', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
                [PDF/Image Viewer Active]
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Metadata & Settings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>Patient Information</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group mb-0">
                <label className="form-label">Patient Name</label>
                <input type="text" className="form-control" placeholder="E.g. John Doe" value={patientData.name} onChange={e => setPatientData({...patientData, name: e.target.value})} />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group mb-0">
                  <label className="form-label">Age</label>
                  <input type="number" className="form-control" placeholder="Years" value={patientData.age} onChange={e => setPatientData({...patientData, age: e.target.value})} />
                </div>
                <div className="form-group mb-0">
                  <label className="form-label">Gender</label>
                  <select className="form-control" value={patientData.gender} onChange={e => setPatientData({...patientData, gender: e.target.value})}>
                    <option value="">Select...</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group mb-0">
                <label className="form-label">Insurance Provider</label>
                <select className="form-control" value={patientData.provider} onChange={e => setPatientData({...patientData, provider: e.target.value})}>
                  <option value="">Select provider...</option>
                  <option value="BlueCross">BlueCross BlueShield</option>
                  <option value="Aetna">Aetna</option>
                  <option value="Medicare">Medicare</option>
                  <option value="Cigna">Cigna</option>
                </select>
              </div>

              <div className="form-group mb-0">
                <label className="form-label">Policy Number (Optional)</label>
                <input type="text" className="form-control" placeholder="ABC123456789" value={patientData.policy} onChange={e => setPatientData({...patientData, policy: e.target.value})} />
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Tag size={18} /> Processing Metadata
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group mb-0">
                <label className="form-label">Document Type</label>
                <select className="form-control" value={patientData.docType} onChange={e => setPatientData({...patientData, docType: e.target.value})}>
                  <option value="Clinical Notes">Clinical Notes</option>
                  <option value="Discharge Summary">Discharge Summary</option>
                  <option value="Lab Report">Lab Report</option>
                  <option value="Prescription">Prescription</option>
                </select>
              </div>

              <div className="form-group mb-0">
                <label className="form-label">Case Priority Tag</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {['routine', 'urgent', 'surgery'].map(tag => (
                    <button key={tag} type="button" 
                      onClick={() => setPatientData({...patientData, tag})}
                      style={{ 
                        padding: '4px 12px', borderRadius: '16px', fontSize: '12px', textTransform: 'capitalize', fontWeight: '500',
                        border: patientData.tag === tag ? '1px solid var(--primary)' : '1px solid #cbd5e1',
                        backgroundColor: patientData.tag === tag ? 'var(--primary-light)' : '#fff',
                        color: patientData.tag === tag ? 'var(--primary)' : '#64748b'
                      }}>
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Settings2 size={18} /> Advanced Settings
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={advanced.autoMap} onChange={e => setAdvanced({...advanced, autoMap: e.target.checked})} />
                Enable automatic insurance form mapping
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={advanced.riskAnalysis} onChange={e => setAdvanced({...advanced, riskAnalysis: e.target.checked})} />
                Run AI rejection risk analysis
              </label>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer', marginTop: '1rem', padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '0.5rem', border: '1px solid #bbf7d0', color: '#065f46' }}>
                <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ marginTop: '3px' }} />
                <span><ShieldCheck size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }}/> I confirm patient authorization to process this data securely under HIPAA compliance.</span>
              </label>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: 'auto' }}>
            {status !== 'idle' && status !== 'error' && (
              <div style={{ padding: '1rem', backgroundColor: '#eff6ff', borderRadius: '0.5rem', border: '1px solid #bfdbfe', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {status === 'success' ? <CheckCircle2 size={24} color="#10b981" /> : <Loader2 size={24} color="#2563eb" className="spin" />}
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#1e40af' }}>
                    {status === 'success' ? 'Processing Complete!' : 'Processing Case'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#3b82f6' }}>{progressMsg}</div>
                </div>
              </div>
            )}
            
            {status === 'error' && (
              <div style={{ padding: '1rem', backgroundColor: '#fef2f2', borderRadius: '0.5rem', border: '1px solid #fecaca', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <AlertCircle size={24} color="#ef4444" />
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#991b1b' }}>Upload Failed</div>
                  <div style={{ fontSize: '0.75rem', color: '#dc2626' }}>Could not connect to AI engine. Please retry.</div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => {setFiles([]); setStatus('idle'); setConsent(false);}} disabled={status === 'uploading' || status === 'processing'}>Reset</button>
              <button className="btn btn-secondary" style={{ flex: 1 }} disabled={status === 'uploading' || status === 'processing'}>Save Draft</button>
              <button className="btn btn-primary" style={{ flex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }} onClick={simulateProcessing} disabled={files.length === 0 || !consent || status === 'uploading' || status === 'processing'}>
                {status === 'uploading' || status === 'processing' ? 'Processing...' : <><Sparkles size={18}/> Upload & Process</>}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UploadCase;
