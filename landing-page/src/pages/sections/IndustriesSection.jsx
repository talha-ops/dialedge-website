import React, { useState, useEffect, useRef } from 'react';
import './IndustriesSection.css';
import { 
  FaHospital, 
  FaDollarSign, 
  FaShieldAlt, 
  FaSolarPanel, 
  FaGraduationCap, 
  FaBuilding 
} from 'react-icons/fa';

const IndustriesSection = () => {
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

  const industries = [
    {
      id: 1,
      title: 'Healthcare',
      description: 'Patient support, scheduling, reminders.',
      icon: 'healthcare',
      featured: true
    },
    {
      id: 2,
      title: 'Finance',
      description: 'Collections, KYC, customer care.',
      icon: 'finance',
      featured: false
    },
    {
      id: 3,
      title: 'Insurance',
      description: 'Orders, returns, live chat.',
      icon: 'insurance',
      featured: false
    },
    {
      id: 4,
      title: 'Solar',
      description: 'Patient support, scheduling, reminders.',
      icon: 'solar',
      featured: false
    },
    {
      id: 5,
      title: 'Education',
      description: 'Admissions, inquiries, alumni.',
      icon: 'education',
      featured: false
    },
    {
      id: 6,
      title: 'Enterprise',
      description: 'Helpdesk, IT, HR queries.',
      icon: 'enterprise',
      featured: false
    }
  ];

  const renderIcon = (iconType) => {
    const iconClass = 'icon-blue';
    const iconStyle = { color: '#640A0C', fontSize: '32px' };
    
    switch (iconType) {
      case 'healthcare':
        return <FaHospital className={iconClass} style={iconStyle} />;
      case 'finance':
        return <FaDollarSign className={iconClass} style={iconStyle} />;
      case 'insurance':
        return <FaShieldAlt className={iconClass} style={iconStyle} />;
      case 'solar':
        return <FaSolarPanel className={iconClass} style={iconStyle} />;
      case 'education':
        return <FaGraduationCap className={iconClass} style={iconStyle} />;
      case 'enterprise':
        return <FaBuilding className={iconClass} style={iconStyle} />;
      default:
        return <FaBuilding className={iconClass} style={iconStyle} />;
    }
  };

  return (
    <section ref={sectionRef} className="industries-section">
      <div className="industries-container">
        <div className={`industries-label ${isVisible ? 'animate-label' : ''}`}>INDUSTRIES</div>
        <h2 className={`industries-title ${isVisible ? 'animate-title' : ''}`}>Industries We Serve</h2>
        <div className="industries-grid">
          {industries.map((industry, index) => (
            <div
              key={industry.id}
              className={`industry-card ${industry.featured ? 'featured' : ''} ${isVisible ? 'animate-card' : ''}`}
              style={{ transitionDelay: `${0.3 + index * 0.1}s` }}
            >
              <div className="industry-icon">
                {renderIcon(industry.icon)}
              </div>
              <h3 className="industry-title">{industry.title}</h3>
              <p className="industry-description">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;


