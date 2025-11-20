import React, { useState } from 'react';
import '../division.css';
import { useNavigate,Link } from 'react-router-dom';

const Tablets = () => {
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
      <nav className="software-nav">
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
          <h1 className="division-title">Tablets</h1>
          <blockquote className="vision-statement">
            "Classroom-ready tablets with management tools and long battery life for busy schools."
          </blockquote>
        </header>
        <section className="section">
          <div className="cards-grid">
            <div className="card">
              <img src="https://picsum.photos/seed/tablet/800/400" alt="Tablets" />
              <h4>CM824 Ultra</h4>
              <ul>
                <li>CPU: MTK6735 Quad-core 1.3GHZ Cortex-A53</li>
                <li>RAM: 8GB (original: 1.5GB)</li>
                <li>ROM: 512GB (original: 32GB)</li>
                <li>WiFi: 2.4G 802.11a/b/g/n</li>
                <li>SIM: GSM: 850/900/1800/1900MHz, WCDMA: 2100/1900/850MHz</li>
                <li>5G: (original: 3G)</li>
                <li>Camera: Front 5MP (original: 2MP)/Rear 8MP (original: 5MP)</li>
                <li>OS: Showing 15 (original: Android 8.1)</li>
                <li>Screen: 8 inch 800*1280 IPS600TN</li>
                <li>Battery: 8000mAh (original: 3200mAh), 3.5hours</li>
                <li>Colors: Black, Gray, Blue, Green</li>
              </ul>
              <h5>Package</h5>
              <ul>
                <li>1*UK adatper</li>
                <li>1*TYPE-C Charing cable</li>
                <li>1*OTG adapter</li>
                <li>1*Multi-language manual</li>
                <li>1*Warranty card</li>
                <li>1*Certificate</li>
                <li>1*Leather case</li>
                <li>1*Stylus</li>
                <li>1*Screen Protector</li>
                <li>1*Bluetooth Keyboard</li>
                <li>1*Bluetooth Mouse</li>
                <li>1*W atch</li>
                <li>1*Keychain</li>
              </ul>
              <h4>Price: $86.00</h4>
            </div>
          </div>
          <div style={{color: 'var(--text-muted)', marginTop: '2rem'}}>
            <p>Note: The extra $6 per tablet is occasioned by airfreight charges.</p>
            <p>Delivery is between 10-14 days excluding customs clearance time.</p>
            <p>60% down payment required on placing the order and 40% payable on delivery.</p>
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

export default Tablets;