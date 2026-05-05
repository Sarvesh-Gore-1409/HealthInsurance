import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck, Zap, FileText, Activity, Server,
  ChevronRight, CheckCircle2, Brain, Lock, BarChart3, ArrowRight
} from 'lucide-react';
import './LandingPage.css';

/* ─────────────────── 3D Tilt Card ─────────────────── */
const TiltCard = ({ children, className = '' }) => {
  const ref = useRef(null);
  const handleMove = (e) => {
    const card = ref.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale(1.04)`;
  };
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale(1)';
  };
  return (
    <div ref={ref} className={`tilt-card ${className}`} onMouseMove={handleMove} onMouseLeave={handleLeave}>
      {children}
    </div>
  );
};

/* ─────────────────── Floating Orb ─────────────────── */
const FloatingOrbs = () => (
  <div className="orbs-container" aria-hidden="true">
    <div className="orb orb-1" />
    <div className="orb orb-2" />
    <div className="orb orb-3" />
  </div>
);

/* ─────────────────── Removed 3D Dashboard Mock CSS ─────────────────── */

/* ─────────────────── Main Page ─────────────────── */
const LandingPage = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const features = [
    { icon: <Zap size={26} />, title: 'AI Data Extraction', desc: 'Instantly extract patient data from PDFs, clinical notes, and unstructured text using state-of-the-art LLMs.', color: '#2563eb' },
    { icon: <FileText size={26} />, title: 'Auto Form Filling', desc: 'Intelligently map extracted data to insurance forms—zero manual typing required.', color: '#7c3aed' },
    { icon: <ShieldCheck size={26} />, title: 'Multi-Insurance Support', desc: 'Built-in rule engines for BlueCross, Aetna, Cigna, Medicare, and 20+ more providers.', color: '#0891b2' },
    { icon: <Lock size={26} />, title: 'HIPAA Secure', desc: 'End-to-end encryption, audit logs, and role-based access control baked in from day one.', color: '#059669' },
    { icon: <Brain size={26} />, title: 'Confidence Scoring', desc: 'Each AI-filled field shows a confidence score so doctors instantly know what to verify.', color: '#dc2626' },
    { icon: <Server size={26} />, title: 'EHR Integration', desc: 'Connect directly to Epic, Cerner, and other EHR systems for seamless data pull.', color: '#d97706' },
  ];

  const steps = [
    { n: '01', title: 'Upload Case', desc: 'Drag & drop patient documents or pull directly from your EHR system.', icon: <FileText size={28} /> },
    { n: '02', title: 'AI Extracts', desc: 'Our model reads, understands, and structures every relevant medical field.', icon: <Brain size={28} /> },
    { n: '03', title: 'Forms Auto-Filled', desc: "Data is mapped to your insurance carrier's specific form templates.", icon: <Zap size={28} /> },
    { n: '04', title: 'Review & Submit', desc: 'Doctor reviews, edits if needed, and submits with a single click.', icon: <CheckCircle2 size={28} /> },
  ];

  return (
    <div className="landing-page">
      {/* Navbar handled by PublicLayout */}

      {/* ── Hero ── */}
      <section className="hero-section">
        <FloatingOrbs />
        <div className="hero-grid">
          <div className="hero-content fade-in-up">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              Powered by Advanced AI
            </div>
            <h1>
              Pre-Authorization,<br />
              <span className="gradient-text">Done in Minutes.</span>
            </h1>
            <p className="hero-subtitle">
              MedAuth AI extracts patient data, auto-fills insurance forms, and gets approvals
              faster — so your team can focus entirely on patient care.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg glow-btn" onClick={() => navigate('/register')}>
                Start Free Trial <ChevronRight size={20} />
              </button>
              <button className="btn btn-glass btn-lg">
                ▷ Watch Demo
              </button>
            </div>
            <div className="hero-trust">
              <span>Trusted by</span>
              {['City General', 'MedPlus', 'Apollo Clinics', 'CareBridge'].map(h => (
                <span key={h} className="trust-badge">{h}</span>
              ))}
            </div>
          </div>

          {/* 3D Dashboard Image */}
          <div className="hero-visual-col">
            <div className="glow-ring" />
            <img src="/hero-dashboard.png" alt="AI Dashboard" className="hero-dashboard-img" />
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="features-section">
        <div className="section-header">
          <div className="section-eyebrow">Everything You Need</div>
          <h2>Intelligent Features for Healthcare Teams</h2>
          <p>Built with clinicians, coded for compliance, designed to delight.</p>
        </div>
        <div className="features-grid-6">
          {features.map((f, i) => (
            <TiltCard key={i} className="feature-card-3d">
              <div className="feature-glow" style={{ background: f.color }} />
              <div className="feature-icon-3d" style={{ background: `${f.color}18`, color: f.color }}>
                {f.icon}
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <div className="feature-arrow" style={{ color: f.color }}>
                <ArrowRight size={18} />
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="hiw-section">
        <div className="hiw-bg-grid" aria-hidden="true" />
        <div className="section-header light">
          <div className="section-eyebrow light-eyebrow">Simple Process</div>
          <h2 style={{ color: '#fff' }}>From Upload to Approval</h2>
          <p style={{ color: '#94a3b8' }}>Four seamless steps — no training needed.</p>
        </div>
        <div className="hiw-cards">
          {steps.map((s, i) => (
            <div key={i} className="hiw-card" style={{ '--delay': `${i * 0.15}s` }}>
              <div className="hiw-step-num">{s.n}</div>
              <div className="hiw-icon-wrap">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              {i < steps.length - 1 && <div className="hiw-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats / Benefits ── */}
      <section className="stats-section">
        <div className="stats-grid">
          {[
            { value: '85%', label: 'Reduction in processing time', color: '#2563eb' },
            { value: '99%', label: 'Form mapping accuracy', color: '#7c3aed' },
            { value: '3 min', label: 'Average submission time', color: '#059669' },
            { value: '0', label: 'HIPAA violations on record', color: '#dc2626' },
          ].map((s, i) => (
            <TiltCard key={i} className="stat-card-3d">
              <div className="stat-value-3d" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-label-3d">{s.label}</div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="pricing-section">
        <div className="section-header">
          <div className="section-eyebrow">Pricing</div>
          <h2>Simple, Transparent Plans</h2>
          <p>No surprises. Cancel anytime.</p>
        </div>
        <div className="pricing-grid-3d">
          {[
            { name: 'Small Clinic', price: '$199', period: '/mo', features: ['Up to 100 submissions/mo', 'Basic AI Extraction', 'Standard Support', '1 Doctor Account'], cta: 'Start Free Trial', featured: false },
            { name: 'Hospital', price: '$499', period: '/mo', features: ['Up to 1,000 submissions/mo', 'Advanced AI & Confidence Scoring', 'Priority 24/7 Support', 'Up to 10 Doctor Accounts'], cta: 'Start Free Trial', featured: true },
            { name: 'Enterprise', price: 'Custom', period: '', features: ['Unlimited submissions', 'Custom EHR Integrations', 'Dedicated Success Manager', 'Unlimited Accounts'], cta: 'Contact Sales', featured: false },
          ].map((p, i) => (
            <TiltCard key={i} className={`pricing-card-3d ${p.featured ? 'pricing-featured' : ''}`}>
              {p.featured && <div className="pricing-ribbon">Most Popular</div>}
              <h3>{p.name}</h3>
              <div className="price-display">
                <span className="price-num">{p.price}</span>
                <span className="price-per">{p.period}</span>
              </div>
              <ul>
                {p.features.map((f, j) => (
                  <li key={j}><CheckCircle2 size={16} className="text-success" /> {f}</li>
                ))}
              </ul>
              <button className={`btn w-full mt-6 ${p.featured ? 'btn-primary glow-btn' : 'btn-secondary'}`}
                onClick={() => navigate('/register')}>
                {p.cta}
              </button>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cta-banner">
        <FloatingOrbs />
        <div className="cta-content">
          <h2>Ready to cut your authorization time by 85%?</h2>
          <p>Join thousands of healthcare professionals already using MedAuth AI.</p>
          <button className="btn btn-primary btn-lg glow-btn" onClick={() => navigate('/register')}>
            Get Started Free <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* Footer handled by PublicLayout */}
    </div>
  );
};

export default LandingPage;
