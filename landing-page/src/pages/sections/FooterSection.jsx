import React from 'react';
import './FooterSection.css';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const FooterSection = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-column footer-about">
            <h2 className="footer-logo">DialEdge</h2>
            <p className="footer-description">
              Dial Edge Telecom provides reliable global VoIP and communication services, powered by strong telecom alliances and advanced infrastructure connecting businesses worldwide with clarity and trust.
            </p>
            <div className="footer-social">
              <a href="#" className="social-button" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="#" className="social-button" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="social-button" aria-label="Instagram">
                <FaInstagram />
              </a>
            </div>
          </div>

          <div className="footer-column footer-company">
            <h3 className="footer-heading">Company</h3>
            <ul className="footer-links">
              <li><a href="#">About</a></li>
              <li><a href="#">Service</a></li>
              <li><a href="#">How It Work</a></li>
              <li><a href="#">Pricing</a></li>
            </ul>
          </div>

          <div className="footer-column footer-service">
            <h3 className="footer-heading">Service</h3>
            <ul className="footer-links">
              <li><a href="#">Internet Service</a></li>
              <li><a href="#">Phone Service</a></li>
              <li><a href="#">Wireless Network</a></li>
              <li><a href="#">Managed Service</a></li>
            </ul>
          </div>

          <div className="footer-column footer-contact">
            <h3 className="footer-heading">Contact</h3>
            <div className="footer-contact-info">
              <p>Phone: +1 855-608-8058 238</p>
              <p>email: Info@dialedgetelecom.com</p>
              <p>Preston Rd. Inglewood,</p>
              <p>Maine 98380</p>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>
        
        <div className="footer-copyright">
          <p>© 2025 DialEdge - All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;


