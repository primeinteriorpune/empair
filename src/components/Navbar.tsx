import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {CONTACT_INFO, LOGO_IMAGE} from '../data/empireData';

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Portfolio', href: '#portfolio'},
  {label: 'Process', href: '#process'},
  {label: 'Contact', href: '#contact'},
];

interface NavbarProps {
  onConsultationClick: () => void;
}

export function Navbar({onConsultationClick}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0D0D0D]/95 backdrop-blur-md border-b border-[#C8A96E]/20 shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#0D0D0D]/80 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-8">
          <a
            href="#home"
            className="inline-flex items-center gap-3 font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#C8A96E] hover:text-[#E8D2A2] transition-colors whitespace-nowrap shrink-0"
          >
            <img
              src={LOGO_IMAGE}
              alt="Empire Interior logo"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover ring-1 ring-[#C8A96E]/60 shadow-[0_2px_12px_rgba(0,0,0,0.45)] shrink-0"
            />
            <span>{CONTACT_INFO.brand}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-sm font-normal text-[#E5E5E5] hover:text-[#C8A96E] transition-colors whitespace-nowrap shrink-0 group"
              >
                {link.label}
                <span className="absolute left-0 right-0 bottom-0 h-px bg-[#C8A96E] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onConsultationClick}
              className="hidden sm:inline-flex items-center justify-center gold-gradient-btn px-5 py-2.5 rounded-sm text-sm font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
            >
              Free Consultation
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#C8A96E]/35 text-[#C8A96E] hover:border-[#C8A96E] hover:bg-[#1A1A1A] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <button
            type="button"
            aria-label="Close menu backdrop"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
          />

          <div className="absolute right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[#111111] border-l border-[#C8A96E]/25 flex flex-col justify-between p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#C8A96E]/15">
                <div className="inline-flex items-center gap-2.5 min-w-0">
                  <img
                    src={LOGO_IMAGE}
                    alt="Empire Interior logo"
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-[#C8A96E]/55 shrink-0"
                  />
                  <span className="font-serif text-lg font-semibold text-[#C8A96E] whitespace-nowrap truncate">
                    {CONTACT_INFO.brand}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-sm text-[#B0B0B0] hover:text-white border border-white/10 hover:border-[#C8A96E]/40 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="py-3 px-2 text-base text-[#E5E5E5] hover:text-[#C8A96E] border-b border-white/5 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onConsultationClick();
                }}
                className="w-full gold-gradient-btn py-3 px-4 rounded-sm text-sm font-medium tracking-wide cursor-pointer"
              >
                Free Consultation
              </button>
              <p className="text-xs text-[#B0B0B0] text-center">
                {CONTACT_INFO.phoneDisplay} · {CONTACT_INFO.hours}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
