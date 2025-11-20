import React, { useState } from 'react';
import { useNavigate,Link } from "react-router-dom";
import '../division.css';

const ChikoroAI = () => {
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
          <h1 className="division-title">Chikoro AI</h1>
          <blockquote className="vision-statement">
            "A Zimbabwean‑developed AI tutoring chatbot, created to help students with academic work, especially homework, in a way that’s accessible and culturally relevant."
          </blockquote>
        </header>

        <section className="section">
          <h3>Overview</h3>
          <p>Chikoro AI is a Zimbabwean‑developed AI tutoring platform, created to help students with academic work, especially homework, in a way that’s accessible and culturally relevant. <br />The mission is to revolutionize education in Zimbabwe (and potentially more broadly) by providing AI-driven learning support, making quality tutoring more accessible.</p>
        </section>

        <section id="features" className="section">
          <h3>Key Features & Strengths</h3>
          <div className="cards-grid">
            <div className="card">
              <h4>Homework Help & Explanations</h4>
              <p>Chikoro AI helps students understand and solve homework problems and explains complex concepts in a way that’s easy to digest.</p>
            </div>
            <div className="card">
              <h4>Bilingual Support</h4>
              <p>Offers support in both Shona and English, which makes it more accessible to Zimbabwean students. This bilingual design helps bridge language barriers in education.</p>
            </div>
            <div className="card">
              <h4>Accessibility</h4>
              <p>Designed to work even in areas with limited internet connectivity. It can provide 24/7 support, unlike human tutors who have time constraints.</p>
            </div>
            <div className="card">
              <h4>Localized & Culturally Relevant</h4>
              <p>Chikoro AI is home-grown, meaning it can be tailored to the Zimbabwean curriculum, languages, and student needs.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <h3>Broader Significance / Impact</h3>
          <div className="cards-grid">
            <div className="card">
              <h4>EdTech Innovation in Africa</h4>
              <p>Chikoro AI is a strong example of locally built EdTech, showing how African students/entrepreneurs can lead in applying AI in education relevant to their context.</p>
            </div>
            <div className="card">
              <h4>Potential for Educational Equity</h4>
              <p>By supporting students in rural or under-resourced settings (especially where qualified tutors are scarce), Chikoro AI could narrow the learning gap.</p>
            </div>
            <div className="card">
              <h4>Language Preservation & Inclusion</h4>
              <p>The support for Shona is not just a convenience — it’s a way of including students who are more comfortable in their native language, which can improve learning outcomes.</p>
            </div>
          </div>
        </section>

        <section id="pricing" className="section">
          <h3>Pricing</h3>
          <div className="cards-grid">
            <div className="card">
              <h4>Subscription</h4>
              <p className="muted">$5 / student / month</p>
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

export default ChikoroAI;