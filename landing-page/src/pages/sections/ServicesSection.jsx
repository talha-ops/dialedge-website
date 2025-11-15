import React, { useState, useEffect, useRef } from "react";
import "./ServicesSection.css";

const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
<section ref={sectionRef} className="services-section">
  {/* SVG definition for rounded clip-path */}
  <svg width="0" height="0" style={{ position: 'absolute' }}>
    <defs>
      <clipPath id="redCardClip" clipPathUnits="objectBoundingBox">
        <path d="M 0,0 
                 L 1,0 
                 L 1,0.58
                 Q .99,0.59 0.98,0.6
                 L 0.57,0.6
                 Q 0.56,0.59 0.55,0.6
                 L 0.55,0.98
                 Q 0.54,0.99 0.55,1
                 L 0,1 Z" />
      </clipPath>
    </defs>
  </svg>
  <div className="container">

    {/* left box */}
    <div className={`left-box ${isVisible ? 'animate-left' : ''}`}>
      <h2 className="left-heading">
        What Services
        <br />
        We Offer
      </h2>

      <p className="left-text">
        We provide end-to-end call center and VoIP solutions to streamline
        operations, enhance customer engagement, and boost efficiency.
      </p>

      <button className="discover-btn">Discover Our Services →</button>
    </div>

    {/* 1 card placed visually above cutout */}
    <div className={`cutout-card service-card ${isVisible ? 'animate-cutout' : ''}`}>
      <h3>INBOUND</h3>
      <p>
        Seamless call handling with real-time analytics, easy setup, and
        continuous service improvement.
      </p>
    </div>

    {/* right side */}
    <div className="right-content">
      <p className={`grow-text ${isVisible ? 'animate-grow' : ''}`}>
        Grow With <span className="arrow">→</span>
        <br />
        Us
      </p>

      <h2 className={`right-title ${isVisible ? 'animate-title' : ''}`}>
        Our Core
        <br />
        <span className="highlight">Services</span>
      </h2>

      {/* remaining 2 cards */}
      <div className="right-cards">
        <div className={`service-card ${isVisible ? 'animate-card' : ''}`} style={{ transitionDelay: '0.4s' }}>
          <h3>OUTBOUND</h3>
          <p>
            Expand your outreach with scalable outbound VoIP services,
            crystal-clear domestic and global calls.
          </p>
        </div>

        <div className={`service-card ${isVisible ? 'animate-card' : ''}`} style={{ transitionDelay: '0.5s' }}>
          <h3>DID SERVICES</h3>
          <p>
            Flexible Cloud PBX features, voicemail-to-email, call
            forwarding, and mobile access from anywhere.
          </p>
        </div>
      </div>
    </div>

  </div>
</section>
  );
};

export default ServicesSection;