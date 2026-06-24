import React from 'react';
import './Hero.css';
import heroImage from '../../assets/hero_education.png';
import { FaArrowRight, FaGraduationCap, FaAward } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="hero section-padding">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <div className="badge">
            <span className="badge-dot"></span>
            Govt. Approved ISO Certified
          </div>
          <h1 className="heading-xl hero-title">
            Genius <span className="text-gradient">Computer</span> & Tuition Classes
          </h1>
          <p className="hero-description">
            Your bright future starts here! We offer comprehensive computer courses, Std. 1 to 12 Tuitions, and Spoken English classes with weekly tests.
          </p>
          <div className="hero-buttons">
            <a href="#courses" className="btn btn-primary">
              View Courses <FaArrowRight style={{ marginLeft: '8px' }} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Us
            </a>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <h3 className="text-gradient">10+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3 className="text-gradient">ISO</h3>
              <p>Certified</p>
            </div>
            <div className="stat-item">
              <h3 className="text-gradient">100%</h3>
              <p>Practical</p>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="glass-panel image-glass">
            <img src={heroImage} alt="Students learning in a modern computer lab" className="hero-image" />
            
            {/* Decorative elements */}
            <div className="floating-card card-1 glass">
              <span className="icon"><FaGraduationCap style={{color: 'var(--accent-primary)'}} /></span>
              <div>
                <h4>Std 1 to 12</h4>
                <p>Tuition Available</p>
              </div>
            </div>
            <div className="floating-card card-2 glass">
              <span className="icon"><FaAward style={{color: 'var(--accent-tertiary)'}} /></span>
              <div>
                <h4>Certified</h4>
                <p>Govt. Jobs CCC</p>
              </div>
            </div>
          </div>
          <div className="glow-circle circle-1"></div>
          <div className="glow-circle circle-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
