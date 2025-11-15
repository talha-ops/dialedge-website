import React, { useState, useEffect, useRef } from 'react';
import './ImpactSection.css';
import { FaClock, FaShieldAlt, FaDollarSign, FaChartLine } from 'react-icons/fa';

const ImpactSection = () => {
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

  const impactStats = [
    {
      id: 1,
      value: '93 %',
      label: 'Customer Satisfaction'
    },
    {
      id: 2,
      value: '78',
      label: 'Happy Client'
    },
    {
      id: 3,
      value: '567K+',
      label: 'Happy Client'
    },
    {
      id: 4,
      value: '169M',
      label: 'Business'
    }
  ];

  const impactFeatures = [
    {
      id: 1,
      title: '24/7 Expert Support',
      description: 'Round-the-clock assistance to keep your systems running smoothly without interruption.',
      icon: 'support'
    },
    {
      id: 2,
      title: 'Built-In Security',
      description: 'Every call and message runs on a secure, encrypted platform you can rely on.',
      icon: 'security'
    },
    {
      id: 3,
      title: 'Cost-Effective Solutions',
      description: 'Maximize value with budget-friendly VoIP and call center services that never compromise on quality.',
      icon: 'cost'
    },
    {
      id: 4,
      title: 'Ready to Scale',
      description: 'Our flexible infrastructure grows as you do—no disruptions, no limitations.',
      icon: 'scale'
    }
  ];

  const renderImpactIcon = (iconType) => {
    const iconClass = 'icon-red';
    
    switch (iconType) {
      case 'support':
        return <FaClock className={iconClass} />;
      case 'security':
        return <FaShieldAlt className={iconClass} />;
      case 'cost':
        return <FaDollarSign className={iconClass} />;
      case 'scale':
        return <FaChartLine className={iconClass} />;
      default:
        return null;
    }
  };

  return (
    <section ref={sectionRef} className="impact-section">
      <div className="impact-container">
        <h2 className={`impact-title ${isVisible ? 'animate-title' : ''}`}>
          <span className="impact-title-black">Our Global</span>{' '}
          <span className="impact-title-red">Impact</span>
        </h2>
        <p className={`impact-subtitle ${isVisible ? 'animate-subtitle' : ''}`}>
          Empowering businesses across industries with secure, seamless, and measurable communication.
        </p>
        <div className="impact-stats">
          {impactStats.map((stat, index) => (
            <div key={stat.id} className={`impact-stat-card ${isVisible ? 'animate-stat' : ''}`} style={{ transitionDelay: `${0.3 + index * 0.1}s` }}>
              <div className="impact-stat-value">{stat.value}</div>
              <div className="impact-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="impact-features-grid">
          {impactFeatures.map((feature, index) => (
            <div key={feature.id} className={`impact-feature-card ${isVisible ? 'animate-feature' : ''}`} style={{ transitionDelay: `${0.7 + index * 0.1}s` }}>
              <div className="impact-feature-icon">
                {renderImpactIcon(feature.icon)}
              </div>
              <h3 className="impact-feature-title">{feature.title}</h3>
              <p className="impact-feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;


