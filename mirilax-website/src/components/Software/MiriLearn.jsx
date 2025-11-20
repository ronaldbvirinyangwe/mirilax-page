import React, { useState } from 'react';
import { useNavigate,Link } from "react-router-dom";
import '../division.css';

const MiriLearn = () => {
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
          <h1 className="division-title">MiriLearn</h1>
          <blockquote className="vision-statement">
            "Empower your future through innovative educational technology."
          </blockquote>
        </header>

        <section className="section">
          <h3>Overview</h3>
          <p>MiriLearn is a full-featured school management system designed to simplify administration, optimize learning, and connect the wider school community (students, teachers, parents, and staff).</p>
        </section>

        <section id="features" className="section">
          <h3>Core Features</h3>
          <div className="cards-grid">
            <div className="card">
              <h4>Student Management</h4>
              <p>Manages enrollment, attendance, grades, and comprehensive student profiles.</p>
            </div>
            <div className="card">
              <h4>Teacher & Staff Management</h4>
              <p>Schedules, assignment management, payroll, and staff performance tracking in a centralized platform.</p>
            </div>
            <div className="card">
              <h4>Academic Management</h4>
              <p>Tools for curriculum planning, timetable setup, exam scheduling, and grade management.</p>
            </div>
            <div className="card">
              <h4>Communication Hub</h4>
              <p>Instant messaging, school-wide announcements, and notifications keep all stakeholders connected.</p>
            </div>
            <div className="card">
              <h4>Financial Management</h4>
              <p>Handles fee collection, invoicing, expenses, and generates detailed financial reports.</p>
            </div>
            <div className="card">
              <h4>Reports & Analytics</h4>
              <p>Provides actionable, data-driven reports about attendance, performance, budgeting, and school operations.</p>
            </div>
          </div>
        </section>

        <section className="section">
          <h3>Key Modules/Portals</h3>
          <div className="cards-grid">
            <div className="card">
              <h4>Student Portal</h4>
              <p>Students can track grades, view attendance and assignments, and communicate with teachers.</p>
            </div>
            <div className="card">
              <h4>Teacher Portal</h4>
              <p>Enables class management, assignment posting, grade recording, and student progress tracking.</p>
            </div>
            <div className="card">
              <h4>Parent Portal</h4>
              <p>Real-time updates for parents about their child’s academic progress and attendance.</p>
            </div>
          </div>
        </section>

        <section id="pricing" className="section">
          <h3>Pricing (Sample)</h3>
          <div className="cards-grid">
            <div className="card">
              <h4>Starter</h4>
              <p className="muted">Basic software license + small hardware pack</p>
              <strong>$100 / mo</strong>
            </div>
            <div className="card">
              <h4>Pro</h4>
              <p className="muted">Advanced analytics & device management</p>
              <strong>$180 / mo</strong>
            </div>
            <div className="card">
              <h4>Enterprise</h4>
              <p className="muted">Full deployment + SLAs</p>
              <strong>Custom</strong>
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

export default MiriLearn;