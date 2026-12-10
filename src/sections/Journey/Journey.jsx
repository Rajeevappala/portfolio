import { useCallback, useEffect, useRef, useState } from 'react';
import { JOURNEY_MILESTONES } from '../../data/experience';
import { scrollToSection } from '../../animations/scrollController';
import SectionLabel from '../../components/SectionLabel/SectionLabel';
import './Journey.css';

const STATUS_LABEL = {
  completed: 'Completed',
  current: 'Current Role',
  future: 'Future Career Goal',
};

const DIAL_CX = 210;
const DIAL_CY = 210;
const DIAL_RADIUS = 148;
const DIAL_START_DEG = -90;
const DIAL_SPAN_DEG = 300;
const DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS;

function getMilestoneAngleDeg(index, total) {
  if (total <= 1) return DIAL_START_DEG;
  return DIAL_START_DEG + (index / (total - 1)) * DIAL_SPAN_DEG;
}

function getMilestoneSweepDeg(index, total) {
  if (total <= 1) return 0;
  return (index / (total - 1)) * DIAL_SPAN_DEG;
}

export default function Journey() {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const clickLockUntilRef = useRef(0);
  const rafIdRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);

  const total = JOURNEY_MILESTONES.length;

  useEffect(() => {
    itemRefs.current = itemRefs.current.slice(0, total);

    const resolveActiveFromScroll = () => {
      rafIdRef.current = 0;
      if (performance.now() < clickLockUntilRef.current) return;

      const items = itemRefs.current;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (!firstEl || !lastEl) return;

      const focusY = window.innerHeight * 0.44;
      const firstRect = firstEl.getBoundingClientRect();
      const lastRect = lastEl.getBoundingClientRect();

      if (firstRect.top >= focusY) {
        setActiveIdx((prev) => (prev === 0 ? prev : 0));
        return;
      }

      if (lastRect.bottom <= focusY) {
        const lastIdx = total - 1;
        setActiveIdx((prev) => (prev === lastIdx ? prev : lastIdx));
        return;
      }

      let bestIdx = 0;
      let bestDistance = Infinity;
      for (let i = 0; i < items.length; i += 1) {
        const el = items[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focusY && rect.bottom >= focusY) {
          bestIdx = i;
          break;
        }
        const midY = (rect.top + rect.bottom) / 2;
        const dist = Math.abs(midY - focusY);
        if (dist < bestDistance) {
          bestDistance = dist;
          bestIdx = i;
        }
      }

      setActiveIdx((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const scheduleSync = () => {
      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(resolveActiveFromScroll);
      }
    };

    const releaseClickLock = () => {
      clickLockUntilRef.current = 0;
      scheduleSync();
    };

    scheduleSync();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('wheel', releaseClickLock, { passive: true });
    window.addEventListener('touchmove', releaseClickLock, { passive: true });

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('wheel', releaseClickLock);
      window.removeEventListener('touchmove', releaseClickLock);
    };
  }, [total]);

  const handleSelectMilestone = useCallback((idx, { scrollToCard = false } = {}) => {
    setActiveIdx(idx);
    clickLockUntilRef.current = performance.now() + (scrollToCard ? 1250 : 900);

    if (scrollToCard) {
      const targetEl = itemRefs.current[idx];
      if (targetEl) {
        const centerOffset = -Math.max(
          96,
          Math.round((window.innerHeight - targetEl.offsetHeight) * 0.42)
        );
        scrollToSection(targetEl, centerOffset);
      }
    }
  }, []);

  const safeActiveIdx = Math.min(activeIdx, Math.max(0, total - 1));
  const active = JOURNEY_MILESTONES[safeActiveIdx];

  // Single source of truth: arc sweep and black pointer share the exact same milestone angle
  const activeSweepDeg = getMilestoneSweepDeg(safeActiveIdx, total);
  const progressArcLength = DIAL_CIRCUMFERENCE * (activeSweepDeg / 360);
  const dashOffset = DIAL_CIRCUMFERENCE - progressArcLength;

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
              {/* Base neutral track */}
              <circle
                cx={DIAL_CX}
                cy={DIAL_CY}
                r={DIAL_RADIUS}
                fill="none"
                stroke="rgba(7, 8, 12, 0.1)"
                strokeWidth="8"
              />

              {/* Blue progress arc spanning from milestone 0 exactly to safeActiveIdx */}
              <circle
                cx={DIAL_CX}
                cy={DIAL_CY}
                r={DIAL_RADIUS}
                fill="none"
                stroke="#2f66b8"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={DIAL_CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                transform={`rotate(${DIAL_START_DEG} ${DIAL_CX} ${DIAL_CY})`}
                className="journey-dial-arc"
                style={{ opacity: safeActiveIdx === 0 ? 0 : 1 }}
              />

              {JOURNEY_MILESTONES.map((m, idx) => {
                const angleRad = (getMilestoneAngleDeg(idx, total) * Math.PI) / 180;
                const mx = DIAL_CX + Math.cos(angleRad) * DIAL_RADIUS;
                const my = DIAL_CY + Math.sin(angleRad) * DIAL_RADIUS;
                const lx = DIAL_CX + Math.cos(angleRad) * (DIAL_RADIUS + 32);
                const ly = DIAL_CY + Math.sin(angleRad) * (DIAL_RADIUS + 32);

                const isSelected = idx === safeActiveIdx;
                const isReached = idx < safeActiveIdx;
                const dotFill = isSelected ? '#07080c' : isReached ? '#2f66b8' : '#ffffff';
                const dotStroke = isSelected || isReached ? '#ffffff' : 'rgba(7, 8, 12, 0.28)';
                const labelFill = isSelected
                  ? '#07080c'
                  : isReached
                    ? '#11141b'
                    : '#4b5263';

                return (
                  <g
                    key={m.id}
                    className="journey-dial-node"
                    role="button"
                    tabIndex={0}
                    aria-label={`${m.dialLabel}: ${m.title}`}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectMilestone(idx, { scrollToCard: true })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectMilestone(idx, { scrollToCard: true });
                      }
                    }}
                  >
                    <circle cx={mx} cy={my} r={22} fill="transparent" />
                    <circle
                      cx={mx}
                      cy={my}
                      r={isSelected ? 8 : isReached ? 5.5 : 5}
                      fill={dotFill}
                      stroke={dotStroke}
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
                      fill={labelFill}
                    >
                      {m.dialLabel}
                    </text>
                  </g>
                );
              })}

              {/* Black radial pointer rotated around dial center along the arc */}
              <g
                className="journey-dial-pointer"
                style={{
                  transform: `rotate(${activeSweepDeg}deg)`,
                  transformOrigin: `${DIAL_CX}px ${DIAL_CY}px`,
                }}
              >
                <line
                  x1={DIAL_CX}
                  y1={DIAL_CY}
                  x2={DIAL_CX}
                  y2={DIAL_CY - (DIAL_RADIUS - 18)}
                  stroke="#07080c"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>

              <circle
                cx={DIAL_CX}
                cy={DIAL_CY}
                r="58"
                fill="#ffffff"
                stroke="rgba(7,8,12,0.12)"
              />

              <text
                x={DIAL_CX}
                y={DIAL_CY - 4}
                textAnchor="middle"
                className="journey-dial-center-year"
              >
                {active.dialLabel}
              </text>
              <text
                x={DIAL_CX}
                y={DIAL_CY + 20}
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
              <p className="journey-dial-desc">{active.description}</p>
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
                aria-current={idx === safeActiveIdx ? 'step' : undefined}
                className={`journey-item ${idx === safeActiveIdx ? 'journey-item--active' : ''}`}
                onClick={() => handleSelectMilestone(idx, { scrollToCard: false })}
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
