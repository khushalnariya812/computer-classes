import React from 'react';
import './Features.css';
import { FaChalkboardTeacher, FaClipboardCheck, FaCertificate, FaUserTie } from 'react-icons/fa';

const featuresData = [
  {
    id: 1,
    title: 'Experienced Faculty',
    description: 'Learn from highly experienced teachers who simplify complex topics.',
    icon: <FaChalkboardTeacher />,
  },
  {
    id: 2,
    title: 'Weekly Tests',
    description: 'Regular assessments to track progress and ensure better understanding.',
    icon: <FaClipboardCheck />,
  },
  {
    id: 3,
    title: 'ISO Certified Center',
    description: 'Government approved ISO certified courses for maximum credibility.',
    icon: <FaCertificate />,
  },
  {
    id: 4,
    title: 'Govt. Job Preparation',
    description: 'Special CCC courses designed for government job aspirants.',
    icon: <FaUserTie />,
  }
];

const Features = () => {
  return (
    <section id="features" className="features section-padding">
      <div className="container">
        <div className="features-wrapper">
          <div className="features-content">
            <h2 className="heading-lg">Why Choose <span className="text-gradient">Genius Classes?</span></h2>
            <p className="features-description">
              We provide high-quality education, focusing on conceptual clarity and practical knowledge to ensure our students excel in their careers.
            </p>
            
            <div className="features-list">
              {featuresData.map((feature) => (
                <div key={feature.id} className="feature-item glass">
                  <div className="feature-icon">
                    {feature.icon}
                  </div>
                  <div className="feature-text">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="features-visual">
            <div className="visual-card glass">
               <div className="visual-content">
                 <div className="visual-icon-large">
                   <FaCertificate style={{ color: 'var(--accent-primary)', fontSize: '4rem' }} />
                 </div>
                 <h3 style={{ marginTop: '1rem', fontSize: '1.5rem', color: 'var(--text-main)' }}>ISO 9001:2015</h3>
                 <p style={{ color: 'var(--text-muted)' }}>Certified Institution</p>
                 <div className="feature-highlights">
                   <span className="highlight-tag">Govt. Approved</span>
                   <span className="highlight-tag">Best Faculty</span>
                   <span className="highlight-tag">10+ Years Exp</span>
                 </div>
               </div>
            </div>
            
            <div className="glow-circle feature-circle"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
