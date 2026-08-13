import React from 'react';
import profileImg from '../assets/profile.jpg';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section container">
      <div className="hero-grid">
        {/* Left Side: Copy and Actions */}
        <div className="hero-content">
          <span className="tech-label uppercase-label">SECOND-YEAR B.TECH ECE STUDENT</span>
          <h1 className="hero-title">P. Cyril Raj</h1>
          <p className="hero-statement">
            Exploring the intersection of electronics, software, robotics, AI and IoT.
          </p>
          <p className="hero-description">
            I am a second-year Electronics and Communication Engineering student at KLH Aziz Nagar, interested in building practical technology through hardware integrations, intelligent systems, and software interfaces.
          </p>
          <div className="hero-buttons">
            <button onClick={() => scrollToSection('projects')} className="btn btn-primary">
              VIEW PROJECTS
            </button>
            <a href="/resume.html" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              DOWNLOAD RESUME
            </a>
            <button onClick={() => scrollToSection('contact')} className="btn btn-secondary">
              CONTACT ME
            </button>
          </div>
        </div>

        {/* Right Side: Engineering System Profile Card */}
        <div className="hero-visual">
          <div className="system-profile-panel">
            <div className="panel-corner-label">SYS_PROFILE_01</div>
            
            <div className="profile-header">
              <div className="avatar-placeholder">
                <img src={profileImg} alt="P. Cyril Raj" className="avatar-img" />
              </div>
              <div className="profile-meta">
                <h3 className="profile-name">P. CYRIL RAJ</h3>
                <span className="profile-title">ECE / ROBOTICS / IoT</span>
              </div>
            </div>

            <div className="profile-grid">
              <div className="profile-item">
                <span className="lbl">CURRENT_MODE</span>
                <span className="val text-highlight">EXPLORING</span>
              </div>
              <div className="profile-item">
                <span className="lbl">LOCATION</span>
                <span className="val">KLH AZIZ NAGAR</span>
              </div>
              <div className="profile-item">
                <span className="lbl">SPECIALIZATION</span>
                <span className="val">ELECTRONICS & COMM</span>
              </div>
              <div className="profile-item">
                <span className="lbl">CURRENT_YEAR</span>
                <span className="val">B.TECH 2ND YEAR</span>
              </div>
            </div>

            <div className="profile-focus-box">
              <span className="lbl">CORE_FOCUS_AREAS</span>
              <div className="focus-tags">
                <span className="tag">AI / ML</span>
                <span className="tag">ROBOTICS</span>
                <span className="tag">IoT</span>
                <span className="tag">ELECTRONICS</span>
              </div>
            </div>

            <div className="sys-lines">
              <div className="sys-line"></div>
              <div className="sys-line animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
