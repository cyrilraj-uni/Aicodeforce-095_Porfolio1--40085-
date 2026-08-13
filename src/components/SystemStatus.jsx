import React from 'react';

const sectionModeMap = {
  hero: { mode: "STANDBY", focus: "INTEGRATION", next: "EXPLORE PORTFOLIO" },
  about: { mode: "EXPLORING", focus: "BIOGRAPHY", next: "REVIEW SKILLS" },
  skills: { mode: "LEARNING", focus: "ACQUISITION", next: "INSPECT PROJECTS" },
  projects: { mode: "BUILDING", focus: "PROTOTYPING", next: "CHECK EDUCATION" },
  education: { mode: "DEVELOPING", focus: "FOUNDATIONS", next: "BROWSE ACTIVITIES" },
  achievements: { mode: "VERIFYING", focus: "PARTICIPATION", next: "INITIATE CONTACT" },
  contact: { mode: "CONNECTING", focus: "COMMUNICATION", next: "SEND TRANSMISSION" }
};

export default function SystemStatus({ activeSection }) {
  const currentInfo = sectionModeMap[activeSection] || sectionModeMap.hero;

  return (
    <div className="system-status-panel">
      <div className="panel-header">
        <div className="status-dot pulse"></div>
        <span>CYRIL_SYSTEM_v2.0</span>
      </div>
      
      <div className="panel-content">
        <div className="status-row">
          <span className="lbl">SYS_STATUS</span>
          <span className="val text-active">ACTIVE</span>
        </div>
        <div className="status-row">
          <span className="lbl">CURR_MODE</span>
          <span className="val highlight">{currentInfo.mode}</span>
        </div>
        <div className="status-row">
          <span className="lbl">SYS_FOCUS</span>
          <span className="val">{currentInfo.focus}</span>
        </div>
        <div className="status-row">
          <span className="lbl">NEXT_STEP</span>
          <span className="val text-next">{currentInfo.next}</span>
        </div>
      </div>
      
      <div className="panel-footer">
        <span>LOC: KLH_AZIZ_NAGAR_IN</span>
      </div>
    </div>
  );
}
