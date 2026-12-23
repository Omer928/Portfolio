import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolioData';
import { EASE_CARTO } from '../lib/motion';

export default function Navbar({ theme, onToggleTheme }) {
  const [activeHref, setActiveHref] = useState('#map');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionIds = navLinks.map((l) => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-subtle transition-colors duration-200 ${
        scrolled ? 'bg-surface' : 'bg-canvas'
      }`}
    >
      {/* Crisp scroll-linked map scale / distance line */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-accent-primary"
        style={{ scaleX }}
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-primary transition-colors hover:text-accent-primary"
          aria-label="Omer Abd El-Fatah Ahmed Home"
        >
          <span className="h-2 w-2 rounded-full bg-accent-secondary transition-transform duration-300 group-hover:scale-125" />
          <span>{profile.brandTag}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-primary' : 'text-secondary hover:text-primary'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.35, ease: EASE_CARTO }}
                    className="absolute inset-0 -z-10 rounded-lg border border-subtle bg-elevated"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            id="btn-theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light topographic paper theme' : 'Switch to dark basalt theme'}
            title={theme === 'dark' ? 'Switch to Light Paper mode' : 'Switch to Dark Basalt mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-subtle bg-elevated text-primary transition-colors hover:border-strong hover:text-accent-primary"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            id="btn-download-cv"
            href={profile.cvUrl}
            download="Omer_Abd_El_Fatah_GIS_CV.pdf"
            className="hidden items-center gap-2 rounded-lg border border-strong bg-elevated px-4 py-2 font-mono text-xs font-semibold tracking-wide text-primary transition-colors hover:border-accent-primary hover:text-accent-primary sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-accent-primary" />
            Download CV
          </a>

          <button
            id="btn-mobile-menu"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-subtle bg-elevated text-primary transition-colors hover:border-strong hover:text-accent-primary md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_CARTO }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-subtle bg-surface md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    activeHref === link.href
                      ? 'border border-subtle bg-elevated text-accent-primary'
                      : 'text-secondary hover:bg-elevated hover:text-primary'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={profile.cvUrl}
                download="Omer_Abd_El_Fatah_GIS_CV.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-strong bg-elevated px-4 py-2.5 font-mono text-xs font-semibold text-primary"
              >
                <Download className="h-3.5 w-3.5 text-accent-primary" />
                Download CV
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
