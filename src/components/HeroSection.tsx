import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { IMAGES, SITE_CONTENT } from '../config/siteContent';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOpenJoin: (preselectedService?: string) => void;
}

export function HeroSection({ onOpenJoin }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [showAlternateHeadline, setShowAlternateHeadline] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setShowAlternateHeadline((prev) => !prev);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({
      x: normX * 22,
      y: normY * 16,
    });
  };

  const activeHeadline = showAlternateHeadline
    ? SITE_CONTENT.hero.alternateHeadlineLines
    : SITE_CONTENT.hero.primaryHeadlineLines;

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#080808] pt-20 pb-16"
    >
      {/* Background Cinematic Photography with Subtle Parallax */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          transform: prefersReducedMotion
            ? undefined
            : `translate3d(${mouseOffset.x * -0.4}px, ${mouseOffset.y * -0.35}px, 0) scale(1.04)`,
          transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <SafeImage
          src={IMAGES.heroBodybuilder}
          alt="Muscular bodybuilder gripping an Olympic barbell inside a dark modern strength gym with dramatic red rim lighting"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-center brightness-[0.92] contrast-[1.08]"
          fallbackLabel="365 Wellness Gym · Damak"
        />
      </div>

      {/* Measured Contrast Scrims for WCAG AA Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/68 to-[#080808]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/45"
      />

      {/* Subtle Desktop Mouse-Follow Red Atmospheric Rim Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background: `radial-gradient(620px circle at ${50 + mouseOffset.x * 1.4}% ${48 + mouseOffset.y * 1.6}%, rgba(229, 9, 20, 0.14), transparent 65%)`,
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          {/* Small Top Label — Clean Unboxed Typography */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-[#E50914]"
          >
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#E50914]" />
            <span>{SITE_CONTENT.hero.topLabel}</span>
          </motion.div>

          {/* Main Display Headline */}
          <motion.div
            key={showAlternateHeadline ? 'alt' : 'primary'}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-[120px] sm:min-h-[168px] lg:min-h-[210px] flex flex-col justify-center"
          >
            <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold uppercase leading-[0.94] tracking-[0.02em] text-white">
              {activeHeadline.map((line, index) => (
                <span
                  key={line}
                  className={`block ${
                    index === activeHeadline.length - 1 ? 'text-[#E50914]' : 'text-white'
                  }`}
                >
                  {line}
                </span>
              ))}
            </h1>
          </motion.div>

          {/* Supporting Copy */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/80 font-normal"
          >
            {SITE_CONTENT.hero.supportingText}
          </motion.p>

          {/* Brand Tagline & Slogan */}
          <div className="mt-4 space-y-1">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-white/90">
              {SITE_CONTENT.business.slogan}
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FACC15]">
              {SITE_CONTENT.business.secondaryCampaign}
            </p>
          </div>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onOpenJoin('Grand Opening — 15 Days Admission Free')}
              className="group inline-flex items-center gap-3 bg-[#E50914] hover:bg-[#990000] active:scale-[0.98] text-white font-display text-sm sm:text-base font-semibold uppercase tracking-[0.16em] px-7 py-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{SITE_CONTENT.hero.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <a
              href="#membership"
              className="inline-flex items-center justify-center border border-[#FACC15] bg-[#080808]/75 hover:bg-[#FACC15] hover:text-[#080808] text-[#FACC15] font-display text-sm sm:text-base font-bold uppercase tracking-[0.16em] px-7 py-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              GRAND OPENING · 15 DAYS FREE
            </a>
          </motion.div>

          {/* Subtle Campaign Motto Toggle */}
          <div className="mt-9 flex items-center gap-4 text-xs text-white/60">
            <button
              type="button"
              onClick={() => setShowAlternateHeadline((prev) => !prev)}
              className="inline-flex items-center gap-2 uppercase tracking-[0.18em] text-white/65 hover:text-white transition-colors cursor-pointer"
            >
              <span className="h-[1px] w-6 bg-[#E50914]" aria-hidden="true" />
              <span>{SITE_CONTENT.grandOpening.urgencyCallout} · {SITE_CONTENT.grandOpening.lastDateLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About 365 Wellness Gym"
        className="absolute bottom-8 right-6 lg:right-10 z-10 hidden sm:inline-flex flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/65 hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-[#E50914]" aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  );
}
