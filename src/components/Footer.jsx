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

const LinkedinIcon = ({ size = 24, ...props }) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-brand">
          <h3 className="footer-logo">P. CYRIL RAJ</h3>
          <p className="footer-sub text-muted">B.Tech ECE Student // KLH Aziz Nagar</p>
          <p className="footer-tagline">"Learning. Building. Exploring."</p>
        </div>

        <div className="footer-nav">
          <span className="footer-lbl">// NAVIGATION</span>
          <div className="footer-nav-links">
            <a href="#about" onClick={(e) => { e.preventDefault(); handleNavClick('about'); }}>About</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); handleNavClick('skills'); }}>Skills</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); handleNavClick('projects'); }}>Projects</a>
            <a href="#education" onClick={(e) => { e.preventDefault(); handleNavClick('education'); }}>Education</a>
            <a href="#achievements" onClick={(e) => { e.preventDefault(); handleNavClick('achievements'); }}>Achievements</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}>Contact</a>
          </div>
        </div>

        <div className="footer-socials">
          <span className="footer-lbl">// CHANNELS</span>
          <div className="social-links-wrap">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="social-btn placeholder-link"
              title="Placeholder - Add your GitHub link"
            >
              <GithubIcon size={16} />
              <span>ADD GITHUB URL</span>
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="social-btn placeholder-link"
              title="Placeholder - Add your LinkedIn link"
            >
              <LinkedinIcon size={16} />
              <span>ADD LINKEDIN URL</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom container">
        <span className="copy-text">© {currentYear} P. CYRIL RAJ. ALL RIGHTS RESERVED.</span>
        <span className="tech-spec">SYS_BUILD_VER: 2.0.0_REACT</span>
      </div>
    </footer>
  );
}
