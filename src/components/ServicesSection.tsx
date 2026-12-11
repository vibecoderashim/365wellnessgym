import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONTENT, type ServiceItem } from '../config/siteContent';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceCard({
  service,
  index,
  onSelect,
}: {
  service: ServiceItem;
  index: number;
  onSelect: (title: string) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 7,
      rotateY: x * 7,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: prefersReducedMotion
          ? undefined
          : `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group relative flex flex-col overflow-hidden border border-white/10 bg-[#111111] hover:border-[#E50914]/70"
    >
      {/* Image Header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1A1A]">
        <SafeImage
          src={service.image}
          alt={service.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          fallbackLabel={service.title}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent"
        />
        <span className="absolute top-4 left-5 font-display text-2xl font-bold tracking-[0.08em] text-white/90">
          {service.number}
        </span>
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#858585]">
            {service.focus}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.04em] text-white group-hover:text-[#E50914] transition-colors">
            {service.number} — {service.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/75">{service.description}</p>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelect(service.title)}
            className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-white hover:text-[#E50914] transition-colors cursor-pointer"
          >
            <span>Enquire About Program</span>
            <ArrowUpRight className="h-4 w-4 text-[#E50914]" aria-hidden="true" />
          </button>
          <span
            aria-hidden="true"
            className="h-[2px] w-0 bg-[#E50914] transition-all duration-200 group-hover:w-10"
          />
        </div>
      </div>
    </motion.article>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="training"
      aria-labelledby="training-heading"
      className="relative bg-[#080808] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-3">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
              <span>FITNESS SERVICES</span>
            </div>
            <h2
              id="training-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[0.02em] text-white"
            >
              TRAIN WITH <span className="text-[#E50914]">PURPOSE.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#858585]">
            Six core training pillars engineered for Damak athletes, beginners, and committed
            members pursuing real strength and lasting health.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SITE_CONTENT.services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onSelect={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
