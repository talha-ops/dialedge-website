import React from 'react';
import FooterSection from './sections/FooterSection';
import './TollFreeTermination.css';

const TollFreeTermination = () => {
  return (
    <div className="toll-free-term-page">
      {/* Hero Section */}
      <section className="toll-free-term-hero">
        <div className="toll-free-term-hero-container">
          <h1 className="toll-free-term-hero-title">Toll-Free/8YY Termination</h1>
          <p className="toll-free-term-hero-subtitle">
            Elevate Your Global Voice Reach with Toll-Free Termination by Dial Edge Telecom.
          </p>
          <button className="toll-free-term-cta-button">
            Get Started
          </button>
        </div>
      </section>

      {/* Welcome Section with Image */}
      <section className="toll-free-term-welcome">
        <div className="toll-free-term-container">
          <div className="toll-free-term-welcome-grid">
            <div className="toll-free-term-welcome-content">
              <div className="toll-free-term-section-label">Toll Free Termination</div>
              <h2 className="toll-free-term-welcome-title">
                Welcome to Dial Edge Telecom's Toll-Free Termination service
              </h2>
              <p className="toll-free-term-welcome-tagline">
                Where global connectivity meets exceptional voice quality, low-latency routing, and carrier-grade reliability.
              </p>
              <p className="toll-free-term-welcome-text">
                At Dial Edge Telecom, we recognize the critical role toll-free communication plays in today's business landscape. Our toll-free termination solutions support both domestic and international 8YY traffic, ensuring seamless voice delivery with industry-leading performance and full regulatory compliance.
              </p>
            </div>
            <div className="toll-free-term-welcome-image">
              <img 
                src="/images/toll-free-term-welcome.jpg" 
                alt="Toll-Free Termination Services"
                className="toll-free-term-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Cards Section */}
      <section className="toll-free-term-features">
        <div className="toll-free-term-container">
          <div className="toll-free-term-features-grid">
            <div className="toll-free-term-feature-card">
              <div className="term-feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3 className="term-feature-title">Global Reach</h3>
              <p className="term-feature-description">
                Support for both domestic and international 8YY traffic with seamless voice delivery
              </p>
            </div>

            <div className="toll-free-term-feature-card">
              <div className="term-feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <h3 className="term-feature-title">Low-Latency Routing</h3>
              <p className="term-feature-description">
                Industry-leading performance with optimized routing for exceptional voice quality
              </p>
            </div>

            <div className="toll-free-term-feature-card">
              <div className="term-feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="term-feature-title">Carrier-Grade Reliability</h3>
              <p className="term-feature-description">
                Full regulatory compliance with carrier-grade infrastructure for maximum uptime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compensation Section with Image */}
      <section className="toll-free-term-compensation">
        <div className="toll-free-term-container">
          <div className="toll-free-term-compensation-grid">
            <div className="toll-free-term-compensation-image">
              <img 
                src="/images/toll-free-term-compensation.jpg" 
                alt="Compensation Services"
                className="toll-free-term-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop';
                }}
              />
            </div>
            <div className="toll-free-term-compensation-content">
              <div className="toll-free-term-section-label">Compensation for Termination Services</div>
              <h2 className="toll-free-term-compensation-heading">Compensation for Termination Services</h2>
              <p className="toll-free-term-compensation-description">
                At Dial Edge Telecom, we value every minute of traffic you send through our toll-free termination service.
              </p>
              <p className="toll-free-term-compensation-text">
                By partnering with top-tier carriers, we deliver reliable routing and ensure you receive competitive compensation for every qualifying minute. Our volume-based payout model makes toll-free termination more rewarding as your traffic scales.
              </p>
              <p className="toll-free-term-compensation-text">
                We go beyond just connectivity — we provide transparent reporting, prompt payments, and responsive support to help you maximize your toll-free traffic revenue. Whether you're a telecom carrier, VoIP provider, or call aggregator, Dial Edge Telecom offers a toll-free termination solution built for performance and profitability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="toll-free-term-benefits">
        <div className="toll-free-term-container">
          <div className="toll-free-term-benefits-content">
            <div className="toll-free-term-section-label">Benefits</div>
            <h2 className="toll-free-term-benefits-title">Why Choose Our Toll-Free Termination</h2>
            <div className="toll-free-term-benefits-grid">
              <div className="toll-free-term-benefit-item">
                <div className="benefit-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <h4 className="benefit-title">Competitive Compensation</h4>
                <p className="benefit-text">Volume-based payout model that rewards scaling traffic</p>
              </div>
              <div className="toll-free-term-benefit-item">
                <div className="benefit-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <line x1="9" y1="9" x2="15" y2="9"/>
                    <line x1="9" y1="15" x2="15" y2="15"/>
                  </svg>
                </div>
                <h4 className="benefit-title">Transparent Reporting</h4>
                <p className="benefit-text">Clear insights into your traffic and revenue performance</p>
              </div>
              <div className="toll-free-term-benefit-item">
                <div className="benefit-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <h4 className="benefit-title">Prompt Payments</h4>
                <p className="benefit-text">Fast and reliable payment processing for your traffic</p>
              </div>
              <div className="toll-free-term-benefit-item">
                <div className="benefit-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <h4 className="benefit-title">Responsive Support</h4>
                <p className="benefit-text">Expert team ready to help maximize your revenue</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="toll-free-term-stats">
        <div className="toll-free-term-container">
          <div className="toll-free-term-stats-content">
            <div className="toll-free-term-stats-grid">
              <div className="toll-free-term-stat-item">
                <div className="toll-free-term-stat-number">100%</div>
                <div className="toll-free-term-stat-label">Compliance</div>
              </div>
              <div className="toll-free-term-stat-item">
                <div className="toll-free-term-stat-number">24/7</div>
                <div className="toll-free-term-stat-label">Support</div>
              </div>
              <div className="toll-free-term-stat-item">
                <div className="toll-free-term-stat-number">Global</div>
                <div className="toll-free-term-stat-label">Reach</div>
              </div>
              <div className="toll-free-term-stat-item">
                <div className="toll-free-term-stat-number">99.9%</div>
                <div className="toll-free-term-stat-label">Uptime</div>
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

export default TollFreeTermination;
