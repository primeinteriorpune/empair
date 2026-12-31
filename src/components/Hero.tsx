import {useEffect, useState} from 'react';
import {ArrowDown, ArrowRight} from 'lucide-react';
import {CONTACT_INFO, HERO_IMAGE, LOGO_IMAGE} from '../data/empireData';

interface HeroProps {
  onConsultationClick: () => void;
}

export function Hero({onConsultationClick}: HeroProps) {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        setParallaxY(y * 0.28);
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#0D0D0D]"
    >
      <div
        className="absolute inset-0 -top-12 -bottom-12 will-change-transform"
        style={{transform: `translate3d(0, ${parallaxY}px, 0) scale(1.06)`}}
      >
        <img
          src={HERO_IMAGE}
          alt="Luxury dark contemporary living room interior designed by Empire Interior with walnut paneling, charcoal velvet sofa, and brass chandelier"
          loading="eager"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/80 via-[#0D0D0D]/55 to-[#0D0D0D]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,13,13,0.12)_0%,rgba(13,13,13,0.78)_100%)]"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-24 pb-20 text-center">
        <div className="inline-flex items-center justify-center mb-6">
          <img
            src={LOGO_IMAGE}
            alt="Empire Interior official emblem"
            loading="eager"
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-2 ring-[#C8A96E]/75 shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
          />
        </div>

        <p className="text-sm sm:text-base tracking-[0.22em] text-[#E8D2A2]/90 font-normal mb-5">
          {CONTACT_INFO.tagline}
        </p>

        <h1 className="font-serif text-[clamp(2.75rem,6.5vw,4.5rem)] font-bold leading-[1.08] tracking-tight gold-shimmer-text mb-6">
          {CONTACT_INFO.brand}
        </h1>

        <p className="text-lg sm:text-2xl font-light text-white/95 max-w-2xl mx-auto leading-relaxed mb-4">
          Transforming Spaces into Masterpieces
        </p>

        <p className="text-sm sm:text-base text-[#D0D0D0] max-w-xl mx-auto leading-relaxed mb-10">
          Bespoke residential interiors, modular kitchens, and handcrafted
          customised furniture across {CONTACT_INFO.serviceAreas} — with free
          delivery and hassle-free installation.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onConsultationClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 gold-gradient-btn px-8 py-4 rounded-sm text-sm sm:text-[15px] font-medium tracking-wide whitespace-nowrap cursor-pointer"
          >
            <span>Get Free Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-sm border border-[#C8A96E] text-[#E8D2A2] hover:bg-[#C8A96E]/12 hover:text-white transition-colors text-sm sm:text-[15px] font-medium tracking-wide whitespace-nowrap"
          >
            View Our Work
          </a>
        </div>
      </div>

      <a
        href="#stats"
        aria-label="Scroll down to highlights"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-2 text-[#C8A96E]/80 hover:text-[#E8D2A2] transition-colors"
      >
        <span className="text-xs tracking-[0.18em]">Explore</span>
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#C8A96E]/40 animate-bounce">
          <ArrowDown className="w-4 h-4" />
        </span>
      </a>
    </section>
  );
}
