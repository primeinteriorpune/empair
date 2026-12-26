import {useEffect, useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
} from '../data/empireData';
import {ResilientImage} from './ResilientImage';
import {Reveal} from './Reveal';

export function Portfolio() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (category: PortfolioCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="portfolio" className="py-20 sm:py-24 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm text-[#C8A96E] tracking-[0.16em] mb-3">
            Selected Works
          </p>
          <h2 className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-semibold text-white leading-tight mb-4">
            Our Masterpieces
          </h2>
          <p className="text-sm sm:text-base text-[#B0B0B0] leading-relaxed">
            Browse signature residential, modular kitchen, bedroom, and office
            commissions completed across India.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Filter portfolio by room type"
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`px-5 py-2.5 rounded-sm text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#C8A96E] text-[#0D0D0D] border-[#C8A96E]'
                    : 'bg-[#222222] text-[#D0D0D0] border-[#C8A96E]/20 hover:border-[#C8A96E]/60 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full break-inside-avoid text-left bg-[#222222] rounded-sm overflow-hidden border border-[#C8A96E]/15 hover:border-[#C8A96E]/55 transition-all duration-300 cursor-pointer focus-visible:outline-[#C8A96E]"
            >
              <div
                className={`relative overflow-hidden bg-[#111111] ${
                  item.orientation === 'portrait'
                    ? 'aspect-[3/4]'
                    : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/88 via-[#0D0D0D]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                />

                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 w-9 h-9 rounded-sm bg-[#0D0D0D]/70 border border-[#C8A96E]/40 text-[#C8A96E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-4 h-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs text-[#E8D2A2]/90 mb-1.5">
                    <span>{item.category}</span>
                    <span className="mx-2 text-[#C8A96E]/60">·</span>
                    <span>{item.location}</span>
                    <span className="mx-2 text-[#C8A96E]/60">·</span>
                    <span className="tabular-nums">{item.area}</span>
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-white leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <button
            type="button"
            aria-label="Close lightbox backdrop"
            onClick={() => setLightboxIndex(null)}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-pointer"
          />

          <div className="relative z-10 w-full max-w-5xl max-h-[92vh] flex flex-col bg-[#141414] border border-[#C8A96E]/35 rounded-sm overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10 shrink-0">
              <div className="min-w-0">
                <p className="text-xs text-[#C8A96E] truncate">
                  {activeItem.category} · {activeItem.location} ·{' '}
                  {activeItem.area} · {activeItem.year}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-serif text-xl sm:text-2xl font-semibold text-white truncate"
                >
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline text-xs text-[#B0B0B0] tabular-nums mr-2">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-white/15 text-[#D0D0D0] hover:text-white hover:border-[#C8A96E]/60 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 min-h-[280px] max-h-[68vh] bg-[#0A0A0A] flex items-center justify-center">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                loading="eager"
                fallbackTitle={activeItem.title}
                className="max-h-[68vh] w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length,
                      )
                    }
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0D0D0D]/80 border border-[#C8A96E]/45 text-[#E8D2A2] hover:bg-[#C8A96E] hover:text-[#0D0D0D] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % filteredItems.length,
                      )
                    }
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0D0D0D]/80 border border-[#C8A96E]/45 text-[#E8D2A2] hover:bg-[#C8A96E] hover:text-[#0D0D0D] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-[#1A1A1A] border-t border-white/10">
              <p className="text-sm text-[#CFCFCF] leading-relaxed">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
