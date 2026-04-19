import './App.css'

function App() {
  return (
    <div className="landing">
      <header className="topbar">
        <a href="#" className="brand" aria-label="NeuroVision Care home">
          NeuroVision Care
        </a>
        <nav className="topnav" aria-label="Primary">
          <a href="#services" className="btn btn-tertiary">
            Services
          </a>
          <a href="#contact" className="btn btn-ghost">
            Book Screening
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section section-soft">
          <div className="hero-grid">
            <div className="hero-left">
              <p className="eyebrow">AI-Assisted Brain Health Services</p>
              <h1>Early Brain Tumor Detection with Calm, Clinical Precision</h1>
            </div>
            <div className="hero-right">
              <p className="lead">
                We provide rapid MRI interpretation support, specialist-validated
                findings, and clear next-step guidance for care teams and
                families.
              </p>
              <div className="hero-actions">
                <a href="#services" className="btn btn-primary">
                  Explore Services
                </a>
                <a href="#safe-path" className="btn btn-secondary">
                  View Safe Path
                </a>
              </div>
            </div>
          </div>
          <ul className="hero-stats" aria-label="Key clinical metrics">
            <li>
              <strong>&lt; 2h</strong>
              <span>Average report turnaround</span>
            </li>
            <li>
              <strong>24/7</strong>
              <span>Urgent case intake support</span>
            </li>
            <li>
              <strong>98%</strong>
              <span>Specialist-reviewed report consistency</span>
            </li>
          </ul>
        </section>

        <section id="services" className="section section-elevated">
          <h2>Our Core Services</h2>
          <div className="grid">
            <article className="card">
              <h3>MRI Tumor Screening</h3>
              <p>
                Automated lesion detection and region highlighting for faster,
                clearer radiology workflows.
              </p>
            </article>
            <article className="card">
              <h3>Specialist Validation</h3>
              <p>
                Neuro-radiologist review confirms model output and strengthens
                clinical decision confidence.
              </p>
            </article>
            <article className="card">
              <h3>Progress Monitoring</h3>
              <p>
                Longitudinal imaging comparisons help track tumor evolution and
                treatment response.
              </p>
            </article>
          </div>
        </section>

        <section id="safe-path" className="section">
          <h2>The Safe-Path Care Journey</h2>
          <div className="safe-path" role="list" aria-label="Care progress tracker">
            <article className="path-step is-active" role="listitem">
              <span className="path-pill">Active</span>
              <h3>Initial MRI Intake</h3>
              <p>
                Securely upload scans and clinical context to start immediate
                triage and assessment.
              </p>
            </article>
            <article className="path-step" role="listitem">
              <span className="path-pill">Upcoming</span>
              <h3>AI + Specialist Review</h3>
              <p>
                Model-supported lesion detection is verified by neuro-radiology
                specialists for confidence.
              </p>
            </article>
            <article className="path-step" role="listitem">
              <span className="path-pill">Upcoming</span>
              <h3>Clinical Decision Brief</h3>
              <p>
                Teams receive a concise summary with risk indicators and
                recommended follow-up direction.
              </p>
            </article>
          </div>
        </section>

        <section id="contact" className="section cta section-elevated">
          <h2>Need an Urgent Review?</h2>
          <p>
            Our team is ready to help with time-sensitive assessments and
            coordinated specialist support.
          </p>
          <a
            href="mailto:appointments@neurovisioncare.com"
            className="btn btn-primary"
          >
            Contact Clinical Team
          </a>
          <small>
            This service supports clinical workflows and does not replace direct
            medical diagnosis by a licensed physician.
          </small>
        </section>
      </main>
    </div>
  )
}

export default App