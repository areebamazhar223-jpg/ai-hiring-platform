function SiteFooter({ setPage }) {
  return (
    <div className="home-page site-footer-shell">
      <footer className="footer-section">
        <div className="container">
          <div className="footer-top">
            <div>
              <span className="footer-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
              <h2>Find work that moves you forward.</h2>
              <p>Explore opportunities matched to your skills and goals.</p>
            </div>
            <button
              className="footer-cta"
              onClick={() => setPage("jobs")}
            >
              Browse jobs
            </button>
          </div>

          <div className="row g-4 footer-links-row">
            <div className="col-lg-4">
              <div className="footer-brand">
                <button className="footer-logo" onClick={() => setPage("home")}>
                  <span className="brand-icon">AI</span>
                  <span className="brand-name">Hire<span>AI</span></span>
                </button>
                <p className="footer-description">
                  An AI-powered hiring platform connecting talented people with meaningful opportunities.
                </p>
                <div className="footer-socials" aria-label="Social links">
                  <a href="https://www.linkedin.com" aria-label="LinkedIn">in</a>
                  <a href="https://github.com" aria-label="GitHub">GH</a>
                </div>
              </div>
            </div>

            <div className="col-6 col-lg-2">
              <h6>Platform</h6>
              <button onClick={() => setPage("jobs")}>Browse jobs</button>
              <button onClick={() => setPage("signup")}>Create account</button>
              <button onClick={() => setPage("login")}>Log in</button>
              <button onClick={() => setPage("dashboard")}>Dashboard</button>
            </div>

            <div className="col-6 col-lg-2">
              <h6>Explore</h6>
              <button onClick={() => setPage("jobs")}>Technology</button>
              <button onClick={() => setPage("jobs")}>Data &amp; AI</button>
              <button onClick={() => setPage("jobs")}>Design</button>
              <button onClick={() => setPage("jobs")}>Customer support</button>
            </div>

            <div className="col-6 col-lg-2">
              <h6>For employers</h6>
              <button onClick={() => setPage("signup")}>Join HireAI</button>
              <button onClick={() => setPage("employer-dashboard")}>Hiring dashboard</button>
              <button onClick={() => setPage("post-job")}>Post a job</button>
            </div>

            <div className="col-6 col-lg-2">
              <h6>For candidates</h6>
              <button onClick={() => setPage("dashboard")}>Candidate dashboard</button>
              <button onClick={() => setPage("my-applications")}>My applications</button>
              <button onClick={() => setPage("signup")}>Create a profile</button>
            </div>
          </div>

          <div className="footer-bottom">
            <p>Copyright 2026 HireAI. All rights reserved.</p>
            <span>Built to connect people with opportunity.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default SiteFooter;
