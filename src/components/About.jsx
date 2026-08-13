import React from 'react';

export default function About() {
  return (
    <section id="about" className="section-padding container">
      <div className="section-header">
        <div className="section-title-wrap">
          <span className="section-num">01 / ABOUT</span>
          <h2 className="section-title">ABOUT ME</h2>
        </div>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>MODE: EXPLORING</span>
        </div>
      </div>

      <div className="grid-2">
        <div className="about-narrative">
          <p className="about-lead">
            I am a second-year B.Tech Electronics and Communication Engineering student at KLH Aziz Nagar, interested in exploring the intersection of electronics, software, artificial intelligence, robotics, IoT, and intelligent systems.
          </p>
          <p className="about-text">
            My engineering journey is driven by learning, building, exploration, and experimentation. I enjoy understanding how hardware circuits and physical sensors can be driven by intelligent software algorithms to interact with the real world.
          </p>
          <p className="about-text">
            During my first year, I explored robotics concepts through LEGO-based simulation/robotics activities, and participated in hackathons to test my skills and collaborate with peers on solving problems under strict constraints.
          </p>
        </div>

        <div className="about-principles panel">
          <h3 className="panel-title">LEARNING DIRECTIVES</h3>
          <ul className="principles-list">
            <li>
              <span className="bullet">[01]</span>
              <div>
                <strong>Systems Integration</strong>
                <p>Bridging physical analog/digital electronics with modern software layers.</p>
              </div>
            </li>
            <li>
              <span className="bullet">[02]</span>
              <div>
                <strong>Intelligent Systems</strong>
                <p>Applying machine learning algorithms to process data from environmental sensors.</p>
              </div>
            </li>
            <li>
              <span className="bullet">[03]</span>
              <div>
                <strong>Hands-on Prototyping</strong>
                <p>Building real/conceptual models for robotics, IoT, and automated warning systems.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
