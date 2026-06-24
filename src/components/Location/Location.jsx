import React from 'react';
import './Location.css';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';

const Location = () => {
  return (
    <section id="location" className="location section-padding">
      <div className="container">
        <div className="section-header text-center animate-fade-in">
          <h2 className="heading-lg">Find <span className="text-gradient">Us</span></h2>
          <p className="section-description">
            Visit our institute for inquiries, admissions, and demo classes.
          </p>
        </div>

        <div className="location-wrapper">
          <div className="map-container glass">
            {/* Embedded Google Map (Generic location for Jetpur, Gujarat as per pamphlet) */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118258.85764020131!2d70.55132515000001!3d21.755498850000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395818987b7a2d45%3A0xf6f32e921d200388!2sJetpur%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(80%)' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Institute Location Map"
            ></iframe>
          </div>

          <div className="location-info">
            <div className="info-header">
              <FaMapMarkerAlt className="info-icon" />
              <h3>Shop No. 33/34, First Floor, Radhe Mall, M.G. Road - Jetpur</h3>
            </div>

            <div className="info-cards-grid">
              <div className="info-card glass">
                <FaPhoneAlt className="card-icon" />
                <h4>Call Us</h4>
                <p>Mo. 95372 26522</p>
              </div>
              
              <div className="info-card glass">
                <FaEnvelope className="card-icon" />
                <h4>Email Us</h4>
                <p>info@geniusclasses.com</p>
              </div>

              <div className="info-card glass">
                <FaClock className="card-icon" />
                <h4>Opening Hours</h4>
                <p>Mon-Sat: 8:00 AM - 8:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
              
              <div className="info-card glass">
                <FaMapMarkerAlt className="card-icon" />
                <h4>Directions</h4>
                <p>Located centrally in Jetpur, easily accessible via public transport.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
