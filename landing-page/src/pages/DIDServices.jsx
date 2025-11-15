import React from 'react';
import FooterSection from './sections/FooterSection';
import './DIDServices.css';

const DIDServices = () => {
  return (
    <div className="did-page">
      {/* Hero Section */}
      <section className="did-hero">
        <div className="did-hero-container">
          <h1 className="did-hero-title">DID Services</h1>
          <p className="did-hero-subtitle">
            Power Your Business with Reliable and Scalable DID Services.
          </p>
          <button className="did-cta-button">
            Get Started
          </button>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="did-welcome">
        <div className="did-container">
          <div className="did-welcome-content-wrapper">
            <div className="did-section-label">Toll-free/8YY Origination</div>
            <h2 className="did-welcome-title">
              Welcome to Dial Edge Telecom's DID Services
            </h2>
            <p className="did-welcome-tagline">
              Your gateway to reliable, scalable, and cost-effective inbound calling.
            </p>
            <div className="did-welcome-grid">
              <div className="did-welcome-text-block">
                <p className="did-welcome-text">
                  We empower your business with a robust Direct Inward Dialing (DID) solution that ensures seamless SIP-based call delivery along with broad nationwide coverage. Whether you're scaling up or just starting out, we provide access to a wide range of local and toll-free numbers across major U.S. markets.
                </p>
              </div>
              <div className="did-welcome-text-block">
                <p className="did-welcome-text">
                  As a trusted leader in telecom innovation, Dial Edge Telecom delivers inbound call solutions that combine performance, efficiency, and customization. With us, your business stays reliably connected, highly responsive, and always competitive.
                </p>
              </div>
            </div>
            <div className="did-welcome-image-main">
              <img 
                src="/images/did-welcome.jpg" 
                alt="DID Services"
                className="did-main-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=600&fit=crop';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Cards */}
      <section className="did-features">
        <div className="did-container">
          <div className="did-features-header">
            <h2 className="did-features-title">Why Choose Our DID Services</h2>
            <p className="did-features-subtitle">
              Comprehensive solutions designed to elevate your business communications
            </p>
          </div>
          <div className="did-features-grid">
            <div className="did-feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
              </div>
              <h3 className="feature-card-title">24/7 Dedicated Support</h3>
              <p className="feature-card-description">
                Our 24/7 expert team is always ready to help you scale and optimize your operations. We deliver reliable, cost-efficient telecom solutions that adapt to your evolving needs.
              </p>
            </div>

            <div className="did-feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
              </div>
              <h3 className="feature-card-title">Extensive Coverage</h3>
              <p className="feature-card-description">
                We serve over 90% of cities across North America. Establish a strong local presence and connect with customers effortlessly regardless of their location.
              </p>
            </div>

            <div className="did-feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <line x1="9" y1="9" x2="15" y2="9"/>
                    <line x1="9" y1="15" x2="15" y2="15"/>
                  </svg>
                </div>
              </div>
              <h3 className="feature-card-title">Full-Featured Numbers</h3>
              <p className="feature-card-description">
                Customizable interface tailored to individual TNs with CNAM storage for greater control and improved caller visibility.
              </p>
            </div>

            <div className="did-feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
              </div>
              <h3 className="feature-card-title">Quality Excellence</h3>
              <p className="feature-card-description">
                Crystal-clear voice quality with superior calling experiences. Our 24/7 support ensures uninterrupted service and complete customer satisfaction.
              </p>
            </div>

            <div className="did-feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
              </div>
              <h3 className="feature-card-title">Strategic Partnerships</h3>
              <p className="feature-card-description">
                We collaborate with top-tier telecommunication carriers to offer premium quality and highly competitive pricing to our customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="did-detailed">
        <div className="did-container">
          <div className="did-detailed-grid">
            <div className="did-detailed-card">
              <div className="detailed-card-image">
                <img 
                  src="/images/did-support.jpg" 
                  alt="24/7 Support"
                  className="detailed-img"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop';
                  }}
                />
              </div>
              <div className="detailed-card-content">
                <h3 className="detailed-card-title">24/7 Dedicated Support</h3>
                <p className="detailed-card-text">
                  At Dial Edge Telecom, dedicated support drives our service. That's why our 24/7 expert team is always ready to help you scale and optimize your operations. Moreover, we deliver reliable, cost-efficient telecom solutions that adapt to your evolving needs. As a result, your business can grow confidently, backed by trusted support at every step.
                </p>
              </div>
            </div>

            <div className="did-detailed-card reverse">
              <div className="detailed-card-content">
                <h3 className="detailed-card-title">Extensive Coverage</h3>
                <p className="detailed-card-text">
                  With extensive DID rate center coverage and rapid deployment capabilities, Dial Edge Telecom stands as one of the most reliable and high-performing VoIP networks in the industry. In fact, we serve over 90% of cities across North America. As a result, your business can establish a strong local presence and, more importantly, connect with customers effortlessly regardless of their location.
                </p>
              </div>
              <div className="detailed-card-image">
                <img 
                  src="/images/did-coverage.jpg" 
                  alt="Extensive Coverage"
                  className="detailed-img"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop';
                  }}
                />
              </div>
            </div>

            <div className="did-detailed-card">
              <div className="detailed-card-image">
                <img 
                  src="/images/did-features.jpg" 
                  alt="Full-Featured Numbers"
                  className="detailed-img"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop';
                  }}
                />
              </div>
              <div className="detailed-card-content">
                <h3 className="detailed-card-title">Full-Featured Telephone Numbers</h3>
                <p className="detailed-card-text">
                  Experience the flexibility of our customizable interface, tailored to individual TNs for your specific business needs. Additionally, Dial Edge Telecom provides full-featured numbers with CNAM storage for greater control and improved caller visibility.
                </p>
              </div>
            </div>

            <div className="did-detailed-card reverse">
              <div className="detailed-card-content">
                <h3 className="detailed-card-title">Quality and Service Excellence</h3>
                <p className="detailed-card-text">
                  Crystal-clear voice quality is our promise. As a result, Dial Edge Telecom is consistently rated among the best for superior calling experiences. Furthermore, our 24/7 support team ensures uninterrupted service and complete customer satisfaction whenever you need it.
                </p>
              </div>
              <div className="detailed-card-image">
                <img 
                  src="/images/did-quality.jpg" 
                  alt="Quality Excellence"
                  className="detailed-img"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop';
                  }}
                />
              </div>
            </div>

            <div className="did-detailed-card">
              <div className="detailed-card-image">
                <img 
                  src="/images/did-partnerships.jpg" 
                  alt="Strategic Partnerships"
                  className="detailed-img"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop';
                  }}
                />
              </div>
              <div className="detailed-card-content">
                <h3 className="detailed-card-title">Strategic Partnerships</h3>
                <p className="detailed-card-text">
                  At Dial Edge Telecom, we believe in building strategic partnerships to deliver exceptional service. That's why we collaborate with top-tier telecommunication carriers allowing us to offer premium quality and highly competitive pricing to our customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="did-stats">
        <div className="did-container">
          <div className="did-stats-content">
            <h2 className="did-stats-title">Our Commitment to Excellence</h2>
            <div className="did-stats-grid">
              <div className="did-stat-item">
                <div className="did-stat-number">90%+</div>
                <div className="did-stat-label">Cities Coverage</div>
              </div>
              <div className="did-stat-item">
                <div className="did-stat-number">24/7</div>
                <div className="did-stat-label">Support</div>
              </div>
              <div className="did-stat-item">
                <div className="did-stat-number">100%</div>
                <div className="did-stat-label">Reliability</div>
              </div>
              <div className="did-stat-item">
                <div className="did-stat-number">CNAM</div>
                <div className="did-stat-label">Storage</div>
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

export default DIDServices;
