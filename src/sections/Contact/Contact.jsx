import { useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import SectionLabel from '../../components/SectionLabel/SectionLabel';
import './Contact.css';

export default function Contact({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div>
          <SectionLabel text="GET IN TOUCH" tone="dark" />
          <h2 className="editorial-heading contact-heading">
            Great things begin with{' '}
            <span className="editorial-italic">a conversation.</span>
          </h2>
          <p className="contact-lead">
            Open to professional connections, collaborations and opportunities in
            software and data engineering.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${PROFILE.links.email}`} className="btn-primary">
              <Mail size={15} aria-hidden="true" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              className="btn-secondary"
              onClick={handleCopyEmail}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={onOpenResume}
            >
              <FileText size={14} aria-hidden="true" />
              <span>View Resume</span>
            </button>
          </div>
        </div>

        <div className="contact-panel">
          <div className="contact-row">
            <div>
              <div className="contact-row-label">Email</div>
              <div className="contact-row-value">{PROFILE.links.email}</div>
            </div>
            <a href={`mailto:${PROFILE.links.email}`} className="contact-link-btn">
              <span>Mail</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-row">
            <div>
              <div className="contact-row-label">LinkedIn</div>
              <div className="contact-row-value">linkedin.com/in/sairajeevappala</div>
            </div>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-link-btn"
            >
              <span>Connect</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-row">
            <div>
              <div className="contact-row-label">GitHub</div>
              <div className="contact-row-value">github.com/Rajeevappala</div>
            </div>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="contact-link-btn"
            >
              <span>Explore</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-row">
            <div>
              <div className="contact-row-label">Location</div>
              <div className="contact-row-value">{PROFILE.location}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
