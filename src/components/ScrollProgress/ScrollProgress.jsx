import './ScrollProgress.css';

export default function ScrollProgress({ progress = 0 }) {
  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div
        className="scroll-progress-fill"
        style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
      />
    </div>
  );
}
