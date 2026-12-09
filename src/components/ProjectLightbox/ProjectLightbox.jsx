import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import ProjectDemoWindow from '../ProjectDemoWindow/ProjectDemoWindow';
import './ProjectLightbox.css';

export default function ProjectLightbox({ project, onClose }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    previousFocusRef.current = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-dialog">
        <div className="lightbox-head">
          <div>
            <div className="lightbox-cat">{project.category}</div>
            <h3 id="lightbox-project-title" className="lightbox-title">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Close project preview"
          >
            <X size={18} />
          </button>
        </div>

        <ProjectDemoWindow project={project} activeBeat={1} />

        <div className="lightbox-highlights">
          {project.highlights.map((item) => (
            <div key={item} className="lightbox-highlight">
              {item}
            </div>
          ))}
        </div>

        <div className="lightbox-footer">
          <div className="lightbox-stack">
            {project.stack.map((tech) => (
              <span key={tech} className="lightbox-chip">
                {tech}
              </span>
            ))}
          </div>
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <span>View on GitHub</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
