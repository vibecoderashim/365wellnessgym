import { ArrowRight, Check, Flame, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';
import { buildWhatsAppEnquiryUrl } from '../utils/gymLogic';
import { SafeImage } from './SafeImage';

interface MembershipSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function MembershipSection({ onSelectPlan }: MembershipSectionProps) {
  const { grandOpening, memberships, business } = SITE_CONTENT;
  const standardPlans = memberships.filter((plan) => plan.category === 'standard');
  const lifetimePlans = memberships.filter((plan) => plan.category === 'lifetime');

  const whatsappOffer = buildWhatsAppEnquiryUrl(
    business.whatsappNumber,
    'Hello 365 Wellness Gym Damak, I want to claim the Grand Opening 15 days admission free offer and join a membership plan.',
  );

  const phoneHref = `tel:${business.phoneDisplay.replace(/[^+\d]/g, '')}`;

  return (
    <section
      id="membership"
      aria-labelledby="grand-opening-heading"
      className="relative bg-[#080808] py-20 lg:py-28 border-t border-white/10"
    >
      <div id="grand-opening" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Grand Opening Promotional Banner — Black, Red, White & High-Energy Yellow */}
        <div className="relative overflow-hidden border border-[#FACC15]/45 bg-[#111111]">
          {/* Sharp top energy bar */}
          <div
            aria-hidden="true"
            className="h-1.5 w-full bg-gradient-to-r from-[#E50914] via-[#FACC15] to-[#E50914]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Offer Copy & Direct CTAs */}
            <div className="lg:col-span-7 p-6 sm:p-9 lg:p-12 flex flex-col justify-between bg-[#0B0B0B]">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#FACC15]">
                  <span aria-hidden="true" className="h-[2px] w-9 bg-[#FACC15]" />
                  <span>{grandOpening.eyebrow}</span>
                </div>

                <h2
                  id="grand-opening-heading"
                  className="mt-5 font-display text-4xl sm:text-5xl lg:text-[4.15rem] font-bold uppercase leading-[0.94] tracking-[0.02em] text-white"
                >
                  GRAND OPENING
                  <span className="block text-[#FACC15] mt-1">15 DAYS ADMISSION FREE</span>
                </h2>

                {/* Exact Promotional Urgency Strip */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 border border-white/15 bg-[#141414] divide-y sm:divide-y-0 sm:divide-x divide-white/15">
                  <div className="px-4 py-3.5 flex items-center gap-2.5">
                    <Flame className="h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                    <span className="font-display text-base font-bold uppercase tracking-[0.12em] text-[#FACC15]">
                      {grandOpening.urgencyCallout}
                    </span>
                  </div>
                  <div className="px-4 py-3.5 flex items-center">
                    <span className="font-display text-base font-bold uppercase tracking-[0.12em] text-white tabular-nums">
                      {grandOpening.lastDateLabel}
                    </span>
                  </div>
                  <div className="px-4 py-3.5 flex items-center">
                    <span className="font-display text-base font-bold uppercase tracking-[0.12em] text-[#E50914]">
                      {grandOpening.closingCallout}
                    </span>
                  </div>
                </div>

                {/* Brand Tagline & Slogan */}
                <div className="mt-6 space-y-1.5">
                  <p className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.08em] text-white">
                    {business.name} — {business.secondaryCampaign}
                  </p>
                  <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-white/70">
                    {business.slogan}
                  </p>
                </div>
              </div>

              {/* Primary & Direct Contact / Visit CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectPlan('Grand Opening — 15 Days Admission Free')}
                  className="group inline-flex items-center justify-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] active:scale-[0.98] text-[#080808] font-display text-sm font-bold uppercase tracking-[0.12em] px-5 py-3.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>CLAIM 15 DAYS FREE ADMISSION</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href={phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#E50914] hover:bg-[#990000] text-white font-display text-sm font-semibold uppercase tracking-[0.12em] px-4 py-3.5 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>CALL {business.phoneDisplay}</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-[#FACC15] hover:text-[#FACC15] text-white font-display text-sm font-semibold uppercase tracking-[0.12em] px-4 py-3.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#E50914]" aria-hidden="true" />
                  <span>VISIT GYM</span>
                </a>
              </div>
            </div>

            {/* Right Energetic Fitness Visual */}
            <div className="relative lg:col-span-5 min-h-[280px] sm:min-h-[340px] lg:min-h-full bg-[#080808]">
              <SafeImage
                src={grandOpening.bannerImage}
                alt={grandOpening.bannerAlt}
                className="h-full w-full object-cover object-center contrast-[1.06]"
                fallbackLabel="365 Wellness Gym · Grand Opening"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-[#080808]/25 lg:bg-gradient-to-r lg:from-[#0B0B0B] lg:via-transparent lg:to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 border-t border-white/20 pt-3">
                <div>
                  <p className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#FACC15]">
                    15 DAYS ADMISSION FREE
                  </p>
                  <p className="text-xs text-white/80">Damak, Jhapa · Enroll Today</p>
                </div>
                <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                  365 WELLNESS GYM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Official Membership Fee Structure Header */}
        <div className="mt-16 lg:mt-20 flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-3">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
              <span>OFFICIAL FEE STRUCTURE</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[0.98] tracking-[0.02em] text-white">
              MEMBERSHIP <span className="text-[#FACC15]">PLANS &amp; PRICING.</span>
            </h3>
          </div>
          <p className="text-sm text-white/75 max-w-md lg:text-right leading-relaxed">
            Transparent pricing for every goal. Enroll within the{' '}
            <span className="text-[#FACC15] font-semibold">15-day Grand Opening window</span> to get{' '}
            <span className="text-white font-semibold">15 days admission free</span>.
          </p>
        </div>

        {/* Standard Duration Plans — 4 Clearly Separated Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {standardPlans.map((plan) => {
            const isHighlighted = Boolean(plan.featured);
            return (
              <article
                key={plan.id}
                className={`relative flex flex-col justify-between border p-6 sm:p-7 transition-colors duration-200 ${
                  isHighlighted
                    ? 'bg-[#141414] border-[#FACC15]'
                    : 'bg-[#111111] border-white/12 hover:border-white/35'
                }`}
              >
                {isHighlighted && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-[#FACC15]"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap ${
                        isHighlighted ? 'text-[#FACC15]' : 'text-[#858585]'
                      }`}
                    >
                      {plan.tierLabel}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums uppercase tracking-[0.12em] text-white/45 shrink-0">
                      {plan.durationLabel}
                    </span>
                  </div>

                  <h4 className="mt-5 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] text-white">
                    {plan.name}
                  </h4>

                  <div className="mt-4 pb-5 border-b border-white/10">
                    <p
                      className={`font-display text-4xl sm:text-[2.75rem] font-bold leading-none tracking-[0.02em] tabular-nums ${
                        isHighlighted ? 'text-[#FACC15]' : 'text-white'
                      }`}
                    >
                      {plan.priceDisplay}
                    </p>
                    <p className="mt-2.5 text-xs font-medium text-white/70 tabular-nums">
                      {plan.effectiveNote}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-white/70">{plan.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85">
                        <Check
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            isHighlighted ? 'text-[#FACC15]' : 'text-[#E50914]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(`${plan.name} — ${plan.priceDisplay}`)}
                    className={`group inline-flex w-full items-center justify-center gap-2 font-display text-sm font-bold uppercase tracking-[0.16em] py-3.5 px-4 transition-colors cursor-pointer ${
                      isHighlighted
                        ? 'bg-[#FACC15] hover:bg-[#EAB308] text-[#080808]'
                        : 'bg-[#E50914] hover:bg-[#990000] text-white'
                    }`}
                  >
                    <span>JOIN {plan.name.toUpperCase()}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Lifetime Membership Plans — 2 Clearly Separated Premium Cards */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {lifetimePlans.map((plan) => {
            const isYellowAccent = plan.accent === 'yellow';
            return (
              <article
                key={plan.id}
                className={`relative flex flex-col justify-between border p-7 sm:p-8 bg-[#121212] transition-colors duration-200 ${
                  isYellowAccent
                    ? 'border-[#FACC15]/70 hover:border-[#FACC15]'
                    : 'border-[#E50914]/70 hover:border-[#E50914]'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 ${
                    isYellowAccent ? 'bg-[#FACC15]' : 'bg-[#E50914]'
                  }`}
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                        isYellowAccent ? 'text-[#FACC15]' : 'text-[#E50914]'
                      }`}
                    >
                      {plan.tierLabel}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-white/65">
                      {plan.durationLabel}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <h4 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-white">
                        {plan.name}
                      </h4>
                      <p className="mt-1.5 text-xs font-medium text-white/70 tabular-nums">
                        {plan.effectiveNote}
                      </p>
                    </div>
                    <p
                      className={`font-display text-4xl sm:text-5xl font-bold leading-none tracking-[0.02em] tabular-nums shrink-0 ${
                        isYellowAccent ? 'text-[#FACC15]' : 'text-white'
                      }`}
                    >
                      {plan.priceDisplay}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-white/75">{plan.summary}</p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90">
                        <Check
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            isYellowAccent ? 'text-[#FACC15]' : 'text-[#E50914]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(`${plan.name} — ${plan.priceDisplay}`)}
                    className={`group inline-flex flex-1 items-center justify-center gap-2 font-display text-sm font-bold uppercase tracking-[0.16em] py-3.5 px-5 transition-colors cursor-pointer ${
                      isYellowAccent
                        ? 'bg-[#FACC15] hover:bg-[#EAB308] text-[#080808]'
                        : 'bg-[#E50914] hover:bg-[#990000] text-white'
                    }`}
                  >
                    <span>JOIN {plan.name.toUpperCase()}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                  <a
                    href={phoneHref}
                    className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white text-white font-display text-xs font-semibold uppercase tracking-[0.16em] py-3.5 px-5 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#E50914]" aria-hidden="true" />
                    <span>CALL {business.phoneDisplay}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Direct Visit & Contact Conversion Footer Strip */}
        <div className="mt-8 border border-white/12 bg-[#111111] px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-lg font-bold uppercase tracking-[0.06em] text-white">
              READY TO LOCK IN <span className="text-[#FACC15]">15 DAYS ADMISSION FREE</span>?
            </p>
            <p className="text-xs sm:text-sm text-white/70">
              {grandOpening.urgencyCallout} {grandOpening.lastDateLabel} — {grandOpening.closingCallout}{' '}
              Call us directly, message on WhatsApp, or visit 365 Wellness Gym in Damak, Jhapa.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {whatsappOffer.configured && (
              <a
                href={whatsappOffer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#E50914] hover:bg-[#990000] text-white font-display text-xs font-semibold uppercase tracking-[0.16em] px-5 py-3.5 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WHATSAPP ENQUIRY</span>
              </a>
            )}
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 border border-[#FACC15]/60 text-[#FACC15] hover:bg-[#FACC15] hover:text-[#080808] font-display text-xs font-bold uppercase tracking-[0.16em] px-5 py-3.5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>CONTACT OR VISIT GYM</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
