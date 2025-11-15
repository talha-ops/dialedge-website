import React, { useState } from 'react';
import FooterSection from './sections/FooterSection';
import './ContactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contactNo: '',
    teamsId: '',
    websiteUrl: '',
    companyName: ''
  });

  const [focusedField, setFocusedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFocus = (fieldName) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          contactNo: '',
          teamsId: '',
          websiteUrl: '',
          companyName: ''
        });
      } else {
        console.error('Error response:', data);
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page-new">
      {/* Animated Background Section */}
      <section className="contact-visual-section">
        <div className="visual-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
          <div className="grid-pattern"></div>
        </div>
        <div className="visual-content">
          <div className="visual-badge">Get In Touch</div>
          <h1 className="visual-title">
            Let's Build Something
            <span className="title-highlight"> Amazing Together</span>
          </h1>
          <p className="visual-description">
            We're here to help you find the perfect communication solution. 
            Fill out the form and let's start a conversation.
          </p>
          <div className="contact-quick-info">
            <div className="quick-info-item">
              <div className="quick-info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <div className="quick-info-label">Phone</div>
                <div className="quick-info-value">+1 855-608-8058</div>
              </div>
            </div>
            <div className="quick-info-item">
              <div className="quick-info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <div className="quick-info-label">Email</div>
                <div className="quick-info-value">Info@dialedgetelecom.com</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="contact-form-section-new">
        <div className="form-container-new">
          <div className="form-card">
            <div className="form-header">
              <h2 className="form-title">Send us a message</h2>
              <p className="form-subtitle">We'll respond within 24 hours</p>
            </div>

            <form className="contact-form-new" onSubmit={handleSubmit}>
              <div className="form-row-new">
                <div className="input-wrapper">
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    onFocus={() => handleFocus('firstName')}
                    onBlur={handleBlur}
                    className={`form-input-new ${focusedField === 'firstName' || formData.firstName ? 'focused' : ''}`}
                    required
                  />
                  <label htmlFor="firstName" className="floating-label">
                    First Name <span className="required-star">*</span>
                  </label>
                </div>
                <div className="input-wrapper">
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    onFocus={() => handleFocus('lastName')}
                    onBlur={handleBlur}
                    className={`form-input-new ${focusedField === 'lastName' || formData.lastName ? 'focused' : ''}`}
                    required
                  />
                  <label htmlFor="lastName" className="floating-label">
                    Last Name <span className="required-star">*</span>
                  </label>
                </div>
              </div>

              <div className="form-row-new">
                <div className="input-wrapper">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus('email')}
                    onBlur={handleBlur}
                    className={`form-input-new ${focusedField === 'email' || formData.email ? 'focused' : ''}`}
                    required
                  />
                  <label htmlFor="email" className="floating-label">
                    Email Address <span className="required-star">*</span>
                  </label>
                </div>
                <div className="input-wrapper">
                  <input
                    type="tel"
                    id="contactNo"
                    name="contactNo"
                    value={formData.contactNo}
                    onChange={handleChange}
                    onFocus={() => handleFocus('contactNo')}
                    onBlur={handleBlur}
                    className={`form-input-new ${focusedField === 'contactNo' || formData.contactNo ? 'focused' : ''}`}
                    required
                  />
                  <label htmlFor="contactNo" className="floating-label">
                    Contact Number <span className="required-star">*</span>
                  </label>
                </div>
              </div>

              <div className="input-wrapper">
                <input
                  type="text"
                  id="teamsId"
                  name="teamsId"
                  value={formData.teamsId}
                  onChange={handleChange}
                  onFocus={() => handleFocus('teamsId')}
                  onBlur={handleBlur}
                  className={`form-input-new ${focusedField === 'teamsId' || formData.teamsId ? 'focused' : ''}`}
                />
                <label htmlFor="teamsId" className="floating-label">
                  Teams ID <span className="optional-text">(Optional)</span>
                </label>
              </div>

              <div className="input-wrapper">
                <input
                  type="url"
                  id="websiteUrl"
                  name="websiteUrl"
                  value={formData.websiteUrl}
                  onChange={handleChange}
                  onFocus={() => handleFocus('websiteUrl')}
                  onBlur={handleBlur}
                  className={`form-input-new ${focusedField === 'websiteUrl' || formData.websiteUrl ? 'focused' : ''}`}
                  required
                />
                <label htmlFor="websiteUrl" className="floating-label">
                  Website URL <span className="required-star">*</span>
                </label>
              </div>

              <div className="input-wrapper">
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  onFocus={() => handleFocus('companyName')}
                  onBlur={handleBlur}
                  className={`form-input-new ${focusedField === 'companyName' || formData.companyName ? 'focused' : ''}`}
                  required
                />
                <label htmlFor="companyName" className="floating-label">
                  Company Name <span className="required-star">*</span>
                </label>
              </div>

              {submitStatus === 'success' && (
                <div className="form-message-new form-success-new">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Message sent successfully! We'll get back to you soon.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="form-message-new form-error-new">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <span>Something went wrong. Please try again.</span>
                </div>
              )}

              <button 
                type="submit" 
                className="submit-button-new"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <svg className="spinner-new" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 11-6.219-8.56"/>
                    </svg>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <FooterSection />
    </div>
  );
};

export default ContactUs;
