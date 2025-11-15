import React, { useState, useEffect, useRef } from 'react';
import './TextCarouselSection.css';

const TextCarouselSection = () => {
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

  const carouselItems = [
    '• Superfast Internet',
    '• ABC',
    '• Experience Buffer',
    '• Powering Your Digital World',
    '• Superfast Internet',
    '• Stay Connected with Unlimited Data',
    '• Experience Buffer',
    '• Powering Your Digital World'
  ];

  return (
    <section ref={sectionRef} className="text-carousel-section">
      <div className={`carousel-container ${isVisible ? 'animate-carousel' : ''}`}>
        <div className="carousel-track">
          <div className="carousel-content">
            {carouselItems.map((item, index) => (
              <span key={index} className="carousel-item">
                {item}
              </span>
            ))}
          </div>
          <div className="carousel-content" aria-hidden="true">
            {carouselItems.map((item, index) => (
              <span key={`duplicate-${index}`} className="carousel-item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TextCarouselSection;


