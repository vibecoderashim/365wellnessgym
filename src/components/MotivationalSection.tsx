import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONTENT } from '../config/siteContent';
import { SafeImage } from './SafeImage';

export function MotivationalSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="motivational-heading"
      className="relative flex min-h-[78svh] items-center overflow-hidden bg-[#080808] py-24 border-t border-white/10"
    >
      {/* Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <SafeImage
          src={SITE_CONTENT.motivational.backdropImage}
          alt="Heavy barbell resting on lifting platform with atmospheric chalk haze"
          className="h-full w-full object-cover object-center opacity-35"
          fallbackLabel="365 Discipline"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#080808]/60 to-[#080808]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.18),transparent_62%)]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 w-full">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          <h2
            id="motivational-heading"
            className="font-display text-5xl sm:text-7xl lg:text-[6.2rem] font-bold uppercase leading-[0.92] tracking-[0.02em] text-white"
          >
            {SITE_CONTENT.motivational.headlineLines.map((line, idx) => (
              <span
                key={line}
                className={`block ${idx === 2 ? 'text-[#E50914]' : 'text-white'}`}
              >
                {line}
              </span>
            ))}
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/15 pt-8">
            <div className="space-y-1.5 text-base sm:text-lg text-white/85 font-medium">
              {SITE_CONTENT.motivational.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="md:text-right font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.08em] text-white">
              {SITE_CONTENT.motivational.campaignLines.map((line, idx) => (
                <p key={line} className={idx === 2 ? 'text-[#E50914]' : 'text-white'}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
