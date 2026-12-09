import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { scrollToSection } from '../../animations/scrollController';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About', target: '#about' },
  { id: 'work', label: 'Work', target: '#work' },
  { id: 'projects', label: 'Projects', target: '#projects' },
  { id: 'skills', label: 'Skills', target: '#skills' },
  { id: 'journey', label: 'Journey', target: '#journey' },
  { id: 'contact', label: 'Contact', target: '#contact' },
];

export default function Navbar({ activeSection, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, target) => {
    e.preventDefault();
    setDrawerOpen(false);
    scrollToSection(target, target === '#hero' ? 0 : -64);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a
            href="#hero"
            className="navbar-brand"
            onClick={(e) => handleNavClick(e, '#hero')}
            aria-label={`${PROFILE.name} — Back to top`}
          >
            <span>Rajeev Appala</span>
            <span className="navbar-brand-dot" aria-hidden="true">
              .
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.target}
                    className={`navbar-link ${
                      activeSection === item.id ? 'navbar-link--active' : ''
                    }`}
                    onClick={(e) => handleNavClick(e, item.target)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              className="navbar-resume-btn"
              onClick={onOpenResume}
            >
              <span>Resume</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="navbar-menu-toggle"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {drawerOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer ${drawerOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!drawerOpen}
      >
        {NAV_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            tabIndex={drawerOpen ? 0 : -1}
            className={`mobile-drawer-link ${
              activeSection === item.id ? 'mobile-drawer-link--active' : ''
            }`}
            onClick={(e) => handleNavClick(e, item.target)}
          >
            <span>{item.label}</span>
            <span className="mobile-drawer-idx">0{idx + 1}</span>
          </button>
        ))}
      </div>
    </>
  );
}
