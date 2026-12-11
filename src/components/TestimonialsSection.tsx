import { ArrowRight, Quote } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';

interface TestimonialsSectionProps {
  onShareStory: () => void;
}

export function TestimonialsSection({ onShareStory }: TestimonialsSectionProps) {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative bg-[#080808] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-3">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
              <span>COMMUNITY VOICES</span>
            </div>
            <h2
              id="testimonials-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.98] tracking-[0.02em] text-white"
            >
              {SITE_CONTENT.testimonials.headingLines[0]}{' '}
              {SITE_CONTENT.testimonials.headingLines[1]}
              <span className="block text-[#E50914]">
                {SITE_CONTENT.testimonials.headingLines[2]}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#858585]">
            {SITE_CONTENT.testimonials.notice}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {SITE_CONTENT.testimonials.slots.map((slot) => (
            <article
              key={slot.id}
              className="flex flex-col justify-between border border-white/10 bg-[#111111] p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <Quote className="h-6 w-6 text-[#E50914]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#858585]">
                    {slot.journeyFocus}
                  </span>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-white/80">“{slot.quote}”</p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="font-display text-lg font-semibold uppercase tracking-[0.06em] text-white">
                  {slot.memberName}
                </p>
                <p className="mt-1 text-xs text-[#858585]">{slot.experienceNote}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 bg-[#111111] px-6 py-5">
          <p className="text-sm text-white/80">
            Training at 365 Wellness Gym in Damak? Submit your genuine experience to be featured
            with permission.
          </p>
          <button
            type="button"
            onClick={onShareStory}
            className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#E50914] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>SHARE YOUR EXPERIENCE</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
