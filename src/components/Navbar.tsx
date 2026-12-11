import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';
import { Logo365 } from './Logo365';

interface NavbarProps {
  onOpenJoin: (preselectedService?: string) => void;
}

export function Navbar({ onOpenJoin }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#080808]/95 border-b border-white/10'
          : 'bg-gradient-to-b from-[#080808]/85 via-[#080808]/40 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 lg:h-20 max-w-[1380px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          aria-label="365 Wellness Gym Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-[#E50914]"
        >
          <Logo365 size="sm" sweep />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {SITE_CONTENT.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/80 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#E50914] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenJoin('General Membership Enquiry')}
            className="hidden sm:inline-flex items-center justify-center bg-[#E50914] hover:bg-[#990000] active:scale-[0.98] text-white font-display text-sm font-semibold uppercase tracking-[0.16em] px-5 py-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            JOIN NOW
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-[#111111] text-white hover:border-[#E50914] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-white/10 bg-[#080808] px-6 py-6"
        >
          <ul className="flex flex-col divide-y divide-white/10">
            {SITE_CONTENT.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 font-display text-lg font-semibold uppercase tracking-[0.16em] text-white/90 hover:text-[#E50914] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenJoin('General Membership Enquiry');
              }}
              className="w-full bg-[#E50914] hover:bg-[#990000] text-white font-display text-base font-semibold uppercase tracking-[0.18em] py-3.5 transition-colors cursor-pointer"
            >
              JOIN NOW
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
