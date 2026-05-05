import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, AlertCircle } from 'lucide-react';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'doctor'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email: formData.email,
        password: formData.password
      });

      // Store user info and token
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      // Redirect based on role
      // In a real app, the backend should verify the role matches the user's role
      const userRole = res.data.user.role || formData.role;
      
      switch(userRole) {
        case 'patient': navigate('/dashboard'); break;
        case 'doctor': navigate('/dashboard'); break;
        case 'staff': navigate('/dashboard'); break;
        case 'admin': navigate('/dashboard'); break;
        default: navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: '#f8fafc', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2rem', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Activity size={40} color="var(--primary)" style={{ margin: '0 auto' }} />
          <h1 style={{ fontSize: '1.5rem', marginTop: '1rem', fontWeight: '700', color: '#1e293b' }}>Welcome Back</h1>
          <p className="text-muted">Sign in to MedAuth AI</p>
        </div>

        {error && (
          <div style={{ 
            padding: '0.75rem 1rem', 
            borderRadius: '0.5rem', 
            marginBottom: '1.5rem', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            backgroundColor: '#fef2f2',
            color: '#dc2626',
            border: '1px solid #f87171'
          }}>
            <AlertCircle size={18} />
            <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              name="email"
              type="email" 
              className="form-control" 
              required 
              placeholder="dr.smith@hospital.com" 
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Role</label>
            <select 
              name="role"
              className="form-control" 
              required
              value={formData.role}
              onChange={handleChange}
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="staff">Administrative Staff</option>
              <option value="admin">System Admin</option>
            </select>
          </div>
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label className="form-label">Password</label>
              <a href="#" className="text-sm" style={{ color: 'var(--primary)' }}>Forgot Password?</a>
            </div>
            <input 
              name="password"
              type="password" 
              className="form-control" 
              required 
              placeholder="••••••••" 
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem', height: '2.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem' }} className="text-muted">
          Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); navigate('/register'); }} style={{ color: 'var(--primary)', fontWeight: '500' }}>Register here</a>
        </p>
        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem' }} className="text-muted">
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }} style={{ color: 'var(--text-muted)' }}>← Back to Home</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
