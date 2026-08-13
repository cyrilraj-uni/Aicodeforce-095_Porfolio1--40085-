import React from 'react';
import { Cpu, Wifi, Brain, Camera, Music, Activity } from 'lucide-react';

export default function Interests() {
  const techInterests = [
    { name: "Robotics", desc: "Intrigued by kinematic models, microcontrollers, and physical automation.", icon: <Cpu size={18} /> },
    { name: "IoT Systems", desc: "Connecting environmental sensors and constructing wireless communication relays.", icon: <Wifi size={18} /> },
    { name: "AI / ML Exploration", desc: "Understanding predictive classifiers, feature attributions, and neural models.", icon: <Brain size={18} /> },
    { name: "Photography", desc: "An emerging personal interest in documenting environments, architecture, and light dynamics.", icon: <Camera size={18} /> }
  ];

  const personalInterests = [
    { name: "Basketball", desc: "Fosters focus, endurance, quick decision making, and team synchronization.", icon: <Activity size={18} /> },
    { name: "Badminton", desc: "Keeps reflexes sharp and offers high-energy recreational balance.", icon: <Activity size={18} /> },
    { name: "Music", desc: "Listening to music helps streamline focus while programming and reviewing schematics.", icon: <Music size={18} /> }
  ];

  return (
    <section id="interests" className="section-padding container">
      <div className="section-header">
        <div className="section-title-wrap">
          <span className="section-num">07 / INTERESTS</span>
          <h2 className="section-title">BEYOND THE CLASSROOM</h2>
        </div>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>MODE: EXPLORING</span>
        </div>
      </div>

      <div className="interests-sections-wrap">
        {/* Technical Focus Grid */}
        <div className="interests-block">
          <h3 className="interests-subtitle">// TECHNICAL EXPLORATIONS</h3>
          <div className="interests-grid grid-2">
            {techInterests.map((item, idx) => (
              <div key={idx} className="interest-item panel">
                <div className="interest-header">
                  <div className="interest-icon">{item.icon}</div>
                  <h4 className="interest-name">{item.name}</h4>
                </div>
                <p className="interest-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Personal Focus Grid */}
        <div className="interests-block">
          <h3 className="interests-subtitle">// PERSONAL RECREATION</h3>
          <div className="interests-grid grid-3">
            {personalInterests.map((item, idx) => (
              <div key={idx} className="interest-item panel lighter-card">
                <div className="interest-header">
                  <div className="interest-icon text-muted">{item.icon}</div>
                  <h4 className="interest-name">{item.name}</h4>
                </div>
                <p className="interest-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
