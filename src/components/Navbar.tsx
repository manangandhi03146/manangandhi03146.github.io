import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, resumeHref } from '../data/portfolio';

function LogoMark() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="17" fill="none" stroke="#e8702a" strokeWidth="2" />
      <text
        x="18"
        y="23"
        fontSize="13"
        fontStyle="italic"
        fill="#fff"
        textAnchor="middle"
        fontFamily="'Playfair Display', serif"
      >
        MG
      </text>
    </svg>
  );
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState(navLinks[0].href);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Close the mobile menu on Escape or on any press outside the navbar.
  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((el): el is HTMLElement => el !== null);

    // Highlights the section crossing a band ~40% down the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5">
      <a href="#top" aria-label="Back to top" className="flex items-center gap-2.5">
        <LogoMark />
        <span className="text-white text-2xl font-playfair italic">Manan</span>
      </a>

      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 glass rounded-full px-2 py-2 items-center gap-1">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setActiveSection(link.href)}
            className={
              activeSection === link.href
                ? 'text-white bg-white/20 px-4 py-1.5 rounded-full text-sm font-medium transition-colors'
                : 'text-white/80 hover:bg-white/20 hover:text-white transition-colors px-4 py-1.5 rounded-full text-sm font-medium'
            }
          >
            {link.label}
          </a>
        ))}
      </div>

      <a
        href={resumeHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View resume"
        className="hidden md:block bg-white text-gray-900 text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100 transition-colors"
      >
        Resume
      </a>

      <button
        type="button"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        onClick={() => setMobileOpen((open) => !open)}
        className="md:hidden flex h-11 w-11 items-center justify-center text-white rounded-full glass"
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {mobileOpen && (
        <div id="mobile-menu" className="md:hidden absolute top-full right-4 mt-1 w-56 rounded-2xl glass-dark p-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setActiveSection(link.href);
                setMobileOpen(false);
              }}
              className="block px-4 py-3 rounded-xl text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 mt-1 rounded-xl text-sm font-semibold text-center bg-white text-gray-900 hover:bg-gray-100 transition-colors"
          >
            Resume
          </a>
        </div>
      )}
    </nav>
  );
}
