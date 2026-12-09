import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_MILESTONES } from '../../data/experience';
import SectionLabel from '../../components/SectionLabel/SectionLabel';
import './Journey.css';

gsap.registerPlugin(ScrollTrigger);

const STATUS_LABEL = {
  completed: 'Completed',
  current: 'Current Role',
  future: 'Future Career Goal',
};

export default function Journey() {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      itemRefs.current = itemRefs.current.slice(0, JOURNEY_MILESTONES.length);
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  const total = JOURNEY_MILESTONES.length;
  const safeActiveIdx = Math.min(activeIdx, Math.max(0, total - 1));
  const active = JOURNEY_MILESTONES[safeActiveIdx];

  const cx = 210;
  const cy = 210;
  const r = 148;
  const circumference = 2 * Math.PI * r;
  const progress = (safeActiveIdx + 1) / total;
  const dashOffset = circumference * (1 - progress);
  const pointerAngleDeg = -90 + (safeActiveIdx / Math.max(1, total - 1)) * 300;
  const pointerRad = (pointerAngleDeg * Math.PI) / 180;
  const pointerX = cx + Math.cos(pointerRad) * (r - 18);
  const pointerY = cy + Math.sin(pointerRad) * (r - 18);

  return (
    <section id="journey" ref={sectionRef} className="journey-section">
      <div className="container">
        <div className="journey-header">
          <div>
            <SectionLabel text="PROFESSIONAL JOURNEY" tone="light" />
            <h2 className="editorial-heading journey-heading">
              Every step <em>builds the next.</em>
            </h2>
          </div>
        </div>

        <div className="journey-layout">
          <div className="journey-dial-sticky">
            <svg
              className="journey-dial-svg"
              viewBox="0 0 420 420"
              role="img"
              aria-label={`Timeline dial pointing to ${active.year}: ${active.title}`}
            >
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke="rgba(7, 8, 12, 0.1)"
                strokeWidth="8"
              />

              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke="#2f66b8"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90 ${cx} ${cy})`}
                style={{ transition: 'stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />

              {JOURNEY_MILESTONES.map((m, idx) => {
                const angle = (-90 + (idx / Math.max(1, total - 1)) * 300) * (Math.PI / 180);
                const mx = cx + Math.cos(angle) * r;
                const my = cy + Math.sin(angle) * r;
                const lx = cx + Math.cos(angle) * (r + 32);
                const ly = cy + Math.sin(angle) * (r + 32);
                const isSelected = idx === activeIdx;
                return (
                  <g
                    key={m.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <circle
                      cx={mx}
                      cy={my}
                      r={isSelected ? 8 : 5}
                      fill={isSelected ? '#07080c' : '#84afe5'}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontFamily="Space Mono, monospace"
                      fontSize="11"
                      fontWeight={isSelected ? '700' : '400'}
                      fill={isSelected ? '#07080c' : '#4b5263'}
                    >
                      {m.dialLabel}
                    </text>
                  </g>
                );
              })}

              <line
                x1={cx}
                y1={cy}
                x2={pointerX}
                y2={pointerY}
                stroke="#07080c"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />
              <circle cx={cx} cy={cy} r="58" fill="#ffffff" stroke="rgba(7,8,12,0.12)" />

              <text
                x={cx}
                y={cy - 4}
                textAnchor="middle"
                className="journey-dial-center-year"
              >
                {active.dialLabel}
              </text>
              <text
                x={cx}
                y={cy + 20}
                textAnchor="middle"
                className="journey-dial-center-kind"
              >
                {active.kind}
              </text>
            </svg>

            <div className="journey-dial-caption">
              <h3 className="journey-dial-title">{active.title}</h3>
              <p className="journey-dial-org">
                {active.organization} • {active.year}
              </p>
            </div>
          </div>

          <div className="journey-list" role="list" aria-label="Career and education milestones">
            {JOURNEY_MILESTONES.map((milestone, idx) => (
              <button
                key={milestone.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                role="listitem"
                className={`journey-item ${idx === activeIdx ? 'journey-item--active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <div className="journey-item-top">
                  <span className="journey-item-year">{milestone.year}</span>
                  <span className={`journey-badge journey-badge--${milestone.status}`}>
                    {STATUS_LABEL[milestone.status]}
                  </span>
                </div>
                <h3 className="journey-item-title">{milestone.title}</h3>
                <div className="journey-item-org">
                  {milestone.organization} • {milestone.location} • {milestone.metric}
                </div>
                <p className="journey-item-desc">{milestone.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
