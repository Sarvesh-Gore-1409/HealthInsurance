import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';
import '../pages/LandingPage.css'; // Reuse existing styles

const PublicNavbar = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-brand" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
        <Activity size={28} color="var(--primary)" />
        <span className="brand-text">MedAuth AI</span>
      </div>
      <div className="nav-links">
        <NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink>
        <NavLink to="/services" className={({isActive}) => isActive ? 'active' : ''}>Services</NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''}>About Us</NavLink>
        <NavLink to="/contact" className={({isActive}) => isActive ? 'active' : ''}>Contact</NavLink>
      </div>
      <div className="nav-actions">
        <button className="text-btn" onClick={() => navigate('/login')}>Login</button>
        <button className="btn btn-primary" onClick={() => navigate('/register')}>Register</button>
      </div>
    </nav>
  );
};

export default PublicNavbar;
