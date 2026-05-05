import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import './LandingPage.css';

const Contact = () => {
  return (
    <div className="page-content" style={{ padding: '6rem 2rem 4rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="fade-in-up">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Contact Us</h1>
        <p className="hero-subtitle" style={{ maxWidth: '700px', margin: '0 auto' }}>
          Have questions about MedAuth AI or want to request a custom enterprise demonstration? Our team is here to help.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
        {/* Contact Info */}
        <div>
          <h2 style={{ marginBottom: '2rem' }}>Get in Touch</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', borderRadius: '0.5rem', color: 'var(--primary)' }}>
                <Mail size={24} />
              </div>
              <div>
                <h3 style={{ marginBottom: '0.5rem' }}>Email Us</h3>
                <p className="text-muted">For general inquiries and support.</p>
                <p style={{ fontWeight: '500', marginTop: '0.25rem' }}>hello@medauth.ai</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', borderRadius: '0.5rem', color: 'var(--primary)' }}>
                <Phone size={24} />
              </div>
              <div>
                <h3 style={{ marginBottom: '0.5rem' }}>Call Us</h3>
                <p className="text-muted">Mon-Fri from 8am to 5pm EST.</p>
                <p style={{ fontWeight: '500', marginTop: '0.25rem' }}>+1 (800) 555-0199</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
              <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', borderRadius: '0.5rem', color: 'var(--primary)' }}>
                <MapPin size={24} />
              </div>
              <div>
                <h3 style={{ marginBottom: '0.5rem' }}>Headquarters</h3>
                <p className="text-muted">100 Healthcare Blvd, Suite 400<br/>Boston, MA 02110</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card" style={{ padding: '2.5rem' }}>
          <form>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" placeholder="Dr. Jane Smith" required />
            </div>
            
            <div className="form-group">
              <label className="form-label">Work Email</label>
              <input type="email" className="form-control" placeholder="jane@hospital.org" required />
            </div>

            <div className="form-group">
              <label className="form-label">Hospital / Organization</label>
              <input type="text" className="form-control" placeholder="City General Hospital" />
            </div>

            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows="5" placeholder="How can we help you?" required></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
