import { useEffect, useRef } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { CERTIFICATIONS } from '../../data/certifications';
import './ResumeModal.css';

export default function ResumeModal({ open, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="resume-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="resume-sheet">
        <div className="resume-topbar">
          <div>
            <h3 id="resume-modal-title" className="resume-name">
              {PROFILE.name}
            </h3>
            <div className="resume-sub">
              {PROFILE.location} • {PROFILE.links.email} • linkedin.com/in/sairajeevappala • github.com/Rajeevappala
            </div>
          </div>
          <div className="resume-actions">
            <a
              href={PROFILE.links.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-view-btn"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span>View Resume</span>
            </a>
            <a
              href={PROFILE.links.resumePdf}
              download="Rajeev_Appala_Resume.pdf"
              className="resume-print-btn"
            >
              <Download size={14} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <button
              ref={closeRef}
              type="button"
              className="resume-close-btn"
              onClick={onClose}
              aria-label="Close resume view"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-section">
          <div className="resume-section-title">Professional Summary</div>
          <p style={{ margin: 0, fontSize: '0.94rem' }}>{PROFILE.summary}</p>
        </div>

        <div className="resume-section">
          <div className="resume-section-title">Professional Experience</div>
          <div className="resume-item">
            <div className="resume-item-head">
              <span>Associate Software Engineer — GaintPro Software Technologies</span>
              <span className="resume-item-meta">May 2026 – Present • Hyderabad, India</span>
            </div>
            <ul className="resume-list">
              <li>Develop and maintain responsive front-end application features and UIs using React.js, Vite, and modern JavaScript.</li>
              <li>Integrate RESTful APIs and asynchronous data services with structured input validation, state management, and error handling.</li>
              <li>Collaborate in Agile sprint workflows with code reviews, task estimations, and Git/GitHub version control.</li>
            </ul>
          </div>
          <div className="resume-item">
            <div className="resume-item-head">
              <span>Process Associate — Genpact</span>
              <span className="resume-item-meta">November 2025 – April 2026 • Hyderabad, India</span>
            </div>
            <ul className="resume-list">
              <li>Reviewed and moderated high-volume user-generated digital content under strict data privacy and platform safety guidelines.</li>
              <li>Consistently met daily operational productivity and quality targets while escalating high-risk boundary cases.</li>
            </ul>
          </div>
        </div>

        <div className="resume-section">
          <div className="resume-section-title">Verified Projects</div>
          {PROJECTS.map((proj) => (
            <div key={proj.id} className="resume-item">
              <div className="resume-item-head">
                <span>{proj.title}</span>
                <span className="resume-item-meta">{proj.period}</span>
              </div>
              <p style={{ margin: '0.3rem 0', fontSize: '0.9rem' }}>{proj.whatIBuilt}</p>
            </div>
          ))}
        </div>

        <div className="resume-section">
          <div className="resume-section-title">Education</div>
          <div className="resume-item">
            <div className="resume-item-head">
              <span>B.E. in Automobile Engineering — Maturi Venkata Subba Rao Engineering College</span>
              <span className="resume-item-meta">2020 – 2024 • CGPA: 7.68 / 10</span>
            </div>
          </div>
          <div className="resume-item">
            <div className="resume-item-head">
              <span>Intermediate (MPC) — Sri Gayatri Junior College, Hyderabad</span>
              <span className="resume-item-meta">2018 – 2020 • 88.6%</span>
            </div>
          </div>
          <div className="resume-item">
            <div className="resume-item-head">
              <span>SSC — Shivani High School, Miryalaguda</span>
              <span className="resume-item-meta">2018 • CGPA: 9.0 / 10</span>
            </div>
          </div>
        </div>

        <div className="resume-section">
          <div className="resume-section-title">Completed Certifications</div>
          <ul className="resume-list">
            {CERTIFICATIONS.map((c) => (
              <li key={c.id}>
                <strong>{c.name}</strong> — {c.focus}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
