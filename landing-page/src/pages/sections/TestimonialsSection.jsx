import React, { useState, useEffect, useRef } from 'react';
import './TestimonialsSection.css';

const TestimonialsSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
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
  
  const testimonials = [
    {
      id: 1,
      name: 'Ava Lee',
      text: 'Excellent support — quick, friendly, and knowledgeable reps.',
      featured: false
    },
    {
      id: 2,
      name: 'Michael Chen',
      text: 'The VoIP quality is outstanding. Crystal clear calls every time.',
      featured: false
    },
    {
      id: 3,
      name: 'Sarah Johnson',
      text: 'Cost-effective solution that scaled perfectly with our growth.',
      featured: false
    },
    {
      id: 4,
      name: 'David Martinez',
      text: 'Implementation was seamless. Our team was up and running in days.',
      featured: false
    },
    {
      id: 5,
      name: 'Emily Rodriguez',
      text: '24/7 support has been a game-changer for our global operations.',
      featured: false
    },
    {
      id: 6,
      name: 'James Wilson',
      text: 'Best communication platform we\'ve used. Highly recommend!',
      featured: false
    },
    {
      id: 7,
      name: 'Lisa Anderson',
      text: 'The analytics dashboard gives us insights we never had before.',
      featured: false
    },
    {
      id: 8,
      name: 'Robert Taylor',
      text: 'Reliable service with excellent uptime. No complaints!',
      featured: false
    },
    {
      id: 9,
      name: 'Jennifer Brown',
      text: 'Security features give us peace of mind for sensitive communications.',
      featured: false
    },
    {
      id: 10,
      name: 'Christopher Davis',
      text: 'Easy integration with our existing systems. Perfect fit!',
      featured: false
    }
  ];

  return (
    <section ref={sectionRef} className="testimonials-section">
      <div className="testimonials-container">
        <h2 className={`testimonials-title ${isVisible ? 'animate-title' : ''}`}>Join with our customers happy</h2>
        <p className={`testimonials-subtitle ${isVisible ? 'animate-subtitle' : ''}`}>
          Real feedback from businesses that trust us to power their communication every day.
        </p>
        <div className="testimonials-grid">
          {testimonials.slice(currentPage * 4, currentPage * 4 + 4).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`testimonial-card ${testimonial.featured ? 'featured' : ''} ${isVisible ? 'animate-card' : ''}`}
              style={{ transitionDelay: `${0.3 + index * 0.1}s` }}
            >
              <div className="testimonial-avatar">
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=640A0C&color=ffffff&size=128&bold=true`}
                  alt={testimonial.name}
                  className="avatar-image"
                />
              </div>
              <h3 className="testimonial-name">{testimonial.name}</h3>
              <p className="testimonial-text">{testimonial.text}</p>
            </div>
          ))}
        </div>
        <div className="testimonials-dots">
          {[0, 1, 2].map((pageIndex) => (
            <div
              key={pageIndex}
              className={`dot ${currentPage === pageIndex ? 'active' : ''}`}
              onClick={() => setCurrentPage(pageIndex)}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

