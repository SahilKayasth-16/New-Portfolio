import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const handleMobileNavClick = (event, href) => {
    event.preventDefault();
    const targetId = href.replace('#', '');
    setMobileOpen(false);

    requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (!target) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const headerOffset = 88;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
      window.scrollTo({
        top,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    });
  };

  return (
    <header
      className={`site-header${isScrolled ? ' is-scrolled' : ''}${mobileOpen ? ' is-menu-open' : ''}`}
    >
      <div className="container">
        <nav className="nav-bar" aria-label="Primary navigation">
          <a href="#home" className="brand-mark">
            <span className="brand-monogram" aria-hidden="true">
              {PROFILE.monogram}
            </span>
            <span className="brand-name">{PROFILE.brand}</span>
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={isActive ? 'is-active' : undefined}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav-right-slot">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="resume-btn"
            >
              <ArrowDownToLine size={15} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              className="mobile-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {NAV_LINKS.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`mobile-drawer__link${isActive ? ' is-active' : ''}`}
                    onClick={(event) => handleMobileNavClick(event, item.href)}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="mobile-drawer__cta">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="resume-btn"
                  onClick={closeMobile}
                >
                  <ArrowDownToLine size={15} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
