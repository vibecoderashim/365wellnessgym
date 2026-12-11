import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';
import { SafeImage } from './SafeImage';

export function FacilitiesSection() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="relative bg-[#111111] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-3">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
              <span>TRAINING ENVIRONMENT</span>
            </div>
            <h2
              id="facilities-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[0.02em] text-white"
            >
              BUILT FOR <span className="text-[#E50914]">PERFORMANCE.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Scroll facilities left"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#080808] text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Scroll facilities right"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#080808] text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Category Overview Strip (Clean unboxed typography) */}
        <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium uppercase tracking-[0.16em] text-[#858585] border-y border-white/10 py-3.5">
          <span>Strength Equipment</span>
          <span aria-hidden="true" className="text-[#E50914]">·</span>
          <span>Free Weights</span>
          <span aria-hidden="true" className="text-[#E50914]">·</span>
          <span>Dumbbells &amp; Barbells</span>
          <span aria-hidden="true" className="text-[#E50914]">·</span>
          <span>Weight Machines</span>
          <span aria-hidden="true" className="text-[#E50914]">·</span>
          <span>Cardio Equipment</span>
          <span aria-hidden="true" className="text-[#E50914]">·</span>
          <span>Workout Area</span>
        </div>

        {/* Horizontal Editorial Gallery */}
        <div
          ref={scrollerRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
        >
          {SITE_CONTENT.facilities.map((facility, idx) => (
            <article
              key={facility.id}
              className="group relative snap-start shrink-0 w-[86vw] sm:w-[540px] lg:w-[660px] overflow-hidden border border-white/10 bg-[#080808]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  src={facility.image}
                  alt={facility.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  fallbackLabel={facility.title}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/45 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                    <span>0{idx + 1}</span>
                    <span aria-hidden="true">/</span>
                    <span className="text-white/75">{facility.category}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.03em] text-white">
                    {facility.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/75">
                    {facility.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
