import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Braces,
  Cloud,
  Code2,
  Database,
  Flame,
  GitBranch,
  HardDrive,
  Layers,
  Radio,
  Send,
  Server,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import { PIPELINE_STAGES, SKILL_CATEGORIES, SKILLS, TIER_LABELS } from '../../data/skills';
import SectionLabel from '../../components/SectionLabel/SectionLabel';
import './Skills.css';

function TechLogo({ icon }) {
  switch (icon) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 11v5a1.8 1.8 0 0 1-3 1.3M16.8 11.7a2 2 0 0 0-2.6-.3c-.9.6-.7 1.8.4 2.2l1.2.5c1.1.4 1.3 1.7.3 2.4a2.3 2.3 0 0 1-2.8-.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <path d="M12 3c-3 0-3.5 1.3-3.5 2.8v2.2h7v1H6.8C4.8 9 3.5 10.4 3.5 12.8s1.3 3.7 3.3 3.7H8v-2.1c0-1.6 1.2-2.9 3-2.9h5c1.4 0 2.5-1.1 2.5-2.5V5.8C18.5 4.2 16 3 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.45" />
          <path d="M12 21c3 0 3.5-1.3 3.5-2.8V16h-7v-1h8.7c2 0 3.3-1.4 3.3-3.8s-1.3-3.7-3.3-3.7H16v2.1c0 1.6-1.2 2.9-3 2.9H8c-1.4 0-2.5 1.1-2.5 2.5v3.2C5.5 19.8 8 21 12 21Z" fill="none" stroke="currentColor" strokeWidth="1.45" />
        </svg>
      );
    case 'azure':
    case 'adf':
    case 'synapse':
      return (
        <svg viewBox="0 0 24 24" className="tech-svg" aria-hidden="true">
          <path d="M13.2 4 6.5 18.5h4.2l1.6-3.7h5.2l1.4 3.7h2.6L13.2 4Zm-.4 8.5 1.9-4.4 1.8 4.4h-3.7Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case 'databricks':
      return <Layers size={16} className="tech-svg" aria-hidden="true" />;
    case 'spark':
      return <Flame size={16} className="tech-svg" aria-hidden="true" />;
    case 'adls':
      return <HardDrive size={16} className="tech-svg" aria-hidden="true" />;
    case 'etl':
      return <Workflow size={16} className="tech-svg" aria-hidden="true" />;
    case 'eventhubs':
      return <Radio size={16} className="tech-svg" aria-hidden="true" />;
    case 'sql':
    case 'sqlserver':
    case 'azuresql':
    case 'postgresql':
    case 'mysql':
      return <Database size={16} className="tech-svg" aria-hidden="true" />;
    case 'htmlcss':
      return <Code2 size={16} className="tech-svg" aria-hidden="true" />;
    case 'nodejs':
    case 'express':
      return <Server size={16} className="tech-svg" aria-hidden="true" />;
    case 'api':
      return <Braces size={16} className="tech-svg" aria-hidden="true" />;
    case 'vite':
      return <Zap size={16} className="tech-svg" aria-hidden="true" />;
    case 'git':
    case 'github':
      return <GitBranch size={16} className="tech-svg" aria-hidden="true" />;
    case 'postman':
      return <Send size={16} className="tech-svg" aria-hidden="true" />;
    case 'vscode':
      return <Terminal size={16} className="tech-svg" aria-hidden="true" />;
    case 'powerbi':
      return <BarChart3 size={16} className="tech-svg" aria-hidden="true" />;
    default:
      return <Cloud size={16} className="tech-svg" aria-hidden="true" />;
  }
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.filterLabel })),
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const isFilteredSingle = activeFilter !== 'all';

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="skills-header">
          <div>
            <SectionLabel text="TECHNICAL TOOLKIT" tone="dark" />
            <h2 className="editorial-heading skills-heading">
              Tools of <span className="editorial-italic">my craft.</span>
            </h2>
            <p className="skills-subtitle">
              Building applications. Exploring data. Engineering solutions.
            </p>
          </div>

          <div className="skills-tier-legend" aria-label="Experience context">
            <span className="skills-legend-pill">
              <span className="skills-dot skills-dot--pro" aria-hidden="true" />
              Professional
            </span>
            <span className="skills-legend-pill">
              <span className="skills-dot skills-dot--proj" aria-hidden="true" />
              Projects
            </span>
            <span className="skills-legend-pill">
              <span className="skills-dot skills-dot--learn" aria-hidden="true" />
              Active Learning
            </span>
          </div>
        </div>

        <div className="skills-filters" role="tablist" aria-label="Filter skills by category">
          {FILTER_OPTIONS.map((opt) => {
            const active = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`skills-filter-btn ${active ? 'skills-filter-btn--active' : ''}`}
                onClick={() => setActiveFilter(opt.id)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className={`skills-bento ${isFilteredSingle ? 'skills-bento--single' : ''}`}>
          {visibleCategories.map((cat) => {
            const catSkills = SKILLS.filter((s) => s.category === cat.id);
            const cardSpanClass = isFilteredSingle
              ? 'bento-card--full'
              : `bento-card--${cat.id}`;

            return (
              <article
                key={cat.id}
                className={`bento-card ${cardSpanClass} ${
                  cat.featured ? 'bento-card--featured' : ''
                }`}
              >
                <div className="bento-card-top">
                  <div className="bento-card-meta">
                    <span className="bento-card-badge">{cat.badge}</span>
                    <span className="bento-card-count">{catSkills.length} tools</span>
                  </div>
                  <h3 className="bento-card-title">{cat.label}</h3>
                  <p className="bento-card-desc">{cat.description}</p>
                </div>

                {cat.id === 'data-engineering' && (
                  <div className="pipeline-box" aria-label="Illustrative Azure data pipeline">
                    <div className="pipeline-header">
                      <span className="pipeline-caption">
                        Illustrative Data Pipeline (Learning Focus)
                      </span>
                    </div>
                    <div className="pipeline-flow">
                      {PIPELINE_STAGES.map((stage, idx) => (
                        <div key={stage.id} className="pipeline-step-group">
                          <div className="pipeline-node">
                            <span className="pipeline-node-role">{stage.role}</span>
                            <span className="pipeline-node-name">{stage.label}</span>
                          </div>
                          {idx < PIPELINE_STAGES.length - 1 && (
                            <ArrowRight
                              size={14}
                              className="pipeline-arrow"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bento-tiles">
                  {catSkills.map((skill) => (
                    <div key={skill.id} className="tech-tile">
                      <span className="tech-tile-icon">
                        <TechLogo icon={skill.icon} />
                      </span>
                      <span className="tech-tile-name">{skill.name}</span>
                      <span
                        className={`tech-tile-tier tech-tile-tier--${skill.tier}`}
                        title={TIER_LABELS[skill.tier]}
                      >
                        {TIER_LABELS[skill.tier]}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
