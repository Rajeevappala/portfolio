import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { scrollToSection } from '../../animations/scrollController';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-wordmark">
            Rajeev Appala
            <span>.</span>
          </span>
          <span className="footer-meta">
            © {new Date().getFullYear()} Rajeev Appala. All rights reserved.
          </span>
        </div>

        <div className="footer-actions">
          <nav className="footer-links" aria-label="Social links">
            <a href={`mailto:${PROFILE.links.email}`} className="footer-link">
              Email
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub
            </a>
          </nav>

          <button
            type="button"
            className="footer-top-btn"
            onClick={() => scrollToSection('#hero', 0)}
          >
            <span>Back to top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
