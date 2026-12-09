import './SectionTransition.css';

/**
 * Reusable soft SVG arc transition rising into the next section's surface color.
 */
export default function SectionTransition({ fromColor = '#07080c', toColor = '#f4f4f2' }) {
  return (
    <div
      className="section-arc-bridge"
      style={{ backgroundColor: fromColor }}
      aria-hidden="true"
    >
      <svg
        className="section-arc-svg"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,120 L0,96 Q720,-32 1440,96 L1440,120 Z"
          fill={toColor}
        />
      </svg>
    </div>
  );
}
