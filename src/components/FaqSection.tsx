import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(SITE_CONTENT.faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-[#111111] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-3">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2
              id="faq-heading"
              className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.98] tracking-[0.02em] text-white"
            >
              QUESTIONS <span className="block text-[#E50914]">ANSWERED.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#858585]">
              Everything you need to know about getting started at 365 Wellness Gym in Damak,
              Jhapa, Nepal.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
            {SITE_CONTENT.faqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-base sm:text-lg font-medium text-white hover:text-[#E50914] transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#E50914] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-white/75"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
