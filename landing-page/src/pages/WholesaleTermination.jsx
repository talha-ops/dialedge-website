import React from 'react';
import FooterSection from './sections/FooterSection';
import './WholesaleTermination.css';

const WholesaleTermination = () => {
  return (
    <div className="wholesale-page">
      {/* Hero Section */}
      <section className="wholesale-hero">
        <div className="wholesale-hero-container">
          <h1 className="wholesale-hero-title">Wholesale Termination Service</h1>
          <p className="wholesale-hero-subtitle">
            Empower your voice with Dial Edge Telecom's Wholesale Termination Service. A-Z VoIP routes, 24/7 support, CLI/non-CLI, and great global rates.
          </p>
          <button className="wholesale-cta-button">
            Get Started
          </button>
        </div>
      </section>

      {/* Welcome Section with Image */}
      <section className="wholesale-welcome">
        <div className="wholesale-container">
          <div className="wholesale-welcome-grid">
            <div className="wholesale-welcome-content">
              <div className="wholesale-section-label">Wholesale Termination Service</div>
              <h2 className="wholesale-welcome-title">
                Welcome to Dial Edge Telecom's Wholesale Termination Services
              </h2>
              <p className="wholesale-welcome-tagline">
                Where exceptional quality meets a diverse range of products designed to elevate your voice communication experience.
              </p>
              <p className="wholesale-welcome-text">
                At Dial Edge Telecom, we offer a suite of powerful outbound voice products, providing you with the gateway to explore the world of VoIP termination with flexibility, control, and enterprise-grade quality.
              </p>
            </div>
            <div className="wholesale-welcome-image">
              <img 
                src="/images/wholesale-welcome.jpg" 
                alt="Wholesale Termination Services"
                className="wholesale-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Cards Section */}
      <section className="wholesale-features">
        <div className="wholesale-container">
          <div className="wholesale-features-grid">
            <div className="wholesale-feature-card">
              <div className="wholesale-feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3 className="wholesale-feature-title">A-Z VoIP Routes</h3>
              <p className="wholesale-feature-description">
                Comprehensive coverage with precision-engineered call routes for global reach
              </p>
            </div>

            <div className="wholesale-feature-card">
              <div className="wholesale-feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h3 className="wholesale-feature-title">24/7 Support</h3>
              <p className="wholesale-feature-description">
                World-class support with dedicated U.S.-based customer account management
              </p>
            </div>

            <div className="wholesale-feature-card">
              <div className="wholesale-feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="wholesale-feature-title">CLI/Non-CLI</h3>
              <p className="wholesale-feature-description">
                Flexible options with CLI and non-CLI support for your communication needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Goals Section with Image */}
      <section className="wholesale-explore">
        <div className="wholesale-container">
          <div className="wholesale-explore-grid">
            <div className="wholesale-explore-image">
              <img 
                src="/images/wholesale-explore.jpg" 
                alt="Voice Communication Goals"
                className="wholesale-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop';
                }}
              />
            </div>
            <div className="wholesale-explore-content">
              <div className="wholesale-section-label">Explore Your Goals</div>
              <h2 className="wholesale-explore-heading">Explore Your Voice Communication Goals</h2>
              <p className="wholesale-explore-text">
                Dial Edge Telecom empowers you to choose your own terms and move towards your communication goals with our suite of outbound voice products. Gain the flexibility and control necessary to achieve your desired growth, all while enjoying customized products with reliable call completion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality and Cost Section */}
      <section className="wholesale-quality">
        <div className="wholesale-container">
          <div className="wholesale-quality-content">
            <div className="wholesale-section-label">Quality & Cost</div>
            <h2 className="wholesale-quality-title">Quality and Cost Synergy</h2>
            <p className="wholesale-quality-text">
              At Dial Edge Telecom, we believe in offering both quality and cost-effectiveness for wholesale VoIP termination. Say goodbye to budget constraints and productivity worries as we align our solutions to meet your business objectives seamlessly.
            </p>
          </div>
        </div>
      </section>

      {/* Support Section with Image */}
      <section className="wholesale-support">
        <div className="wholesale-container">
          <div className="wholesale-support-grid">
            <div className="wholesale-support-content">
              <div className="wholesale-section-label">World-Class Support</div>
              <h2 className="wholesale-support-heading">World-Class Support</h2>
              <p className="wholesale-support-text">
                Our commitment to providing world-class support sets us apart. From the day you join hands with Dial Edge Telecom, you'll experience support at a level up. We offer 24/7 monitoring for your network traffic, ensuring premium service for our clients. Our dedicated U.S.-based customer account management team ensures that every customer is connected and supported effectively.
              </p>
            </div>
            <div className="wholesale-support-image">
              <img 
                src="/images/wholesale-support.jpg" 
                alt="24/7 Support Services"
                className="wholesale-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services List Section */}
      <section className="wholesale-services">
        <div className="wholesale-container">
          <div className="wholesale-services-content">
            <div className="wholesale-section-label">Wholesale Termination Services</div>
            <h2 className="wholesale-services-title">
              Welcome to Dial Edge Telecom's Wholesale Termination Services
            </h2>
            <p className="wholesale-services-description">
              Where exceptional quality meets a diverse range of products designed to elevate your voice communication experience. At Dial Edge Telecom, we offer a suite of powerful outbound voice products, providing you with the gateway to explore the world of VoIP termination with flexibility, control, and enterprise-grade quality.
            </p>
            <div className="wholesale-services-list">
              <div className="service-list-item">
                <div className="service-list-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span className="service-list-text">Local, national, and on-net termination</span>
              </div>
              <div className="service-list-item">
                <div className="service-list-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span className="service-list-text">Comprehensive A-Z coverage</span>
              </div>
              <div className="service-list-item">
                <div className="service-list-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span className="service-list-text">Precision-engineered call routes</span>
              </div>
              <div className="service-list-item">
                <div className="service-list-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span className="service-list-text">Industry-leading voice quality</span>
              </div>
              <div className="service-list-item">
                <div className="service-list-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span className="service-list-text">Flexible NPA-NXX or flat pricing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="wholesale-stats">
        <div className="wholesale-container">
          <div className="wholesale-stats-content">
            <div className="wholesale-stats-grid">
              <div className="wholesale-stat-item">
                <div className="wholesale-stat-number">A-Z</div>
                <div className="wholesale-stat-label">Coverage</div>
              </div>
              <div className="wholesale-stat-item">
                <div className="wholesale-stat-number">24/7</div>
                <div className="wholesale-stat-label">Support</div>
              </div>
              <div className="wholesale-stat-item">
                <div className="wholesale-stat-number">Global</div>
                <div className="wholesale-stat-label">Rates</div>
              </div>
              <div className="wholesale-stat-item">
                <div className="wholesale-stat-number">100%</div>
                <div className="wholesale-stat-label">Quality</div>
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

export default WholesaleTermination;
