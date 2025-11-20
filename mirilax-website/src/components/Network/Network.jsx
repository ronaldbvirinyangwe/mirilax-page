import React, { useState } from 'react';
import '../division.css';
import { useNavigate,Link } from 'react-router-dom';

const Network = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const divisions = [
    { title: "Software Products", icon: "software", path: "/software" },
    { title: "Tablets", icon: "tablets", path: "/tablets" },
    { title: "Smart Interactive Boards", icon: "boards", path: "/boards" },
    { title: "Network & Camera Installations", icon: "network", path: "/network" },
  ];

  return (
    <div className="division-container">
      <nav className="main-nav">
        <div className="logo">Mirilax</div>
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/software")}>Software</span>
          <span onClick={() => navigate("/tablets")}>Tablets</span>
          <span onClick={() => navigate("/boards")}>Boards</span>
          <span onClick={() => navigate("/network")}>Network</span>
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

      <div className="division-content">
        <header className="division-header">
          <h1 className="division-title">Network & Camera Installations</h1>
          <blockquote className="vision-statement">
            "Full network and camera installations for educational institutions."
          </blockquote>
        </header>
        <section className="section">
          <div className="cards-grid">
            <div className="card">
              <h4>Classroom CCTV Package</h4>
              <p>Installation of cameras, recording and remote monitoring for classrooms and corridors.</p>
            </div>
            <div className="card">
              <h4>Campus Network Setup</h4>
              <p>Design and deployment of wired/wireless networks including POE switches and Wi-Fi planning.</p>
            </div>
            <div className="card">
              <h4>WiFi 6 Upgrade Kit</h4>
              <p>Upgrade to WiFi 6 with mesh coverage for entire campus.</p>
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

export default Network;