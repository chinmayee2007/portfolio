import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

const DESKTOP_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#github', label: 'GitHub' },
];

const MOBILE_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#hackathons', label: 'Hackathons' },
  { href: '#resume', label: 'Resume' },
  { href: '#github', label: 'GitHub' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollToSection = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'bg-[#F8F6F0]/95 backdrop-blur-md border-b border-[#E5DED3] py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1140px] mx-auto px-6 md:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="font-serif text-xl font-bold tracking-tight text-[#292722] whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
          >
            {PORTFOLIO_PROFILE.brand}
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-7"
          >
            {DESKTOP_LINKS.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className={`relative pb-0.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#292722]'
                      : 'text-[#6A6358] hover:text-[#292722]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 bottom-0 h-[1.5px] bg-[#96805E] transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action CTA + Mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="hidden md:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold text-white bg-[#292722] rounded-full hover:bg-[#3A3630] transition-colors whitespace-nowrap shrink-0"
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#292722] hover:bg-[#F0ECE4] transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-[#292722]/40 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Mobile Navigation Drawer */}
      <aside
        aria-label="Mobile navigation"
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-white border-l border-[#E5DED3] p-8 pt-20 flex flex-col justify-between transition-transform duration-300 md:hidden ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
          className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-lg text-[#292722] hover:bg-[#F0ECE4]"
        >
          <X className="w-5 h-5" />
        </button>

        <nav className="flex flex-col gap-5">
          {MOBILE_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className={`text-base font-medium py-1 transition-colors ${
                activeSection === link.href.slice(1)
                  ? 'text-[#96805E] font-semibold'
                  : 'text-[#292722] hover:text-[#96805E]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="pt-6 border-t border-[#E5DED3] text-xs text-[#6A6358]">
          {PORTFOLIO_PROFILE.email}
        </div>
      </aside>
    </>
  );
}
