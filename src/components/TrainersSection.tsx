import { ArrowUpRight } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';
import { SafeImage } from './SafeImage';

interface TrainersSectionProps {
  onBookTrainer: (trainerTitle: string) => void;
}

export function TrainersSection({ onBookTrainer }: TrainersSectionProps) {
  return (
    <section
      id="trainers"
      aria-labelledby="trainers-heading"
      className="relative bg-[#080808] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-3">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
              <span>COACHING TEAM</span>
            </div>
            <h2
              id="trainers-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[0.02em] text-white"
            >
              TRAIN WITH <span className="text-[#E50914]">THE BEST.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#858585]">
            Editable coaching profiles structured for verified trainer names, certifications, and
            experience at 365 Wellness Gym.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {SITE_CONTENT.trainers.map((trainer) => (
            <article
              key={trainer.id}
              className="group flex flex-col justify-between overflow-hidden border border-white/10 bg-[#111111] hover:border-[#E50914]/70 transition-colors duration-200"
            >
              <div>
                <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#1A1A1A]">
                  <SafeImage
                    src={trainer.image}
                    alt={trainer.imageAlt}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    fallbackLabel={trainer.name}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent"
                  />
                </div>

                <div className="p-6 sm:p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                    {trainer.role}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                    {trainer.name}
                  </h3>

                  <dl className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-xs">
                    <div>
                      <dt className="uppercase tracking-[0.16em] text-[#858585]">Specialization</dt>
                      <dd className="mt-0.5 text-sm text-white/90">{trainer.specialization}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.16em] text-[#858585]">Experience</dt>
                      <dd className="mt-0.5 text-sm text-white/75">{trainer.experience}</dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-sm leading-relaxed text-white/70">
                    “{trainer.philosophy}”
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                <button
                  type="button"
                  onClick={() => onBookTrainer(`Personal Training — ${trainer.name}`)}
                  className="inline-flex w-full items-center justify-between border border-white/20 hover:border-[#E50914] hover:bg-[#E50914] px-5 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors cursor-pointer"
                >
                  <span>BOOK CONSULTATION</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
