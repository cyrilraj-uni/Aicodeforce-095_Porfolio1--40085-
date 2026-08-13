import React from 'react';
import { BookOpen, Cpu, RefreshCw } from 'lucide-react';

export default function Certifications() {
  const roadmapItems = [
    { name: "Programming Fundamentals", topics: "Java, Python, C, Algorithms", status: "Ongoing Practice" },
    { name: "Electronics & Circuit Design", topics: "Analog Circuits, Digital Logic, RF Conditioning", status: "Academic Focus" },
    { name: "Robotics & Simulation", topics: "LEGO Simulation, Kinematics, Swarm Concepts", status: "Exploring" },
    { name: "Internet of Things (IoT)", topics: "Sensor Networks, Mesh Communication, Edge Nodes", status: "Exploring" },
    { name: "Machine Learning (AI/ML)", topics: "Ensemble Models, Explainable AI, SHAP, Python ML", status: "Active Learning" },
    { name: "Web Development", topics: "React, CSS Layouts, Responsive Interface Design", status: "Active Learning" },
    { name: "Embedded Systems", topics: "Microcontrollers, Sensor Interfacing, Edge AI", status: "Planned Focus" },
    { name: "Computer Vision", topics: "Lightweight YOLO-tiny models, OpenCV Concepts", status: "Planned Focus" }
  ];

  return (
    <section id="certifications" className="section-padding container">
      <div className="section-header">
        <div className="section-title-wrap">
          <span className="section-num">06 / LEARNING</span>
          <h2 className="section-title">CERTIFICATIONS & CONTINUOUS LEARNING</h2>
        </div>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>MODE: LEARNING</span>
        </div>
      </div>

      <div className="learning-intro-card panel">
        <div className="card-left">
          <BookOpen size={24} className="icon-accent" />
          <div>
            <h3>Learning Pipeline Statement</h3>
            <p>
              To maintain absolute transparency and compliance, certifications are not listed until verified. 
              Below is the structured roadmap of active domains I am currently learning, experimenting with, and building towards.
            </p>
          </div>
        </div>
      </div>

      <div className="learning-grid grid-2">
        {roadmapItems.map((item, idx) => (
          <div key={idx} className="learning-card panel">
            <div className="learning-card-header">
              <div className="learning-status-indicator">
                <RefreshCw size={12} className="spin-slow" />
                <span>{item.status.toUpperCase()}</span>
              </div>
              <h3 className="learning-domain-title">{item.name}</h3>
            </div>
            <div className="learning-topics-box">
              <span className="topics-lbl">TARGET_CONCEPTS:</span>
              <p className="topics-list-text">{item.topics}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
