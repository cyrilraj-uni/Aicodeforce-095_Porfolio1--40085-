import React from 'react';
import { skillsData } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section-padding container">
      <div className="section-header">
        <div className="section-title-wrap">
          <span className="section-num">02 / SKILLS</span>
          <h2 className="section-title">TECHNICAL SKILLS</h2>
        </div>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>MODE: LEARNING</span>
        </div>
      </div>

      <div className="skills-grid grid-3">
        {skillsData.map((categoryObj, idx) => (
          <div key={idx} className="skills-category-card panel">
            <h3 className="category-title">{categoryObj.category}</h3>
            
            <div className="skills-list">
              {categoryObj.skills.map((skill, sIdx) => (
                <div key={sIdx} className="skill-row">
                  <span className="skill-name">{skill.name}</span>
                  <span className={`skill-level-badge level-${skill.level.toLowerCase().replace(/\s+/g, '-')}`}>
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
