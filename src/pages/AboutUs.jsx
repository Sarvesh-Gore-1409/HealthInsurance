import React from 'react';
import { ShieldCheck, HeartPulse, BrainCircuit } from 'lucide-react';
import './LandingPage.css';

const AboutUs = () => {
  return (
    <div className="page-content" style={{ padding: '6rem 2rem 4rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="fade-in-up">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>About MedAuth AI</h1>
        <p className="hero-subtitle" style={{ maxWidth: '800px', margin: '0 auto' }}>
          We are on a mission to give doctors their time back by automating the most painful part of healthcare administration.
        </p>
      </div>

      <div className="card" style={{ padding: '3rem', marginBottom: '3rem' }}>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>The Problem</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1rem', color: 'var(--text-main)' }}>
          Every year, healthcare professionals spend millions of hours filling out complex, repetitive insurance pre-authorization forms. This administrative burden leads to physician burnout, delays in critical patient care, and costly errors that result in rejected claims.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
          We realized that while medicine had advanced into the 21st century, healthcare administration was still stuck in the era of fax machines and manual data entry.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <BrainCircuit size={40} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
          <h3>Our Vision</h3>
          <p className="text-muted mt-2">A healthcare system where technology handles the paperwork instantly, seamlessly, and invisibly.</p>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <HeartPulse size={40} color="#ef4444" style={{ margin: '0 auto 1rem' }} />
          <h3>Patient-First</h3>
          <p className="text-muted mt-2">Faster approvals mean faster treatments. We measure our success by the patient outcomes we accelerate.</p>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <ShieldCheck size={40} color="#10b981" style={{ margin: '0 auto 1rem' }} />
          <h3>Clinical Accuracy</h3>
          <p className="text-muted mt-2">Built alongside practicing physicians to ensure our AI models meet the highest clinical standards.</p>
        </div>
      </div>

      <div className="card" style={{ padding: '3rem', textAlign: 'center', backgroundColor: 'var(--primary-light)' }}>
        <h2>Join Our Mission</h2>
        <p className="text-muted" style={{ margin: '1rem auto 2rem', maxWidth: '600px' }}>
          We're a team of doctors, AI researchers, and engineers working together to fix healthcare administration.
        </p>
        <button className="btn btn-primary btn-lg">View Open Positions</button>
      </div>
    </div>
  );
};

export default AboutUs;
