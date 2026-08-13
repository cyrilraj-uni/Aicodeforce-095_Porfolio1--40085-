import React from 'react';
import { educationData } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="section-padding container">
      <div className="section-header">
        <div className="section-title-wrap">
          <span className="section-num">04 / EDUCATION</span>
          <h2 className="section-title">ACADEMIC JOURNEY</h2>
        </div>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>MODE: DEVELOPING</span>
        </div>
      </div>

      <div className="education-timeline">
        {educationData.map((item, idx) => (
          <div key={idx} className="timeline-item">
            <div className="timeline-marker">
              <div className="marker-dot"></div>
              <div className="marker-line"></div>
            </div>
            
            <div className="timeline-content panel">
              <div className="timeline-header">
                <div>
                  <span className="tech-label">{item.status}</span>
                  <h3 className="degree-title">{item.degree}</h3>
                  <span className="institution-name">{item.institution}</span>
                </div>
                <span className="timeline-period">{item.period}</span>
              </div>

              <div className="timeline-details">
                {item.details.map((detail, dIdx) => (
                  <p key={dIdx} className="timeline-detail-text">
                    • {detail}
                  </p>
                ))}
              </div>

              {item.focusAreas && (
                <div className="education-focus">
                  <span className="focus-label">ACADEMIC FOCUS AREAS:</span>
                  <div className="focus-tags">
                    {item.focusAreas.map((area, aIdx) => (
                      <span key={aIdx} className="tech-badge">{area}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
