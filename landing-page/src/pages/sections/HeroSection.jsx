import React, { useEffect, useState } from "react";
import "./HeroSection.css";

export default function HeroSection() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <section className="hero-section">
      {/* ===== NAVBAR (NEW) ===== */}
      <nav className="hero-nav">
        <div className="nav-left">
          <div className="brand-pill">Home</div>

          <ul className="nav-links">
            <li>About Us</li>
            <li>Features</li>
            <li>Blog</li>
          </ul>
        </div>

        <div className="nav-right">
          <div className="search-pill">
            <input className="search-input" placeholder="Search..." />
          </div>
          <button className="signup-btn">Sign Up</button>
        </div>
      </nav>

      <div className="hero-bg-container">
        <img src="/bg.png" alt="Background" className="hero-bg" />
        <img src="/ribbon.png" alt="Ribbon" className="hero-ribbon" />

        {/* Phone */}
        <img
          src="/phone.png"
          alt="Phone"
          className={`phone-image ${animate ? "animate" : ""}`}
        />

        {/* Spheres */}
        <img
          src="/upper-sphere.png"
          alt="Upper Sphere"
          className={`sphere upper ${animate ? "animate" : ""}`}
        />
        <img
          src="/lower-sphere.png"
          alt="Lower Sphere"
          className={`sphere lower ${animate ? "animate" : ""}`}
        />
      </div>

      {/* ===== HERO CONTENT (UPDATED LEFT-ALIGNED) ===== */}
      <div className="hero-content hero-content--left">
        <h1>
          Global VoIP & <br />
          Communication <br />
          Solutions You Can Trust
        </h1>

        <div className="hero-cta-row">
          <button className="cta-btn">Start Your Project</button>
          <div className="cta-deco" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  );
}