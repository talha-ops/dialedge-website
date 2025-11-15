import React, { useState, useEffect, useRef } from 'react';
import './GlobalReachSection.css';

const GlobalReachSection = () => {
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
    <section ref={sectionRef} className="global-reach-section">
      <div className="global-reach-container">
        <h2 className={`global-reach-title ${isVisible ? 'animate-title' : ''}`}>Global Reach, Local Presence</h2>
        <p className={`global-reach-subtitle ${isVisible ? 'animate-subtitle' : ''}`}>
          Headquartered in Lakeland, Florida, Dial Edge Telecom serves businesses worldwide with reliable VoIP and call center solutions.
        </p>
        <div className={`global-reach-map-wrapper ${isVisible ? 'animate-map' : ''}`}>
          <img 
            src="/map-image.png" 
            alt="Global Reach Map" 
            className="global-reach-map"
          />
        </div>
      </div>
    </section>
  );
};

export default GlobalReachSection;


