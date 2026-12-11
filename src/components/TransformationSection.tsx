import { useState } from 'react';
import { ArrowRight, MoveHorizontal } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';
import { clampSliderPercent } from '../utils/gymLogic';
import { SafeImage } from './SafeImage';

interface TransformationSectionProps {
  onStartJourney: () => void;
}

export function TransformationSection({ onStartJourney }: TransformationSectionProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const { comparison, milestones } = SITE_CONTENT.transformations;

  const updateFromPointer = (clientX: number, rect: DOMRect) => {
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(clampSliderPercent(pct));
  };

  return (
    <section
      id="transformations"
      aria-labelledby="transformations-heading"
      className="relative bg-[#111111] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-3">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
              <span>TRANSFORMATIONS</span>
            </div>
            <h2
              id="transformations-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.98] tracking-[0.02em] text-white"
            >
              {SITE_CONTENT.transformations.headingLines[0]}
              <span className="block text-[#E50914]">
                {SITE_CONTENT.transformations.headingLines[1]}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#858585]">
            {SITE_CONTENT.transformations.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Before / After Comparison Slider */}
          <div className="lg:col-span-7 flex flex-col border border-white/10 bg-[#080808]">
            <div
              data-testid="transformation-comparison"
              data-slider-pos={sliderPos}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromPointer(e.clientX, e.currentTarget.getBoundingClientRect());
              }}
              onPointerMove={(e) => {
                if (e.buttons !== 1) return;
                updateFromPointer(e.clientX, e.currentTarget.getBoundingClientRect());
              }}
              className="relative aspect-[4/3] w-full overflow-hidden select-none touch-none cursor-ew-resize"
            >
              {/* After Image (Full Base) */}
              <SafeImage
                src={comparison.afterImage}
                alt="After stage preview in dark gym studio"
                className="h-full w-full object-cover"
                fallbackLabel="Consistent Discipline"
              />

              {/* Before Image (Clipped Layer) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <SafeImage
                  src={comparison.beforeImage}
                  alt="Starting stage preview in dark gym studio"
                  className="h-full w-full object-cover object-top grayscale contrast-110"
                  fallbackLabel="Starting Foundation"
                />
              </div>

              {/* Vertical Divider Line & Drag Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#E50914]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center border border-white/40 bg-[#080808] text-white">
                  <MoveHorizontal className="h-4 w-4 text-[#E50914]" />
                </div>
              </div>

              {/* Clean Scrim Labels */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-[#080808]/95 via-[#080808]/60 to-transparent px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.16em]">
                <span className="text-white/85">{comparison.beforeLabel}</span>
                <span className="text-[#E50914]">{comparison.afterLabel}</span>
              </div>
            </div>

            {/* Accessible Keyboard Range Control */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-t border-white/10">
              <div>
                <h3 className="font-display text-lg font-semibold uppercase tracking-[0.06em] text-white">
                  {comparison.title}
                </h3>
                <p className="text-xs text-[#858585] mt-1">{comparison.caption}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <label
                  htmlFor="comparison-range"
                  className="text-xs font-medium uppercase tracking-[0.14em] text-white/75"
                >
                  Compare
                </label>
                <input
                  id="comparison-range"
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(clampSliderPercent(Number(e.target.value)))}
                  aria-label="Adjust transformation comparison slider"
                  className="w-28 accent-[#E50914] cursor-pointer"
                />
                <span className="font-mono text-xs tabular-nums text-white/80 w-9 text-right">
                  {sliderPos}%
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editable Member Milestone Slots + Conversion CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {milestones.map((item) => (
                <article
                  key={item.id}
                  className="border border-white/10 bg-[#080808] p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.16em] text-[#858585]">
                    <span className="text-[#E50914] font-semibold">{item.focusArea}</span>
                    <span>{item.timelineNote}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{item.description}</p>
                </article>
              ))}
            </div>

            <div className="border border-white/15 bg-[#161616] p-6 sm:p-7">
              <p className="font-display text-xl font-bold uppercase tracking-[0.05em] text-white">
                READY TO WRITE YOUR OWN PROGRESS STORY?
              </p>
              <p className="mt-2 text-sm text-[#858585]">
                Start with a clear training plan at 365 Wellness Gym in Damak.
              </p>
              <button
                type="button"
                onClick={onStartJourney}
                className="mt-5 group inline-flex items-center gap-3 bg-[#E50914] hover:bg-[#990000] text-white font-display text-sm font-semibold uppercase tracking-[0.16em] px-6 py-3.5 transition-colors cursor-pointer"
              >
                <span>START YOUR FITNESS JOURNEY</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
