import React from 'react';
import { hackathonsData } from '../data/hackathons';
import { Award } from 'lucide-react';

export default function Hackathons() {
  return (
    <section id="achievements" className="section-padding container">
      <div className="section-header">
        <div className="section-title-wrap">
          <span className="section-num">05 / ACHIEVEMENTS</span>
          <h2 className="section-title">HACKATHONS & ENGAGEMENTS</h2>
        </div>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>MODE: DEVELOPING</span>
        </div>
      </div>

      <div className="hackathons-grid grid-2">
        {hackathonsData.map((item, idx) => (
          <div key={idx} className="hackathon-card panel">
            <div className="hackathon-card-header">
              <div className="award-icon-wrap">
                <Award size={20} className="icon-accent" />
              </div>
              <div className="hackathon-meta">
                <h3 className="hackathon-title">{item.title}</h3>
                <span className="hackathon-role">{item.role} // {item.period}</span>
              </div>
            </div>

            <p className="hackathon-desc">{item.description}</p>

            <div className="hackathon-outcomes">
              <span className="outcomes-label">PARTICIPATION_HIGHLIGHTS:</span>
              <ul className="outcomes-list">
                {item.outcomes.map((outcome, oIdx) => (
                  <li key={oIdx}>
                    <span className="list-arrow">»</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
