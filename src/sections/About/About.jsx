import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { scrollToSection } from '../../animations/scrollController';
import SectionTransition from '../../components/SectionTransition/SectionTransition';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export default function About({ onOpenResume }) {
  const whyRef = useRef(null);
  const metricValueRefs = useRef([]);

  useEffect(() => {
    const whyEl = whyRef.current;
    if (!whyEl) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLowPerfDevice =
      typeof navigator !== 'undefined' &&
      ((typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2) ||
        (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2));

    if (prefersReduced || isLowPerfDevice) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const ctx = gsap.context(() => {
      const whyTl = gsap.timeline({
        scrollTrigger: {
          trigger: whyEl,
          start: 'top 78%',
          once: true,
        },
      });

      whyTl
        .from('.why-grid-bg, .why-outlined-word', {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'opacity',
        })
        .from(
          '.why-intro-panel',
          {
            y: 20,
            opacity: 0,
            duration: 0.62,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
          },
          0.08
        )
        .from(
          '.why-metric-card',
          {
            y: 16,
            opacity: 0,
            duration: 0.52,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
          },
          0.14
        );

      PROFILE.whyMetrics.forEach((metric, idx) => {
        const el = metricValueRefs.current[idx];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: metric.value,
          duration: 0.68,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: whyEl,
            start: 'top 78%',
            once: true,
          },
          onUpdate: () => {
            const formatted = metric.decimals
              ? counter.val.toFixed(metric.decimals)
              : Math.round(counter.val);
            el.textContent = `${formatted}${metric.suffix}`;
          },
          onComplete: () => {
            const finalVal = metric.decimals
              ? metric.value.toFixed(metric.decimals)
              : metric.value;
            el.textContent = `${finalVal}${metric.suffix}`;
          },
        });
      });
    });

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  const leftMetrics = PROFILE.whyMetrics.slice(0, 2);
  const rightMetrics = PROFILE.whyMetrics.slice(2, 4);

  const renderMetricCard = (metric, globalIdx) => (
    <div key={metric.label} className="why-metric-card">
      <div
        ref={(el) => {
          metricValueRefs.current[globalIdx] = el;
        }}
        className="why-metric-value"
      >
        {metric.decimals ? metric.value.toFixed(metric.decimals) : metric.value}
        {metric.suffix}
      </div>
      <div className="why-metric-label">{metric.label}</div>
    </div>
  );

  return (
    <>
      <section id="why-me" ref={whyRef} className="why-section">
        <div className="why-grid-bg" aria-hidden="true" />
        <div className="why-outlined-word" aria-hidden="true">
          WHY
        </div>

        <div className="container why-layout">
          <div className="why-metrics-col why-metrics-col--left">
            {leftMetrics.map((m, i) => renderMetricCard(m, i))}
          </div>

          <div className="why-intro-panel">
            <span className="why-arch-label">WHY ME</span>
            <h2 className="why-arch-heading">
              {PROFILE.whyHeading.line1}
              <br />
              {PROFILE.whyHeading.line2}
            </h2>
            <p className="why-arch-text">{PROFILE.whyDescription}</p>
            <button
              type="button"
              className="why-discover-btn"
              onClick={() => scrollToSection('#about', -64)}
            >
              <span>Discover my story</span>
              <ArrowDown size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="why-metrics-col why-metrics-col--right">
            {rightMetrics.map((m, i) => renderMetricCard(m, i + 2))}
          </div>
        </div>
      </section>

      <SectionTransition fromColor="#dce9fa" toColor="#F6F6F4" />

      <section id="about" className="about-section">
        <div className="about-container">
          <div className="about-grid">
            <div className="about-text-col">
              <p className="about-label">ABOUT ME</p>

              <h2 className="about-heading">
                <span className="about-heading-primary">Beyond the code.</span>
                <br />
                <em className="about-heading-secondary">Always evolving.</em>
              </h2>

              <p className="about-greeting">Hello, I&apos;m Rajeev Appala.</p>

              <p className="about-description">
                An Associate Software Engineer at GaintPro Software Technologies, building
                practical digital solutions while exploring the world of Data Engineering
                and Microsoft Azure.
              </p>

              <div className="about-actions">
                {PROFILE.links.resumePdf ? (
                  <a
                    href={PROFILE.links.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="about-resume-btn"
                  >
                    <span>View Resume</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="about-resume-btn"
                    onClick={onOpenResume}
                  >
                    <span>View Resume</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                )}

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-linkedin-link"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="about-media-col">
              <picture>
                <source srcSet={PROFILE.aboutPortrait.webp} type="image/webp" />
                <img
                  src={PROFILE.aboutPortrait.png}
                  alt={PROFILE.aboutPortrait.alt}
                  width={PROFILE.aboutPortrait.width}
                  height={PROFILE.aboutPortrait.height}
                  className="about-portrait-img"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
