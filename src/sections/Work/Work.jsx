import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { createProjectExhibitCanvas } from '../../utils/canvasExhibits';
import SectionLabel from '../../components/SectionLabel/SectionLabel';
import './Work.css';

export default function Work({ onSelectProject }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartRef = useRef({ x: 0, y: 0, active: false });
  const swipedRef = useRef(false);

  // Generate crisp data-URL exhibit artwork once on mount for projects without screenshots/videos
  const exhibitUrls = useMemo(() => {
    if (typeof document === 'undefined') return {};
    const map = {};
    PROJECTS.forEach((proj) => {
      if (!proj.media.screenshot && !proj.media.videoDesktop) {
        const canvas = createProjectExhibitCanvas(
          {
            eyebrow: `${proj.index} / ${proj.category.toUpperCase()}`,
            title: proj.shortName,
            subtitle: proj.stack.slice(0, 4).join(' • '),
            badge: proj.period,
            metrics: proj.highlights.slice(0, 3),
            theme: proj.index === '02' ? 'dark' : 'blue',
          },
          1040,
          650
        );
        map[proj.id] = canvas.toDataURL('image/png');
      }
    });
    return map;
  }, []);

  const total = PROJECTS.length;
  const activeProject = PROJECTS[activeIndex];

  const getPositionClass = (idx) => {
    if (idx === activeIndex) return 'work-card--center';
    if (idx === (activeIndex - 1 + total) % total) return 'work-card--left';
    if (idx === (activeIndex + 1) % total) return 'work-card--right';
    return 'work-card--hidden';
  };

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    swipedRef.current = false;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      active: true,
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current.active || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current.active = false;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      swipedRef.current = true;
      if (dx < 0) {
        next();
      } else {
        prev();
      }
    }
  };

  const handleCardActivate = (project, idx, isCenter) => {
    if (swipedRef.current) {
      swipedRef.current = false;
      return;
    }
    if (isCenter) {
      onSelectProject(project);
    } else {
      setActiveIndex(idx);
    }
  };

  const activeVisualSrc =
    activeProject.media.screenshot || exhibitUrls[activeProject.id] || '';

  return (
    <section id="work" className="work-section">
      <div className="container">
        <div className="work-header">
          <div>
            <SectionLabel text="SELECTED WORK" tone="dark" />
            <h2 className="editorial-heading work-heading">
              Ideas <span className="editorial-italic">brought to life.</span>
            </h2>
          </div>

          <div className="work-counter" aria-live="polite">
            <strong>{activeProject.index}</strong> / 0{total}
          </div>
        </div>

        <div
          className="work-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects carousel"
          tabIndex={0}
          onKeyDown={handleStageKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="work-side-arrow work-side-arrow--prev"
            onClick={prev}
            aria-label="Previous project"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div className="work-reel">
            {PROJECTS.map((project, idx) => {
              const posClass = getPositionClass(idx);
              const isCenter = idx === activeIndex;
              const imgSrc = project.media.screenshot || exhibitUrls[project.id];

              return (
                <article
                  key={project.id}
                  className={`work-card ${posClass}`}
                  role="button"
                  tabIndex={0}
                  aria-current={isCenter ? 'true' : undefined}
                  aria-label={
                    isCenter
                      ? `${project.title} — Open project preview`
                      : `Select ${project.title}`
                  }
                  onClick={() => handleCardActivate(project, idx, isCenter)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardActivate(project, idx, isCenter);
                    }
                  }}
                >
                  {project.media.videoDesktop ? (
                    <video
                      className="work-card-media"
                      src={project.media.videoDesktop}
                      muted
                      loop
                      playsInline
                      autoPlay={isCenter}
                    />
                  ) : (
                    imgSrc && (
                      <img
                        className="work-card-media"
                        src={imgSrc}
                        alt={`${project.title} exhibit`}
                        draggable={false}
                      />
                    )
                  )}
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="work-side-arrow work-side-arrow--next"
            onClick={next}
            aria-label="Next project"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        {activeVisualSrc && (
          <div className="work-reflection" aria-hidden="true">
            <img src={activeVisualSrc} alt="" draggable={false} />
          </div>
        )}

        <div className="work-pagination" role="tablist" aria-label="Project slides">
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show project ${idx + 1}: ${project.shortName}`}
                className={`work-pagination-dot ${
                  isActive ? 'work-pagination-dot--active' : ''
                }`}
                onClick={() => setActiveIndex(idx)}
              />
            );
          })}
        </div>

        <div className="work-meta-bar">
          <div className="work-meta-copy">
            <div className="work-meta-cat">{activeProject.category}</div>
            <h3 className="work-meta-title">{activeProject.title}</h3>
            <p className="work-meta-desc">{activeProject.shortDescription}</p>
          </div>

          <div className="work-controls">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onSelectProject(activeProject)}
            >
              <span>View Project</span>
              <Maximize2 size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
