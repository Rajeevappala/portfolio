import './SectionLabel.css';

export default function SectionLabel({ text, tone = 'dark' }) {
  return (
    <div className={`section-label section-label--${tone}`}>
      <span className="section-label-dot" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}
