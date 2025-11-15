import React, { useState, useEffect, useRef } from 'react';
import './TeamSection.css';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const TeamSection = () => {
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
    <section ref={sectionRef} className="team-section">
      <div className="team-container">
        <div className="team-content">
          <div className={`team-left ${isVisible ? 'animate-left' : ''}`}>
            <div className="team-label">DialEdge Team</div>
            <div className="team-large-text">DialEdge</div>
            <div className="team-breadcrumb">Home/Team</div>
            <h1 className="team-name">UMAIR MALIK</h1>
            <p className="team-description">
              Visionary leader driving growth, strategy, and<br />
              innovation at the forefront of the company.<br />
              Passionate about building lasting client relationships<br />
              and global impact.<br />
              Drives teams to achieve more.
            </p>
            <div className="team-social">
              <a href="#" className="social-icon" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="#" className="social-icon" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="social-icon" aria-label="Twitter">
                <FaTwitter />
              </a>
            </div>
          </div>
          <div className={`team-right ${isVisible ? 'animate-right' : ''}`}>
            <div className="team-image-wrapper">
              <div className="team-image-overlay"></div>
              <div className="team-image-placeholder">
                <div className="team-person-placeholder">
                  <div className="person-avatar">UM</div>
                </div>
              </div>
            </div>
            <div className="team-navigation">
              <button className="nav-arrow nav-arrow-left" aria-label="Previous">
                <FaChevronLeft />
              </button>
              <button className="nav-arrow nav-arrow-right" aria-label="Next">
                <FaChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;


