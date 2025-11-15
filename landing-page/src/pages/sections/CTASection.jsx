import React, { useState, useEffect, useRef } from 'react';
import './CTASection.css';

const CTASection = () => {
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
    <section ref={sectionRef} className="cta-section">
      <div className="cta-container">
        <div className={`cta-banner ${isVisible ? 'animate-banner' : ''}`}>
          <div className="cta-profile-left">
            <div className="cta-avatar">
              <div className="avatar-initial">M</div>
            </div>
          </div>
          
          <div className="cta-content">
            <h2 className="cta-heading">Needs Experience Call Center Services?</h2>
            <p className="cta-subtext">
              Partner with Dial Edge Telecom today and take your business communication to the next level.
            </p>
            <button className="cta-button">Contact Us Now</button>
          </div>
          
          <div className="cta-profile-right-top">
            <div className="cta-avatar">
              <div className="avatar-initial">J</div>
            </div>
          </div>
          
          <div className="cta-profile-right-bottom">
            <div className="cta-avatar">
              <div className="avatar-initial">S</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;


