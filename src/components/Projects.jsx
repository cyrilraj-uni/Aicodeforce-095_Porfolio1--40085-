import React, { useState } from 'react';
import { projects } from '../data/projects';
import { ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filters = ['ALL', 'ELECTRONICS', 'AI / ML', 'ROBOTICS', 'IoT', 'WEB / UI', 'PROGRAMMING'];

  const filteredProjects = activeFilter === 'ALL'
    ? projects
    : projects.filter(p => 
        p.category.toUpperCase() === activeFilter.toUpperCase() ||
        p.subcategory.toUpperCase().includes(activeFilter.toUpperCase())
      );

  return (
    <section id="projects" className="section-padding container">
      <div className="section-header">
        <div className="section-title-wrap">
          <span className="section-num">03 / PROJECTS</span>
          <h2 className="section-title">ENGINEERING ARCHIVE</h2>
        </div>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>MODE: BUILDING</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="project-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid grid-2">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card panel">
            <div className="card-top">
              <span className="project-num-label">// PROJECT_{project.id}</span>
              <span className="project-status-tag">{project.status}</span>
            </div>

            <div className="card-header-info">
              <span className="project-category-label">{project.subcategory}</span>
              <h3 className="project-card-title">{project.title}</h3>
            </div>

            <p className="project-desc">{project.description}</p>

            <div className="project-details-list">
              {project.details.map((detail, idx) => (
                <div key={idx} className="detail-item">
                  <span className="detail-arrow">↳</span>
                  <span className="detail-text">{detail}</span>
                </div>
              ))}
            </div>

            <div className="project-tech-tags">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="tech-badge">{tech}</span>
              ))}
            </div>

            <div className="project-links">
              <a
                href={project.link}
                onClick={(e) => { if (project.link === '#') e.preventDefault(); }}
                className={`proj-link ${project.link === '#' ? 'disabled' : ''}`}
                title={project.link === '#' ? 'Link not available' : 'View Project'}
              >
                <ExternalLink size={16} />
                <span>DEMO</span>
              </a>
              <a
                href={project.github === 'ADD GITHUB URL' ? '#' : project.github}
                onClick={(e) => { if (project.github === 'ADD GITHUB URL') e.preventDefault(); }}
                className={`proj-link ${project.github === 'ADD GITHUB URL' ? 'placeholder-link' : ''}`}
                title={project.github === 'ADD GITHUB URL' ? 'Placeholder - Add your GitHub link' : 'View Code'}
              >
                <GithubIcon size={16} />
                <span>{project.github === 'ADD GITHUB URL' ? 'ADD GITHUB URL' : 'SOURCE'}</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
