import { Phone } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';

interface MobileStickyBarProps {
  onJoinClick: () => void;
}

export function MobileStickyBar({ onJoinClick }: MobileStickyBarProps) {
  const rawPhone = SITE_CONTENT.business.phoneDisplay;
  const hasRealPhone = Boolean(rawPhone) && !rawPhone.includes('[INSERT');

  return (
    <div
      aria-label="Mobile quick actions"
      className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 h-12 border-t border-white/15 bg-[#080808] lg:hidden"
    >
      {hasRealPhone ? (
        <a
          href={`tel:${rawPhone.replace(/[^+\d]/g, '')}`}
          className="inline-flex items-center justify-center gap-2 border-r border-white/15 font-display text-xs font-semibold uppercase tracking-[0.18em] text-white active:bg-[#1A1A1A]"
        >
          <Phone className="h-3.5 w-3.5 text-[#E50914]" aria-hidden="true" />
          <span>CALL NOW</span>
        </a>
      ) : (
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 border-r border-white/15 font-display text-xs font-semibold uppercase tracking-[0.18em] text-white active:bg-[#1A1A1A]"
        >
          <Phone className="h-3.5 w-3.5 text-[#E50914]" aria-hidden="true" />
          <span>CALL NOW</span>
        </a>
      )}

      <button
        type="button"
        onClick={onJoinClick}
        className="inline-flex items-center justify-center bg-[#E50914] active:bg-[#990000] font-display text-xs font-semibold uppercase tracking-[0.18em] text-white cursor-pointer"
      >
        JOIN NOW
      </button>
    </div>
  );
}
