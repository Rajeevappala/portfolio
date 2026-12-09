import { useState } from 'react';
import { ExternalLink, Lock } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import SectionLabel from '../../components/SectionLabel/SectionLabel';
import ProjectDemoWindow from '../../components/ProjectDemoWindow/ProjectDemoWindow';
import './Projects.css';

export default function Projects() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeBeat, setActiveBeat] = useState(0);

  const project = PROJECTS[selectedIdx];
  const progressPct = ((selectedIdx + 1) / PROJECTS.length) * 100;

  const beats = [
    { label: 'The Problem', text: project.problem },
    { label: 'What I Built', text: project.whatIBuilt },
    { label: 'The Result', text: project.result },
  ];

  const handleSelectProject = (idx) => {
    setSelectedIdx(idx);
    setActiveBeat(0);
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="projects-top">
          <div>
            <SectionLabel text="CORE CASE STUDIES" tone="dark" />
            <h2 className="editorial-heading projects-heading">
              Engineering in <span className="editorial-italic">depth.</span>
            </h2>
          </div>

          <div className="projects-tabs" role="tablist" aria-label="Core projects">
            {PROJECTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === selectedIdx}
                className={`projects-tab ${idx === selectedIdx ? 'projects-tab--active' : ''}`}
                onClick={() => handleSelectProject(idx)}
              >
                <span>{item.index}</span>
                <span>{item.shortName}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="projects-progress-track" aria-hidden="true">
          <div
            className="projects-progress-fill"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="projects-grid">
          <div>
            <div className="projects-cat">{project.category}</div>
            <h3 className="projects-title">{project.title}</h3>
            <p className="projects-hook">{project.hook}</p>

            <div className="projects-beats">
              {beats.map((beat, idx) => (
                <button
                  key={beat.label}
                  type="button"
                  className={`projects-beat ${
                    activeBeat === idx ? 'projects-beat--active' : ''
                  }`}
                  onClick={() => setActiveBeat(idx)}
                >
                  <div className="projects-beat-label">{beat.label}</div>
                  <p className="projects-beat-text">{beat.text}</p>
                </button>
              ))}
            </div>

            <div className="projects-stack">
              {project.stack.map((tech) => (
                <span key={tech} className="projects-stack-chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="projects-links">
              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <span>GitHub Profile</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="projects-internal-note">
                  <Lock size={12} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" />
                  Internal organization application (source private)
                </span>
              )}

              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="projects-browser-sticky">
            <ProjectDemoWindow
              key={project.id}
              project={project}
              activeBeat={activeBeat}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
