import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useInView } from '../../hooks/useInView';
import { scrollToSection } from '../../animations/scrollController';
import HeroRingCanvas from './HeroRingCanvas';
import './Hero.css';

export default function Hero({ onOpenResume, ready = true }) {
  const sectionRef = useRef(null);
  const isVisible = useInView(sectionRef, { threshold: 0.02 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !ready) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const ring = el.querySelector('.hero-ring-layer');
      if (ring) ring.style.opacity = '1';
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-intro',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
        .fromTo(
          '.hero-line-inner',
          { yPercent: 110 },
          { yPercent: 0, duration: 0.95, stagger: 0.14 },
          '-=0.4'
        )
        .fromTo(
          '.hero-portrait-wrap',
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.05 },
          '-=0.75'
        )
        .fromTo(
          '.hero-tagline, .hero-ctas, .hero-statement-box',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
          '-=0.65'
        )
        .fromTo(
          '.hero-ring-layer',
          { opacity: 0 },
          { opacity: 1, duration: 1.2 },
          '-=0.9'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="hero" ref={sectionRef} className="hero-section">
      <HeroRingCanvas isVisible={isVisible} />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-portrait-wrap">
        <picture>
          <source srcSet={PROFILE.portrait.webp} type="image/webp" />
          <img
            src={PROFILE.portrait.png}
            alt={PROFILE.portrait.alt}
            width={PROFILE.portrait.width}
            height={PROFILE.portrait.height}
            className="hero-portrait-img"
            loading="eager"
            decoding="async"
          />
        </picture>
      </div>

      <div className="container hero-foreground">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-intro">{PROFILE.introLabel}</p>

            <h1 className="hero-heading">
              <span className="hero-line-mask">
                <span className="hero-line-inner">Software</span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner">Engineer.</span>
              </span>
            </h1>

            <p className="hero-tagline">{PROFILE.tagline}</p>

            <div className="hero-ctas">
              <a
                href="#work"
                className="btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#work', -64);
                }}
              >
                <span>Explore my work</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <button
                type="button"
                className="btn-secondary"
                onClick={onOpenResume}
              >
                <FileText size={14} aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </div>
          </div>

          <div className="hero-statement-box">
            <p className="hero-statement">{PROFILE.supportingStatement}</p>
            <div className="hero-signature">{PROFILE.name}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
