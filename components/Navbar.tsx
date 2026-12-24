import React, { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onNavigate: (targetId: string) => void;
}

const NAV_LINKS = [
  { label: 'HOME', target: 'home' },
  { label: 'PACKAGES', target: 'packages' },
  { label: 'SERVICES', target: 'services' },
  { label: 'GALLERY', target: 'gallery' },
  { label: 'CONTACT', target: 'contact' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      // Determine active nav link
      const sections = NAV_LINKS.map((l) => document.getElementById(l.target));
      const offset = y + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el && el.offsetTop <= offset) {
          setActiveSection(NAV_LINKS[i].target);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    onNavigate(target);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#68182B]/95 backdrop-blur-md shadow-[0_10px_35px_rgba(0,0,0,0.45)] border-b border-[#C99B42]/20 py-2 sm:py-3'
          : 'bg-[#68182B] py-2 sm:py-5'
      }`}
    >
      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#68182B] via-[#C99B42] to-[#68182B] transition-[width] duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C99B42] rounded-sm"
          aria-label="Harish Photo Studios Home"
        >
          <div className="hidden md:block">
            <BrandLogo variant="transparent" animateAperture />
          </div>
          <div className="md:hidden">
            <BrandLogo variant="compact" animateAperture />
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.target;
            return (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
                className={`relative py-1.5 text-xs tracking-[0.26em] uppercase font-medium transition-colors duration-300 group ${
                  isActive ? 'text-[#C99B42]' : 'text-[#FFFFFF]/85 hover:text-[#C99B42]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 bottom-0 h-[1px] bg-[#C99B42] transition-all duration-400 ease-out ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <MagneticButton
          onClick={() => handleLinkClick('contact')}
          className="hidden sm:inline-flex px-6 py-2.5 bg-[#68182B] hover:bg-[#7D2037] text-[#FFFFFF] text-[11px] tracking-[0.24em] uppercase font-semibold border border-[#C99B42]/35 rounded-sm transition-colors duration-300 shadow-[0_6px_20px_rgba(104,24,43,0.3)]"
        >
          Book Now
        </MagneticButton>
      </div>

      {/* Mobile Navigation */}
      <nav
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:hidden mt-2 overflow-x-auto"
        aria-label="Mobile Navigation"
      >
        <div className="flex w-max min-w-full items-center justify-between gap-4">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.target;
            return (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`shrink-0 py-1 text-[9px] sm:text-[10px] tracking-[0.12em] uppercase font-medium transition-colors ${
                  isActive ? 'text-[#C99B42]' : 'text-[#FFFFFF]/85 hover:text-[#C99B42]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
