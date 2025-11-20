import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./homepage.css";
import {assets} from "../../assets/assets";
import { useNavigate } from "react-router-dom";

const Homepage = () => {
   const navigate = useNavigate();
  const divisions = [
    { title: "Software Products", icon: "software", path: "/software" },
    { title: "Tablets", icon: "tablets", path: "/tablets" },
    { title: "Smart Interactive Boards", icon: "boards", path: "/boards" },
    { title: "Network & Camera Installations", icon: "network", path: "/network" },
  ];


  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="main-nav">
        <div className="logo">Mirilax Instructional Technologies</div>
        <div className={`nav-link ${menuOpen ? "active" : ""}`}>
          <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/software")}>Software</span>
          <span onClick={() => navigate("/tablets")}>Tablets</span>
          <span onClick={() => navigate("/boards")}>Boards</span>
          <span onClick={() => navigate("/network")}>Network</span>
          <span className='contact-button' onClick={() => navigate("/")}>Contact Us</span>
        </div>
        </div>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger"></span>
        </button>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <span className="pre-heading">Welcome to Mirilax Instructional Technologies</span>
          <h1 className="hero-heading">
          Cinematic, scroll-led instructional experiences for modern classrooms
          </h1>
          <p className="hero-description">
          We supply software, tablets, smart interactive boards, and full network & camera installations tailored for educational institutions.
          </p>
          <div className="hero-cta">
            <button className="primary-button">
              <span onClick={() => navigate("/media")}>Discover Our Solutions</span>
              <svg className="button-icon" viewBox="0 0 24 24">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </button>
            <button className="secondary-button">
              <span>Our Work</span>
            </button>
          </div>
        </div>
        <div className="hero-image">
        <video className="hero-video" autoPlay muted loop playsInline>
  <source src={assets.video} type="video/webm" />
</video>
          <div className="image-placeholder">
            <img src={assets.workplace} alt="" />
          </div>
        </div>
      </section>

      {/* Divisions Section */}
      <section id="divisions" className="services-section">
        <div className="section-header">
          <span className="section-tag">Our Expertise</span>
          <h2 className="section-title">Our Divisions</h2>
          <p className="section-description">
            From advertising to research, our independent yet interconnected
            divisions deliver comprehensive corporate communication solutions.
          </p>
        </div>
        <div className="services-grid">
          {divisions.map((division, index) => (
            <Link key={index} to={division.path} className="service-card">
              <div className="service-icon">
                {getServiceIcon(division.icon)}
              </div>
              <h3 className="service-title">{division.title}</h3>
              <p className="service-description">
                Discover how {division.title} empowers your business through
                targeted strategies and creative execution.
              </p>
              <span className="service-link">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Projects / Work Section */}
      <section id="work" className="section reveal">
        <h3>Selected Work</h3>
        <p style={{color: 'var(--muted)'}}>Case studies showcasing deployments and outcomes.</p>

        <div className="cards-grid">
          <div className="card reveal">
            <img src="https://picsum.photos/seed/case1/800/400" alt="" />
            <h4>Citywide Tablet Rollout</h4>
            <p>Deployed 1,200 managed tablets across 35 schools with training and support.</p>
          </div>
          <div className="card reveal">
            <img src="https://picsum.photos/seed/case2/800/400" alt="" />
            <h4>Board Integration Project</h4>
            <p>Installed interactive boards and integrated with school's LMS to improve engagement.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-content">
          <div className="contact-info">
            <span className="section-tag">Get in Touch</span>
            <h2 className="section-title">Let's Start a Conversation</h2>
            <p className="section-description">
              Connect with us to learn how Mirilax’s integrated communication
              solutions can elevate your brand.
            </p>
            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon">✉️</div>
                <p>contact@mirilax.org</p>
              </div>
              <div className="contact-method">
                <div className="method-icon">📞</div>
                <p>+263 77 601 7839</p>
              </div>
            </div>
          </div>
          <div className="contact-form-container">
            <form className="contact-form">
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Your Name"
                  aria-label="Your Name"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  aria-label="Your Email"
                />
              </div>
              <input type="text" placeholder="Subject" aria-label="Subject" />
              <textarea
                placeholder="Your Message"
                aria-label="Your Message"
              ></textarea>
              <button type="submit" className="primary-button">
                <span>Send Message</span>
                <svg className="button-icon" viewBox="0 0 24 24">
                  <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-top">
          <div className="footer-container">
            <div className="footer-company">
              <div className="footer-logo">Mirilax Instructional Technologies</div>
              <p className="footer-description">
              Interactive hardware • Software • Installations
              </p>
              <div className="social-links">
                <a href="#" className="social-link" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="social-link" aria-label="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="social-link" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="social-link" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Divisions</h4>
                <ul>
                  {divisions.map((division, index) => (
                    <li key={index}>
                      <Link to={division.path}>{division.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <ul>
                  <li>
                    <a href="#">About Us</a>
                  </li>
                  <li>
                    <a href="#">Our Work</a>
                  </li>
                  <li>
                    <a href="#">Careers</a>
                  </li>
                  <li>
                    <a href="#">Contact</a>
                  </li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Resources</h4>
                <ul>
                  <li>
                    <a href="#">Blog</a>
                  </li>
                  <li>
                    <a href="#">Case Studies</a>
                  </li>
                  <li>
                    <a href="#">FAQ</a>
                  </li>
                  <li>
                    <a href="#">Privacy Policy</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Mirilax Instructional Technologies. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

// Helper function to render SVG icons for divisions/services
const getServiceIcon = (iconName) => (
  <svg width="24" height="24" viewBox="0 0 24 24">
    <circle
      cx="12"
      cy="12"
      r="10"
      fill="var(--primary-color)"
      fillOpacity="0.2"
    />
    <path
      d="M12 6v6l4 2"
      stroke="var(--primary-color)"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

export default Homepage;
