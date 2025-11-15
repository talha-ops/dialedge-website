import React from 'react';
import FooterSection from './sections/FooterSection';
import './DialerTermination.css';

const DialerTermination = () => {
  return (
    <div className="dialer-page">
      {/* Hero Section */}
      <section className="dialer-hero">
        <div className="dialer-hero-container">
          <h1 className="dialer-hero-title">Dialer Termination Services by Dial Edge Telecom</h1>
          <p className="dialer-hero-subtitle">
            At Dial Edge Telecom, we specialize in high-performance Dialer Termination Services tailored to meet the demanding needs of call centers, telemarketing firms, and enterprise-level outbound communication systems.
          </p>
          <button className="dialer-cta-button">
            Get Started
          </button>
        </div>
      </section>

      {/* Welcome Section with Image */}
      <section className="dialer-welcome">
        <div className="dialer-container">
          <div className="dialer-welcome-grid">
            <div className="dialer-welcome-content">
              <div className="dialer-section-label">About Our Company</div>
              <h2 className="dialer-welcome-title">
                Why Choose Dial Edge Telecom?
              </h2>
              <p className="dialer-welcome-tagline">
                Expertise. Reach. Support.
              </p>
              <p className="dialer-welcome-text">
                With years of experience in global voice services, our team works as your strategic partner—ensuring you stay connected, competitive, and compliant.
              </p>
              <p className="dialer-welcome-text">
                Whether you're a service provider, call center, enterprise, or application developer, Dial Edge Telecom delivers inbound origination services you can depend on.
              </p>
              <button className="dialer-discover-button">
                Discover More
              </button>
            </div>
            <div className="dialer-welcome-image">
              <img 
                src="/images/dialer-welcome.jpg" 
                alt="Dialer Termination Services"
                className="dialer-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="dialer-offer">
        <div className="dialer-container">
          <div className="dialer-offer-header">
            <div className="dialer-section-label">What We Offer</div>
            <h2 className="dialer-offer-title">What We Offer:</h2>
          </div>
          <div className="dialer-offer-grid">
            <div className="dialer-offer-card">
              <div className="dialer-offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <h3 className="dialer-offer-card-title">High ASR (Answer-Seizure Ratio)</h3>
              <p className="dialer-offer-card-description">
                Achieve better call connection rates with our reliable, high-quality routes.
              </p>
            </div>

            <div className="dialer-offer-card">
              <div className="dialer-offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h3 className="dialer-offer-card-title">Low PDD (Post-Dial Delay)</h3>
              <p className="dialer-offer-card-description">
                Enjoy near-instant call connection with minimal delay – critical for high-volume campaigns.
              </p>
            </div>

            <div className="dialer-offer-card">
              <div className="dialer-offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3 className="dialer-offer-card-title">Global Coverage (A-Z Termination)</h3>
              <p className="dialer-offer-card-description">
                We offer competitive, high-quality termination across all international destinations.
              </p>
            </div>

            <div className="dialer-offer-card">
              <div className="dialer-offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
              <h3 className="dialer-offer-card-title">Scalability & Redundancy</h3>
              <p className="dialer-offer-card-description">
                Whether you're running 10 or 10,000 concurrent calls, our infrastructure scales with your business.
              </p>
            </div>

            <div className="dialer-offer-card">
              <div className="dialer-offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="dialer-offer-card-title">Anti-block Routes</h3>
              <p className="dialer-offer-card-description">
                We provide CLI and Non-CLI routes optimized to avoid carrier-level blocking for certain regions.
              </p>
            </div>

            <div className="dialer-offer-card">
              <div className="dialer-offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h3 className="dialer-offer-card-title">24/7 NOC Support</h3>
              <p className="dialer-offer-card-description">
                Our expert technical team is available around the clock to keep your traffic flowing smoothly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section with Image */}
      <section className="dialer-additional">
        <div className="dialer-container">
          <div className="dialer-additional-grid">
            <div className="dialer-additional-image">
              <img 
                src="/images/dialer-additional.jpg" 
                alt="Dialer Infrastructure"
                className="dialer-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop';
                }}
              />
            </div>
            <div className="dialer-additional-content">
              <h2 className="dialer-additional-title">Enterprise-Grade Infrastructure</h2>
              <p className="dialer-additional-text">
                At Dial Edge Telecom, we specialize in high-quality Inbound Origination Services designed to provide crystal-clear voice connectivity from anywhere in the world. With a robust and scalable telecom infrastructure, we ensure your business is always reachable, reliable, and ready to grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="dialer-stats">
        <div className="dialer-container">
          <div className="dialer-stats-content">
            <div className="dialer-stats-grid">
              <div className="dialer-stat-item">
                <div className="dialer-stat-number">High</div>
                <div className="dialer-stat-label">ASR</div>
              </div>
              <div className="dialer-stat-item">
                <div className="dialer-stat-number">Low</div>
                <div className="dialer-stat-label">PDD</div>
              </div>
              <div className="dialer-stat-item">
                <div className="dialer-stat-number">A-Z</div>
                <div className="dialer-stat-label">Coverage</div>
              </div>
              <div className="dialer-stat-item">
                <div className="dialer-stat-number">24/7</div>
                <div className="dialer-stat-label">NOC Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <FooterSection />
    </div>
  );
};

export default DialerTermination;
