import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useActiveSection, useScrollY } from '../../hooks/useScroll';

const NAV_LINKS = [
  { label: 'Research', href: '#research-focus' },
  { label: 'Publications', href: '#publications' },
  { label: 'Projects', href: '#featured-research' },
  { label: 'Journey', href: '#journey' },
  { label: 'Lab Members', href: '#lab-members' },
  { label: 'Awards', href: '#awards' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.href.replace('#', ''));

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollY = useScrollY();
  const activeSection = useActiveSection(SECTION_IDS);

  const isScrolled = scrollY > 60;

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        role="banner"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease',
          background: isScrolled
            ? 'rgba(7,17,31,0.88)'
            : 'transparent',
          backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: isScrolled
            ? '1px solid rgba(255,255,255,0.06)'
            : '1px solid transparent',
        }}
      >
        <nav
          className="mx-auto max-w-screen-xl px-6 lg:px-12"
          style={{ height: isScrolled ? 64 : 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'height 0.3s ease' }}
          aria-label="Primary navigation"
        >
          {/* Wordmark */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
            className="group"
            aria-label="Dr. Surya Ramachandran — Home"
            data-cursor="view"
          >
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.65rem',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#F7F5F0',
                transition: 'color 0.2s ease',
              }}
              className="group-hover:text-teal transition-colors"
            >
              DR. SURYA RAMACHANDRAN
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-8" role="list">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    aria-current={isActive ? 'page' : undefined}
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.8rem',
                      fontWeight: 400,
                      letterSpacing: '0.04em',
                      color: isActive ? '#20B8A6' : 'rgba(247,245,240,0.65)',
                      transition: 'color 0.2s ease',
                      position: 'relative',
                      paddingBottom: 2,
                    }}
                    className="hover:text-ivory transition-colors"
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        style={{
                          position: 'absolute',
                          bottom: -2,
                          left: 0,
                          right: 0,
                          height: 1,
                          background: '#20B8A6',
                          borderRadius: 1,
                        }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#research-focus"
              onClick={(e) => { e.preventDefault(); handleNavClick('#research-focus'); }}
              data-cursor="explore"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#20B8A6',
                border: '1px solid rgba(32,184,166,0.4)',
                padding: '8px 18px',
                borderRadius: 2,
                transition: 'all 0.25s ease',
              }}
              className="hover:bg-teal hover:bg-opacity-10 hover:border-teal transition-all"
            >
              View Research
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col justify-center items-end gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7, width: 24 } : { rotate: 0, y: 0, width: 24 }}
              style={{ display: 'block', height: 1, background: '#F7F5F0', borderRadius: 1, transformOrigin: 'center' }}
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
              style={{ display: 'block', height: 1, background: '#F7F5F0', width: 18, borderRadius: 1 }}
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7, width: 24 } : { rotate: 0, y: 0, width: 24 }}
              style={{ display: 'block', height: 1, background: '#F7F5F0', borderRadius: 1, transformOrigin: 'center' }}
            />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99,
              background: '#07111F',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '0 2rem',
            }}
          >
            {/* Close area */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 80, display: 'flex', alignItems: 'center', paddingLeft: 24 }}>
              <span style={{ fontFamily: 'Inter', fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#F7F5F0', fontWeight: 600 }}>
                DR. SURYA RAMACHANDRAN
              </span>
            </div>

            <ul role="list" style={{ listStyle: 'none', padding: 0 }}>
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', paddingBottom: 16, marginBottom: 16 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    style={{
                      fontFamily: 'DM Serif Display, serif',
                      fontSize: 'clamp(2rem, 8vw, 3rem)',
                      fontWeight: 400,
                      color: '#F7F5F0',
                      display: 'block',
                      transition: 'color 0.2s ease',
                    }}
                    className="hover:text-teal"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ marginTop: 32 }}
            >
              <p style={{ fontFamily: 'Inter', fontSize: '0.75rem', color: 'rgba(247,245,240,0.4)', letterSpacing: '0.08em' }}>
                Associate Professor · Medical Biotechnology<br />
                Gujarat Biotechnology University
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
