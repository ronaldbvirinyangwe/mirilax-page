import React, { useState } from 'react';
import '../division.css';
import { useNavigate,Link } from 'react-router-dom';

const Boards = () => {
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
          <h1 className="division-title">Smart Interactive Boards</h1>
          <blockquote className="vision-statement">
            "Multi-touch displays, annotation tools and LMS integrations for active learning."
          </blockquote>
        </header>
        <section className="section">
          <div className="cards-grid">
            <div className="card">
              <img src="https://picsum.photos/seed/board/800/400" alt="Boards" />
              <h4>86-inch Interactive Board Touch Monitor</h4>
              <ul>
                <li>Brand new BOE/LG original A grade panel</li>
                <li>UHD 4K 3840*2160 Resolution</li>
                <li>Built-in 20 points sensitive IR touch</li>
                <li>Built-in tempered glass</li>
                <li>Android OS: Android 11 version, 4G RAM, 32G storage</li>
                <li>Professional wireless projection built in</li>
              </ul>
              <h5>Optional Components</h5>
              <ul>
                <li>AG Glass (Anti-glare glass)</li>
                <li>VC Module (48mp camera with 8 microphones, auto tracking)</li>
                <li>OPS Windows OS: Intel i7-6th Gen. CPU, DDR4-4G RAM, 128G SSD(60HZ) (Other options: i3-6th Gen, i5-6th Gen available)</li>
                <li>HDT1 USB Wireless Transmitter</li>
                <li>Mobile stand</li>
              </ul>
              <h5>Free Parts & Software</h5>
              <ul>
                <li>Remote control, wall bracket, 2x touch pens, power cord, etc.</li>
                <li>Whiteboard software, screen sharing software, WiFi mirroring.</li>
                <li>CERTIFICATES: Certified HDMI adopter, ENERGY STAR, ISO9001/14001, etc.</li>
              </ul>
            </div>
            <div className="card">
              <img src="https://picsum.photos/seed/board2/800/400" alt="Boards" />
              <h4>75-inch Interactive Board Touch Monitor</h4>
              <ul>
                <li>Brand new BOE/LG original A grade panel</li>
                <li>UHD 4K 3840*2160 Resolution</li>
                <li>Built-in 20 points sensitive IR touch</li>
                <li>Built-in tempered glass</li>
                <li>Android OS: Android 11 version, 4G RAM, 32G storage</li>
                <li>Professional wireless projection built in</li>
              </ul>
              <h5>Optional Components</h5>
              <ul>
                <li>AG Glass (Anti-glare glass)</li>
                <li>VC Module (48mp camera with 8 microphones, auto tracking)</li>
                <li>OPS Windows OS: Intel i7-6th Gen. CPU, DDR4-4G RAM, 128G SSD(60HZ) (Other options: i3-6th Gen, i5-6th Gen available)</li>
                <li>HDT1 USB Wireless Transmitter</li>
                <li>Mobile stand</li>
              </ul>
              <h5>Free Parts & Software</h5>
              <ul>
                <li>Remote control, wall bracket, 2x touch pens, power cord, etc.</li>
                <li>Whiteboard software, screen sharing software, WiFi mirroring.</li>
                <li>CERTIFICATES: Certified HDMI adopter, ENERGY STAR, ISO9001/14001, etc.</li>
              </ul>
            </div>
            <div className="card">
              <img src="https://picsum.photos/seed/board3/800/400" alt="Boards" />
              <h4>65-inch Interactive Board Touch Monitor</h4>
              <ul>
                <li>Brand new BOE/LG original A grade panel</li>
                <li>UHD 4K 3840*2160 Resolution</li>
                <li>Built-in 20 points sensitive IR touch</li>
                <li>Built-in tempered glass</li>
                <li>Android OS: Android 11 version, 4G RAM, 32G storage</li>
                <li>Professional wireless projection built in</li>
              </ul>
              <h5>Optional Components</h5>
              <ul>
                <li>AG Glass (Anti-glare glass)</li>
                <li>VC Module (48mp camera with 8 microphones, auto tracking)</li>
                <li>OPS Windows OS: Intel i7-6th Gen. CPU, DDR4-4G RAM, 128G SSD(60HZ) (Other options: i3-6th Gen, i5-6th Gen available)</li>
                <li>HDT1 USB Wireless Transmitter</li>
                <li>Mobile stand</li>
              </ul>
              <h5>Free Parts & Software</h5>
              <ul>
                <li>Remote control, wall bracket, 2x touch pens, power cord, etc.</li>
                <li>Whiteboard software, screen sharing software, WiFi mirroring.</li>
                <li>CERTIFICATES: Certified HDMI adopter, ENERGY STAR, ISO9001/14001, etc.</li>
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

export default Boards;