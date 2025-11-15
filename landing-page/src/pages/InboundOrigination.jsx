import React from 'react';
import FooterSection from './sections/FooterSection';
import './InboundOrigination.css';

const InboundOrigination = () => {
  return (
    <div className="inbound-page">
      {/* Hero Section */}
      <section className="inbound-hero">
        <div className="inbound-hero-container">
          <h1 className="inbound-hero-title">Seamless Voice Traffic Origination with Global Reach</h1>
          <p className="inbound-hero-subtitle">
            At Dial Edge Telecom, we specialize in high-quality Inbound Origination Services designed to provide crystal-clear voice connectivity from anywhere in the world. With a robust and scalable telecom infrastructure, we ensure your business is always reachable, reliable, and ready to grow.
          </p>
          <button className="inbound-cta-button">
            Get Started
          </button>
        </div>
      </section>

      {/* Welcome Section with Image */}
      <section className="inbound-welcome">
        <div className="inbound-container">
          <div className="inbound-welcome-grid">
            <div className="inbound-welcome-content">
              <div className="inbound-section-label">About Our Company</div>
              <h2 className="inbound-welcome-title">
                Why Choose Dial Edge Telecom?
              </h2>
              <p className="inbound-welcome-tagline">
                Expertise. Reach. Support.
              </p>
              <p className="inbound-welcome-text">
                With years of experience in global voice services, our team works as your strategic partner—ensuring you stay connected, competitive, and compliant.
              </p>
              <p className="inbound-welcome-text">
                Whether you're a service provider, call center, enterprise, or application developer, Dial Edge Telecom delivers inbound origination services you can depend on.
              </p>
              <button className="inbound-discover-button">
                Discover More
              </button>
            </div>
            <div className="inbound-welcome-image">
              <img 
                src="/images/inbound-welcome.jpg" 
                alt="Inbound Origination Services"
                className="inbound-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="inbound-offer">
        <div className="inbound-container">
          <div className="inbound-offer-header">
            <div className="inbound-section-label">What We Offer</div>
            <h2 className="inbound-offer-title">What We Offer:</h2>
          </div>
          <div className="inbound-offer-grid">
            <div className="inbound-offer-card">
              <div className="offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h3 className="offer-title">Carrier-Grade Call Quality</h3>
              <p className="offer-description">
                We deliver low-latency, high-availability inbound voice services through our trusted global carrier partnerships, ensuring clear, uninterrupted communication.
              </p>
            </div>

            <div className="inbound-offer-card">
              <div className="offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <line x1="9" y1="9" x2="15" y2="9"/>
                  <line x1="9" y1="15" x2="15" y2="15"/>
                </svg>
              </div>
              <h3 className="offer-title">Powerful Management Tools</h3>
              <p className="offer-description">
                Access real-time analytics, call detail records (CDRs), and provisioning controls through our intuitive online portal.
              </p>
            </div>

            <div className="inbound-offer-card">
              <div className="offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
              <h3 className="offer-title">Flexible SIP Trunking</h3>
              <p className="offer-description">
                Easily integrate with your existing IP PBX, contact center, or hosted VoIP platform using our secure and flexible SIP trunking options.
              </p>
            </div>

            <div className="inbound-offer-card">
              <div className="offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </div>
              <h3 className="offer-title">Global DID Coverage</h3>
              <p className="offer-description">
                Access to local, national, toll-free, and mobile DIDs across 90+ countries. Whether you're establishing a presence in new markets or enhancing customer accessibility, we've got your number.
              </p>
            </div>

            <div className="inbound-offer-card">
              <div className="offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="offer-title">Regulatory Compliance & Porting</h3>
              <p className="offer-description">
                We manage compliance with local telecom regulations and support number portability in key regions, making transitions smooth and risk-free.
              </p>
            </div>

            <div className="inbound-offer-card">
              <div className="offer-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <h3 className="offer-title">Scalable & Redundant Infrastructure</h3>
              <p className="offer-description">
                Our network is built to scale with your business while providing the reliability you demand. Enjoy 99.999% uptime and intelligent failover systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="inbound-stats">
        <div className="inbound-container">
          <div className="inbound-stats-content">
            <div className="inbound-stats-grid">
              <div className="inbound-stat-item">
                <div className="inbound-stat-number">99.999%</div>
                <div className="inbound-stat-label">Uptime</div>
              </div>
              <div className="inbound-stat-item">
                <div className="inbound-stat-number">90+</div>
                <div className="inbound-stat-label">Countries</div>
              </div>
              <div className="inbound-stat-item">
                <div className="inbound-stat-number">24/7</div>
                <div className="inbound-stat-label">Support</div>
              </div>
              <div className="inbound-stat-item">
                <div className="inbound-stat-number">100%</div>
                <div className="inbound-stat-label">Compliance</div>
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

export default InboundOrigination;
