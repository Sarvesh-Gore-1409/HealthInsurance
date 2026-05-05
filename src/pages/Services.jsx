import React from 'react';
import { Zap, FileText, Server, BarChart3 } from 'lucide-react';
import './LandingPage.css';

const Services = () => {
  const servicesList = [
    {
      icon: <FileText size={32} />,
      title: "AI-Powered Document Processing",
      desc: "Automatically extract critical patient information, diagnosis codes, and treatment plans from unstructured clinical notes and PDFs with 99% accuracy.",
      color: "#2563eb"
    },
    {
      icon: <Zap size={32} />,
      title: "Insurance Form Automation",
      desc: "Map extracted data directly into complex insurance pre-authorization templates for all major providers, completely eliminating manual data entry.",
      color: "#7c3aed"
    },
    {
      icon: <Server size={32} />,
      title: "Hospital System Integration",
      desc: "Seamlessly connect with Epic, Cerner, and other major EHR systems to pull patient histories and push approved authorizations back into the workflow.",
      color: "#059669"
    },
    {
      icon: <BarChart3 size={32} />,
      title: "Analytics & Reporting",
      desc: "Track authorization approval rates, identify common reasons for rejection, and measure staff time saved with our comprehensive analytics dashboard.",
      color: "#d97706"
    }
  ];

  return (
    <div className="page-content" style={{ padding: '6rem 2rem 4rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="fade-in-up">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Services</h1>
        <p className="hero-subtitle" style={{ maxWidth: '700px', margin: '0 auto' }}>
          Comprehensive AI solutions designed specifically to eliminate the administrative burden of healthcare pre-authorizations.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {servicesList.map((service, idx) => (
          <div key={idx} className="card tilt-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '2.5rem' }}>
            <div style={{ 
              backgroundColor: `${service.color}15`, 
              color: service.color,
              padding: '1rem',
              borderRadius: '1rem',
              marginBottom: '1.5rem'
            }}>
              {service.icon}
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
            <p className="text-muted" style={{ lineHeight: '1.6' }}>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
