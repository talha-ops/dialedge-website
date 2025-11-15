import React, { useState, useEffect, useRef } from 'react';
import './FeaturesSection.css';
import { FaChartLine, FaPhone, FaGlobe, FaFileAlt } from 'react-icons/fa';

const FeaturesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // Once visible, we can disconnect the observer
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the section is visible
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before fully visible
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

  const features = [
    {
      id: 1,
      title: 'Detailed Call Analytics',
      description: 'Track performance with real-time insights on call volumes, durations, and quality to optimize your operations.',
      icon: 'analytics'
    },
    {
      id: 2,
      title: 'Crystal-Clear VoIP',
      description: 'Experience reliable voice quality across domestic and international calls with minimal latency.',
      icon: 'voip'
    },
    {
      id: 3,
      title: 'Competitive Global Termination',
      description: 'Enjoy worldwide connectivity with flexible routing options and cost-effective rates.',
      icon: 'global'
    },
    {
      id: 4,
      title: 'Smart DID Management',
      description: 'Get local and international numbers with advanced routing, forwarding, and voicemail-to-email features.',
      icon: 'did'
    }
  ];

  const renderFeatureIcon = (iconType) => {
    const iconClass = 'icon-blue';
    
    switch (iconType) {
      case 'analytics':
        return <FaChartLine className={iconClass} />;
      case 'voip':
        return <FaPhone className={iconClass} />;
      case 'global':
        return <FaGlobe className={iconClass} />;
      case 'did':
        return <FaFileAlt className={iconClass} />;
      default:
        return null;
    }
  };

  return (
    <section ref={sectionRef} className="features-section">
      <div className="features-container">
        <h2 className={`features-title ${isVisible ? 'animate-title' : ''}`}>
          <span className="features-title-highlight">Features</span> That Set Us Apart
        </h2>
        <p className={`features-subtitle ${isVisible ? 'animate-subtitle' : ''}`}>
          WITH CUTTING-EDGE TECHNOLOGY AND DEDICATED SUPPORT, DIAL EDGE TELECOM ENSURES RELIABLE, SECURE, AND SCALABLE COMMUNICATION FOR BUSINESSES OF ALL SIZES.
        </p>
        <div className="features-grid">
          {features.map((feature, index) => {
            // Alternate between left and right animation
            const isLeft = index % 2 === 0;
            const animationClass = isLeft ? 'feature-card-left' : 'feature-card-right';
            return (
              <div key={feature.id} className={`feature-card ${animationClass} ${isVisible ? 'animate-card' : ''}`}>
                <div className="feature-icon">
                  {renderFeatureIcon(feature.icon)}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;


