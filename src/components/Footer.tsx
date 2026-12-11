import { SITE_CONTENT } from '../config/siteContent';
import { Logo365 } from './Logo365';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#080808] border-t border-white/10 pt-16 pb-24 lg:pb-12">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Statement Column */}
          <div className="lg:col-span-4 space-y-5">
            <Logo365 size="md" />
            <div className="font-display text-lg font-bold uppercase tracking-[0.08em] text-white leading-snug">
              <p>STRONG BODY • STRONG MIND •</p>
              <p className="text-[#E50914]">BETTER LIFE</p>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FACC15]">
              {SITE_CONTENT.business.secondaryCampaign}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#858585]">
              {SITE_CONTENT.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Training Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white mb-4">
              Training Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#858585]">
              {SITE_CONTENT.services.map((service) => (
                <li key={service.id}>
                  <a href="#training" className="hover:text-white transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location, Hours & Socials */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Damak Location
            </h3>
            <div className="space-y-2 text-sm text-[#858585]">
              <p className="text-white/90">{SITE_CONTENT.business.locationLabel}</p>
              <p>
                Phone:{' '}
                <a
                  href={`tel:${SITE_CONTENT.business.phoneDisplay.replace(/[^+\d]/g, '')}`}
                  className="text-white/90 hover:text-[#E50914] transition-colors"
                >
                  {SITE_CONTENT.business.phoneDisplay}
                </a>
              </p>
              <p>Hours: {SITE_CONTENT.business.openingHours}</p>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75 mb-3">
                Follow &amp; Maps
              </p>
              <SocialLinks variant="footer" />
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#858585]">
          <p>
            © {new Date().getFullYear()} 365 Wellness Gym · Damak, Jhapa, Nepal. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
