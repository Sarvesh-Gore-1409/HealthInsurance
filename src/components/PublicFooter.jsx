import React from 'react';
import { Activity } from 'lucide-react';
import '../pages/LandingPage.css';

const PublicFooter = () => {
  return (
    <footer className="landing-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="nav-brand">
            <Activity size={24} color="var(--primary)" />
            <span className="brand-text">MedAuth AI</span>
          </div>
          <p>Automating healthcare administration so you can focus on saving lives.</p>
        </div>
        {[
          { title: 'Product', links: ['Features', 'Pricing', 'How It Works', 'Security'] },
          { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Contact'] },
          { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'HIPAA Compliance', 'Cookie Policy'] },
        ].map((col) => (
          <div key={col.title} className="footer-links">
            <h4>{col.title}</h4>
            {col.links.map(l => <a key={l} href="#">{l}</a>)}
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p>© 2026 MedAuth AI Systems. All rights reserved. Built with ♥ for healthcare.</p>
      </div>
    </footer>
  );
};

export default PublicFooter;
