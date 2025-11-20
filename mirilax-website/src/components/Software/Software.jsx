import React, { useState } from 'react';
import { useNavigate,Link } from "react-router-dom";
import './Software.css';

const Software = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
    const divisions = [
    { title: "Software Products", icon: "software", path: "/software" },
    { title: "Tablets", icon: "tablets", path: "/tablets" },
    { title: "Smart Interactive Boards", icon: "boards", path: "/boards" },
    { title: "Network & Camera Installations", icon: "network", path: "/network" },
  ];

  return (
    <div className="division-container software-division">
      <nav className="software-nav">
        <div className="logo">Mirilax</div>
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <span onClick={() => navigate("/")}>Home</span>
          <span className='contact-button' onClick={() => navigate("/")}>Contact Us</span>
        </div>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger"></span>
        </button>
      </nav>

      <div className="software-content">
        <header className="division-header">
          <h1 className="software-title">Software Products</h1>
          <blockquote className="vision-statement">
            "Interactive software for modern classrooms."
          </blockquote>
        </header>
        <section className="specialization-section">
          <div className="services-grid">
            <div className="service-card" onClick={() => navigate("/chikoro-ai")}>
              <h3 className="service-title">Chikoro AI</h3>
              <ul className="specialty-list">
                <li>AI chatbot for students in Zimbabwe.</li>
                <li>Helps with homework.</li>
                <li>Supports Shona and English.</li>
                <li>Works in areas with limited internet.</li>
              </ul>
            </div>
            <div className="service-card" onClick={() => navigate("/mirilearn")}>
              <h3 className="service-title">MiriLearn</h3>
              <ul className="specialty-list">
                <li>A comprehensive school management system.</li>
                <li>Manages student information, teacher operations, academics, and finances.</li>
                <li>Features portals for students, teachers, and parents.</li>
                <li>Includes reporting and analytics tools.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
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

export default Software;