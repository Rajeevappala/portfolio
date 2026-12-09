import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/certifications';
import SectionLabel from '../../components/SectionLabel/SectionLabel';
import './Recognition.css';

gsap.registerPlugin(ScrollTrigger);

export default function Recognition() {
  const sectionRef = useRef(null);
  const numberRefs = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      ACHIEVEMENTS.forEach((item, idx) => {
        const el = numberRefs.current[idx];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: item.value,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${counter.val.toFixed(item.decimals)}${item.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="recognition" ref={sectionRef} className="recognition-section">
      <div className="container">
        <SectionLabel text="RECOGNITION & CERTIFICATIONS" tone="dark" />
        <h2 className="editorial-heading recognition-heading">
          Progress <span className="editorial-italic">worth recognizing.</span>
        </h2>

        <div className="recognition-grid">
          <div className="recognition-achievements">
            {ACHIEVEMENTS.map((item, idx) => (
              <div key={item.id} className="achievement-card">
                <div
                  ref={(el) => {
                    numberRefs.current[idx] = el;
                  }}
                  className="achievement-number"
                >
                  {item.value.toFixed(item.decimals)}
                  {item.suffix}
                </div>
                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-detail">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="cert-register" role="list" aria-label="Completed certifications">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.id} className="cert-row" role="listitem">
                <span className="cert-index">{cert.index}</span>
                <div>
                  <h3 className="cert-name">{cert.name}</h3>
                  <p className="cert-focus">{cert.focus}</p>
                </div>
                <div className="cert-meta">
                  <span className="cert-status">{cert.date}</span>
                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cert-link"
                    >
                      <span>Verify</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="cert-focus" style={{ fontSize: '0.72rem' }}>
                      {cert.issuer}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
