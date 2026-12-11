import { ArrowUpRight, MapPin } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';

function InstagramLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.65 21v-8.2h2.76l.41-3.2h-3.17V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.29-.04-1.3-.14-2.47-.14-2.44 0-4.12 1.49-4.12 4.23V9.6H7.6v3.2h2.75V21h3.3z" />
    </svg>
  );
}

function TikTokLogo({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.18v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.31 0 .61.05.89.14V9.31a6.12 6.12 0 0 0-.89-.07A6.07 6.07 0 0 0 3.7 15.3 6.07 6.07 0 0 0 9.76 21.4a6.07 6.07 0 0 0 6.06-6.06V8.42a8.02 8.02 0 0 0 4.68 1.5V6.76c-.31 0-.62-.02-.91-.07z" />
    </svg>
  );
}

interface SocialItem {
  id: 'instagram' | 'facebook' | 'tiktok';
  label: string;
  handle: string;
  url: string;
  renderIcon: (className?: string) => React.ReactNode;
}

function getConfiguredSocials(): SocialItem[] {
  const { socials } = SITE_CONTENT.business;
  const items: SocialItem[] = [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@365wellnessgym',
      url: socials.instagram,
      renderIcon: (className) => <InstagramLogo className={className} />,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: '/365wellnessgym',
      url: socials.facebook,
      renderIcon: (className) => <FacebookLogo className={className} />,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@365wellnessgym',
      url: socials.tiktok,
      renderIcon: (className) => <TikTokLogo className={className} />,
    },
  ];

  return items.filter((item) => item.url.startsWith('https://'));
}

interface SocialLinksProps {
  variant: 'contact' | 'footer';
}

export function SocialLinks({ variant }: SocialLinksProps) {
  const socials = getConfiguredSocials();

  if (variant === 'contact') {
    return (
      <div className="border-t border-white/10 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#858585] mb-3">
          Official Social Channels
        </p>
        <div className="grid grid-cols-1 gap-2.5">
          {socials.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow 365 Wellness Gym on ${item.label} (${item.handle})`}
              className="group flex items-center justify-between gap-3 border border-white/12 bg-[#080808] px-4 py-3 hover:border-[#E50914] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-[#111111] text-white group-hover:border-[#E50914] group-hover:bg-[#E50914] transition-colors">
                  {item.renderIcon('h-4 w-4')}
                </span>
                <div className="min-w-0">
                  <span className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
                    {item.label}
                  </span>
                  <span className="block text-xs text-[#858585] group-hover:text-white/80 transition-colors">
                    {item.handle}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#858585] group-hover:text-[#E50914] transition-colors"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {socials.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow 365 Wellness Gym on ${item.label}`}
          className="group inline-flex items-center gap-2 border border-white/15 bg-[#111111] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/85 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white transition-colors"
        >
          {item.renderIcon('h-4 w-4 shrink-0')}
          <span>{item.label}</span>
        </a>
      ))}
      <a
        href={SITE_CONTENT.business.socials.googleMaps}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Find 365 Wellness Gym on Google Maps"
        className="group inline-flex items-center gap-2 border border-white/15 bg-[#111111] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/85 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white transition-colors"
      >
        <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Maps</span>
      </a>
    </div>
  );
}
