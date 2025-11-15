import React from 'react';
import FooterSection from './sections/FooterSection';
import './TollFreeOrigination.css';

const TollFreeOrigination = () => {
  return (
    <div className="toll-free-page">
      {/* Hero Section */}
      <section className="toll-free-hero">
        <div className="toll-free-hero-container">
          <h1 className="toll-free-hero-title">Toll-Free/8YY Origination</h1>
          <p className="toll-free-hero-subtitle">
            Elevate Your Connectivity with Dial Edge Telecom's Toll-Free/8YY Origination Services.
          </p>
          <button className="toll-free-cta-button">
            Get Started
          </button>
        </div>
      </section>

      {/* Welcome Section with Image */}
      <section className="toll-free-welcome">
        <div className="toll-free-container">
          <div className="toll-free-welcome-grid">
            <div className="toll-free-welcome-content">
              <div className="toll-free-section-label">Toll-free/8YY Origination</div>
              <h2 className="toll-free-welcome-title">
                Welcome to Dial Edge Telecom's Toll-Free/8YY Origination Service
              </h2>
              <p className="toll-free-welcome-tagline">
                Where connectivity is effortless, efficient, and cost-effective.
              </p>
              <p className="toll-free-welcome-text">
                At Dial Edge Telecom, we understand the vital role that seamless communication plays in your business operations. Our Toll-Free/8YY Origination service is engineered to provide reliable, high-quality inbound call delivery across the United States and Canada, ensuring your customers can always reach you—without bearing the cost.
              </p>
            </div>
            <div className="toll-free-welcome-image">
              <img 
                src="/images/toll-free-welcome.jpg" 
                alt="Toll-Free Communication Services"
                className="toll-free-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Cards Section */}
      <section className="toll-free-features">
        <div className="toll-free-container">
          <div className="toll-free-features-grid">
            <div className="toll-free-feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h3 className="feature-title">Reliable Connectivity</h3>
              <p className="feature-description">
                High-quality inbound call delivery across the United States and Canada
              </p>
            </div>

            <div className="toll-free-feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3 className="feature-title">Nationwide Coverage</h3>
              <p className="feature-description">
                Extensive range of toll-free numbers across U.S. and Canada
              </p>
            </div>

            <div className="toll-free-feature-card">
              <div className="feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="feature-title">24/7 Support</h3>
              <p className="feature-description">
                Dedicated Network Operations Center for continuous service
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portability Section with Image */}
      <section className="toll-free-portability">
        <div className="toll-free-container">
          <div className="toll-free-portability-grid">
            <div className="toll-free-portability-image">
              <img 
                src="/images/toll-free-portability.jpg" 
                alt="Number Portability Services"
                className="toll-free-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop';
                }}
              />
            </div>
            <div className="toll-free-portability-content">
              <div className="toll-free-section-label">Toll-free/8YY Origination</div>
              <h2 className="toll-free-portability-heading">Portability Made Simple</h2>
              <p className="toll-free-portability-description">
                Port your toll-free number to Dial Edge Telecom and experience seamless connectivity.
              </p>
              <p className="toll-free-portability-text">
                We simplify the porting process to ensure a quick, hassle-free transition to our reliable network. Choose from a wide selection of toll-free numbers across the U.S. and Canada, and pick the one that best fits your business needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nationwide Section */}
      <section className="toll-free-nationwide">
        <div className="toll-free-container">
          <div className="toll-free-nationwide-content">
            <div className="toll-free-section-label">Nationwide Reach</div>
            <h2 className="toll-free-nationwide-title">Nationwide Toll-Free Reach</h2>
            <p className="toll-free-nationwide-description">
              Easily port your existing toll-free number to Dial Edge Telecom and enjoy uninterrupted service.
            </p>
            <p className="toll-free-nationwide-text">
              We streamline the porting process from start to finish, so you can transition to our reliable network without delays or complications. Moreover, we offer an extensive range of toll-free numbers across the U.S. and Canada, giving you the flexibility to select the option that best aligns with your business goals. As a result, you gain greater control over your communication strategy while maintaining the high-quality service your customers expect.
            </p>
            <div className="toll-free-stats">
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Uptime</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Support</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">99.9%</div>
                <div className="stat-label">Reliability</div>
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

export default TollFreeOrigination;
