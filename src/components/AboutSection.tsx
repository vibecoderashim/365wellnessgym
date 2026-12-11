import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#080808] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Editorial Media Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative overflow-hidden bg-[#111111] border border-white/10 min-h-[420px] lg:min-h-[600px]"
          >
            <SafeImage
              src={SITE_CONTENT.about.image}
              alt={SITE_CONTENT.about.imageAlt}
              className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              fallbackLabel="365 Wellness Gym Athlete"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 border-t border-white/15 pt-4">
              <div>
                <p className="font-display text-lg uppercase tracking-[0.12em] text-white">
                  365 WELLNESS GYM
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-[#858585]">
                  {SITE_CONTENT.business.locationLabel}
                </p>
              </div>
              <span className="font-display text-xs uppercase tracking-[0.2em] text-[#E50914]">
                EST. DISCIPLINE
              </span>
            </div>
          </motion.div>

          {/* Right Split Editorial Copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-4">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
              <span>{SITE_CONTENT.about.kicker}</span>
            </div>

            <h2
              id="about-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.98] tracking-[0.02em] text-white"
            >
              {SITE_CONTENT.about.headingLines[0]}
              <span className="block text-[#E50914]">{SITE_CONTENT.about.headingLines[1]}</span>
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-white/80 max-w-xl">
              {SITE_CONTENT.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Clean Architectural Pillars (No Nested Pill Cards) */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {SITE_CONTENT.about.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="space-y-2">
                  <span className="font-display text-xs tracking-[0.2em] text-[#E50914]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-base font-semibold uppercase tracking-[0.08em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#858585]">{pillar.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="#training"
                className="group inline-flex items-center gap-3 border border-white/25 hover:border-[#E50914] hover:bg-[#E50914] text-white font-display text-sm font-semibold uppercase tracking-[0.18em] px-7 py-4 transition-colors duration-150 whitespace-nowrap"
              >
                <span>{SITE_CONTENT.about.cta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
