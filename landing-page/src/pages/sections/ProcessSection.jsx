import React, { useState, useEffect, useRef } from 'react';
import './ProcessSection.css';

const ProcessSection = () => {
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

  const processSteps = [
    {
      id: 1,
      stepLabel: 'Step 01',
      title: 'Planning & Briefing',
      description: 'We begin by understanding your business goals and communication challenges. Our team then recommends the right VoIP, DID, or call center solution—ensuring you get only what you need, nothing unnecessary.'
    },
    {
      id: 2,
      stepLabel: 'Step 02',
      title: 'Execution',
      description: 'Once set up, our platform integrates smoothly into your existing workflow. With minimal downtime and easy-to-use tools, your team can start handling calls, managing numbers, and analyzing reports from day one.'
    },
    {
      id: 3,
      stepLabel: 'Step 03',
      title: 'Evaluation',
      description: 'Our job doesn\'t end after setup. With 24/7 expert support, regular monitoring, and scalable options, we make sure your communication system grows with your business—secure, reliable, and always optimized.'
    }
  ];

  return (
    <section ref={sectionRef} className="process-section">
      <div className="process-container">
        <div className={`process-label ${isVisible ? 'animate-label' : ''}`}>HOW WE WORK</div>
        <h2 className={`process-title ${isVisible ? 'animate-title' : ''}`}>
          <span className="process-title-blue">Simple Process,</span>{' '}
          <span className="process-title-red">Powerful Results</span>
        </h2>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <div key={step.id} className={`process-card ${isVisible ? 'animate-card' : ''}`} style={{ transitionDelay: `${0.4 + index * 0.15}s` }}>
              <div className="process-card-accent"></div>
              <div className="process-step-label">{step.stepLabel}</div>
              <h3 className="process-card-title">{step.title}</h3>
              <p className="process-card-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;


