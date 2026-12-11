import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  SITE_CONTENT,
  type GalleryCategory,
  type GalleryItem,
} from '../config/siteContent';
import { filterGalleryItems } from '../utils/gymLogic';
import { SafeImage } from './SafeImage';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Interior',
  'Strength',
  'Athletes',
  'Conditioning',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = filterGalleryItems(SITE_CONTENT.gallery, activeCategory);
  const activePhoto: GalleryItem | null =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative bg-[#111111] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-3">
              <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
              <span>GYM GALLERY</span>
            </div>
            <h2
              id="gallery-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[0.02em] text-white"
            >
              INSIDE <span className="text-[#E50914]">365 WELLNESS.</span>
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="group"
            aria-label="Filter gym gallery"
            className="flex flex-wrap items-center gap-1.5 border border-white/10 bg-[#080808] p-1"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                aria-pressed={activeCategory === category}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#E50914] text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open ${item.title} in gallery lightbox`}
              className={`group relative overflow-hidden border border-white/10 bg-[#080808] text-left cursor-pointer focus-visible:outline-[#E50914] ${
                item.aspect === 'wide' && activeCategory === 'All' ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fallbackLabel={item.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-[#080808]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E50914]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold uppercase tracking-[0.04em] text-white">
                    {item.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Dialog */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery Lightbox: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/95 p-4 sm:p-8"
        >
          <div className="relative w-full max-w-5xl border border-white/15 bg-[#111111]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em]">
                <span className="text-[#E50914] font-semibold">{activePhoto.category}</span>
                <span aria-hidden="true" className="text-white/30">/</span>
                <span className="font-mono tabular-nums text-white/75">
                  {lightboxIndex + 1} of {visibleItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] max-h-[70vh] w-full bg-[#080808]">
              <SafeImage
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                loading="eager"
                className="h-full w-full object-contain"
                fallbackLabel={activePhoto.title}
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length,
                      )
                    }
                    aria-label="Previous gallery image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-[#080808]/85 text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    aria-label="Next gallery image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-[#080808]/85 text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-white/10 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-[#858585]">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
