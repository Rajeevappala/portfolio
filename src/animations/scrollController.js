import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let activeLenis = null;

/**
 * Initialize a single Lenis smooth-scroll controller synchronized with GSAP ScrollTrigger.
 * Returns a cleanup function that tears down Lenis, ticker listeners, and ScrollTriggers.
 */
export function initSmoothScroll(onScrollCallback) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    const handleNativeScroll = () => {
      ScrollTrigger.update();
      if (onScrollCallback) {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        onScrollCallback(Math.min(1, Math.max(0, window.scrollY / max)));
      }
    };
    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleNativeScroll);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  activeLenis = lenis;

  const handleLenisScroll = ({ progress }) => {
    ScrollTrigger.update();
    if (onScrollCallback && typeof progress === 'number') {
      onScrollCallback(progress);
    }
  };

  lenis.on('scroll', handleLenisScroll);

  const tick = (time) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const refreshTriggers = () => ScrollTrigger.refresh();
  const rafRefresh = requestAnimationFrame(refreshTriggers);
  window.addEventListener('load', refreshTriggers);

  return () => {
    cancelAnimationFrame(rafRefresh);
    window.removeEventListener('load', refreshTriggers);
    lenis.off('scroll', handleLenisScroll);
    gsap.ticker.remove(tick);
    lenis.destroy();
    if (activeLenis === lenis) activeLenis = null;
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}

/**
 * Smoothly scroll to a target selector or element, accounting for fixed navbar offset.
 */
export function scrollToSection(target, offset = -20) {
  if (!target) return;
  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset,
      duration: 1.15,
    });
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
