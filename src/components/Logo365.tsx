import { SITE_CONTENT } from '../config/siteContent';

interface Logo365Props {
  size?: 'sm' | 'md' | 'lg';
  sweep?: boolean;
  className?: string;
}

export function Logo365({ size = 'md', sweep = false, className = '' }: Logo365Props) {
  const customLogo = SITE_CONTENT.business.customLogoUrl;

  if (customLogo) {
    const heightClass = size === 'sm' ? 'h-8' : size === 'lg' ? 'h-14' : 'h-10';
    return (
      <span className={`relative inline-flex items-center overflow-hidden ${className}`}>
        <img
          src={customLogo}
          alt="365 Wellness Gym"
          className={`${heightClass} w-auto object-contain`}
          referrerPolicy="no-referrer"
        />
        {sweep && (
          <span
            aria-hidden="true"
            className="logo-red-sweep pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#E50914]/70 to-transparent"
          />
        )}
      </span>
    );
  }

  const iconSize = size === 'sm' ? 32 : size === 'lg' ? 46 : 38;
  const wordmarkClass =
    size === 'sm'
      ? 'text-lg tracking-[0.14em]'
      : size === 'lg'
        ? 'text-2xl tracking-[0.16em]'
        : 'text-xl tracking-[0.15em]';

  return (
    <span
      className={`relative inline-flex items-center gap-2.5 overflow-hidden select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer calibrated ring */}
        <circle cx="32" cy="32" r="29" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.92" />
        {/* Power Red upper dynamic arc */}
        <path
          d="M12 18.5A24 24 0 0 1 52 18.5"
          stroke="#E50914"
          strokeWidth="3.5"
          strokeLinecap="butt"
        />
        {/* Minimal barbell horizontal axis */}
        <rect x="9" y="30.5" width="46" height="3" fill="#E50914" fillOpacity="0.22" />
        {/* Bold 365 numeral mark */}
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Oswald, sans-serif"
          fontWeight="700"
          fontSize="22"
          letterSpacing="1"
        >
          365
        </text>
        {/* Lower structural ticks */}
        <line x1="20" y1="47.5" x2="44" y2="47.5" stroke="#E50914" strokeWidth="2.5" />
      </svg>

      <span className={`font-display font-bold uppercase text-white leading-none ${wordmarkClass}`}>
        365 <span className="text-[#E50914]">WELLNESS</span> GYM
      </span>

      {sweep && (
        <span
          aria-hidden="true"
          className="logo-red-sweep pointer-events-none absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-[#E50914]/60 to-transparent"
        />
      )}
    </span>
  );
}
