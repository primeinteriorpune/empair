import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Quote, Star} from 'lucide-react';
import {TESTIMONIALS} from '../data/empireData';
import {Reveal} from './Reveal';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      aria-label="Client testimonials"
      className="py-20 sm:py-24 bg-[#1A1A1A]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm text-[#C8A96E] tracking-[0.16em] mb-3">
            Client Stories
          </p>
          <h2 className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-semibold text-white leading-tight mb-4">
            What Our Clients Say
          </h2>
          <p className="text-sm sm:text-base text-[#B0B0B0] leading-relaxed">
            Hear from homeowners and business leaders living and working inside
            Empire Interior spaces.
          </p>
        </Reveal>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-sm">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{transform: `translate3d(-${activeIndex * 100}%, 0, 0)`}}
            >
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="w-full shrink-0 bg-[#222222] border border-[#C8A96E]/25 rounded-sm p-8 sm:p-12 text-center"
                >
                  <Quote
                    className="w-9 h-9 text-[#C8A96E]/45 mx-auto mb-6"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />

                  <div
                    className="flex items-center justify-center gap-1.5 mb-6"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({length: item.rating}).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 text-[#C8A96E] fill-[#C8A96E]"
                      />
                    ))}
                  </div>

                  <blockquote className="font-serif text-lg sm:text-2xl text-white/95 leading-relaxed max-w-3xl mx-auto mb-8 font-normal italic">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>

                  <div className="pt-5 border-t border-white/10 inline-flex flex-col items-center">
                    <cite className="not-italic font-sans text-base font-medium text-white">
                      {item.name}
                    </cite>
                    <p className="text-xs sm:text-sm text-[#C8A96E] mt-1">
                      {item.location}
                      <span className="mx-2 text-white/30">·</span>
                      <span className="text-[#B0B0B0]">{item.project}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#222222] border border-[#C8A96E]/35 text-[#E8D2A2] hover:bg-[#C8A96E] hover:text-[#0D0D0D] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View review from ${item.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-8 bg-[#C8A96E]'
                        : 'w-2 bg-[#C8A96E]/35 hover:bg-[#C8A96E]/65'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#222222] border border-[#C8A96E]/35 text-[#E8D2A2] hover:bg-[#C8A96E] hover:text-[#0D0D0D] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
