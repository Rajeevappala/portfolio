import { useEffect, useState } from 'react';
import { initSmoothScroll } from './animations/scrollController';
import WelcomeIntro, { hasSeenWelcomeIntro } from './components/WelcomeIntro/WelcomeIntro';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import Navbar from './components/Navbar/Navbar';
import SectionTransition from './components/SectionTransition/SectionTransition';
import ProjectLightbox from './components/ProjectLightbox/ProjectLightbox';
import ResumeModal from './components/ResumeModal/ResumeModal';
import Footer from './components/Footer/Footer';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Work from './sections/Work/Work';
import Projects from './sections/Projects/Projects';
import Skills from './sections/Skills/Skills';
import Journey from './sections/Journey/Journey';
import Recognition from './sections/Recognition/Recognition';
import Contact from './sections/Contact/Contact';

const SECTION_IDS = ['hero', 'about', 'work', 'projects', 'skills', 'journey', 'recognition', 'contact'];

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [lightboxProject, setLightboxProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(() => !hasSeenWelcomeIntro());
  const [heroReady, setHeroReady] = useState(() => hasSeenWelcomeIntro());

  useEffect(() => {
    const cleanup = initSmoothScroll((progress) => {
      setScrollProgress(progress);
    });
    return cleanup;
  }, []);

  useEffect(() => {
    const observers = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-38% 0px -45% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      {showIntro && (
        <WelcomeIntro
          onRevealHero={() => setHeroReady(true)}
          onComplete={() => setShowIntro(false)}
        />
      )}

      <ScrollProgress progress={scrollProgress} />
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} ready={heroReady} />

        <About onOpenResume={() => setResumeOpen(true)} />

        <SectionTransition fromColor="#F6F6F4" toColor="#07080c" />
        <Work onSelectProject={(project) => setLightboxProject(project)} />

        <Projects />

        <SectionTransition fromColor="#0a0b0f" toColor="#0C0E12" />
        <Skills />

        <SectionTransition fromColor="#0C0E12" toColor="#dce9fa" />
        <Journey />

        <SectionTransition fromColor="#eef4fd" toColor="#07080c" />
        <Recognition />

        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer />

      <ProjectLightbox
        project={lightboxProject}
        onClose={() => setLightboxProject(null)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </>
  );
}
