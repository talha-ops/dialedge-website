import React, { useState } from 'react';
import FooterSection from './sections/FooterSection';
import './Pricing.css';

const Pricing = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contactNo: '',
    websiteUrl: '',
    companyName: '',
    description: '',
    queryAbout: ''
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
      const response = await fetch('http://localhost:5000/api/pricing', {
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
          websiteUrl: '',
          companyName: '',
          description: '',
          queryAbout: ''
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
    <div className="pricing-page">
      {/* Hero Section */}
      <section className="pricing-hero">
        <div className="pricing-hero-background">
          <div className="pricing-orb pricing-orb-1"></div>
          <div className="pricing-orb pricing-orb-2"></div>
          <div className="pricing-orb pricing-orb-3"></div>
        </div>
        <div className="pricing-hero-content">
          <div className="pricing-badge">Get Your Custom Pricing</div>
          <h1 className="pricing-hero-title">
            Flexible Pricing Plans
            <span className="pricing-title-accent"> Tailored for You</span>
          </h1>
          <p className="pricing-hero-description">
            Request a personalized quote or explore our flexible pricing options. 
            Fill out the form below and our team will get back to you with the best solution.
          </p>
        </div>
      </section>

      {/* Pricing Options Cards */}
      <section className="pricing-options-section">
        <div className="pricing-container">
          <div className="pricing-options-grid">
            <div className="pricing-option-card">
              <div className="pricing-option-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
              </div>
              <h3 className="pricing-option-title">Free Quote</h3>
              <p className="pricing-option-description">
                Get a personalized quote based on your specific needs and requirements.
              </p>
            </div>

            <div className="pricing-option-card pricing-option-featured">
              <div className="featured-badge">Popular</div>
              <div className="pricing-option-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                  <line x1="9" y1="3" x2="9" y2="21"/>
                  <line x1="15" y1="3" x2="15" y2="21"/>
                </svg>
              </div>
              <h3 className="pricing-option-title">Flexible Flatrate</h3>
              <p className="pricing-option-description">
                Enjoy predictable monthly pricing with our flexible flat-rate plans.
              </p>
            </div>

            <div className="pricing-option-card">
              <div className="pricing-option-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
              </div>
              <h3 className="pricing-option-title">Flexible NPNX Deck</h3>
              <p className="pricing-option-description">
                Advanced pricing structure with NPA-NXX based rates for maximum flexibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="pricing-form-section">
        <div className="pricing-container">
          <div className="pricing-form-wrapper">
            <div className="pricing-form-header">
              <h2 className="pricing-form-title">Request Your Pricing</h2>
              <p className="pricing-form-subtitle">
                Tell us about your needs and we'll provide you with the best pricing solution
              </p>
            </div>

            <form className="pricing-form" onSubmit={handleSubmit}>
              <div className="form-grid">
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
              </div>

              <div className="input-wrapper">
                <div className="select-wrapper-new">
                  <select
                    id="queryAbout"
                    name="queryAbout"
                    value={formData.queryAbout}
                    onChange={handleChange}
                    onFocus={() => handleFocus('queryAbout')}
                    onBlur={handleBlur}
                    className={`form-select-new ${focusedField === 'queryAbout' || formData.queryAbout ? 'focused' : ''}`}
                    required
                  >
                    <option value="">Select your query type</option>
                    <option value="GET A FREE QUOTE">GET A FREE QUOTE</option>
                    <option value="GET A FLEXIBLE FLATRATE">GET A FLEXIBLE FLATRATE</option>
                    <option value="GET A FLEXIBLE NPNX DECK">GET A FLEXIBLE NPNX DECK</option>
                  </select>
                  <label htmlFor="queryAbout" className="floating-label select-label-new">
                    Query About <span className="required-star">*</span>
                  </label>
                  <div className="select-arrow-new">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="input-wrapper">
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  onFocus={() => handleFocus('description')}
                  onBlur={handleBlur}
                  className={`form-textarea-new ${focusedField === 'description' || formData.description ? 'focused' : ''}`}
                  rows="5"
                  required
                ></textarea>
                <label htmlFor="description" className="floating-label textarea-label-new">
                  Description <span className="required-star">*</span>
                </label>
              </div>

              {submitStatus === 'success' && (
                <div className="pricing-message pricing-success">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Your request has been submitted successfully! We'll get back to you soon.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="pricing-message pricing-error">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <span>Something went wrong. Please try again later.</span>
                </div>
              )}

              <button 
                type="submit" 
                className="pricing-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <svg className="pricing-spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 11-6.219-8.56"/>
                    </svg>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Request</span>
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

export default Pricing;