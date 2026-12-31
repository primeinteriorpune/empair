import {useEffect, useRef, useState} from 'react';
import {STATS, type StatItem} from '../data/empireData';

function AnimatedStat({item, active}: {item: StatItem; active: boolean}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) {
      setDisplayValue(item.value);
      return;
    }

    const duration = item.value >= 100 ? 1500 : 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * item.value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, item.value]);

  return (
    <div className="text-center px-4 py-6">
      <div className="font-serif text-4xl sm:text-5xl font-semibold text-[#C8A96E] tabular-nums tracking-tight mb-2">
        {displayValue}
        <span>{item.suffix}</span>
      </div>
      <div className="text-sm sm:text-base font-medium text-white mb-1">
        {item.label}
      </div>
      <div className="text-xs sm:text-sm text-[#B0B0B0]">{item.context}</div>
    </div>
  );
}

export function StatsBar() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      {threshold: 0.25},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      aria-label="Key achievements"
      className="bg-[#141414] border-y border-[#C8A96E]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y divide-[#C8A96E]/10 sm:divide-y-0 sm:divide-x">
          {STATS.map((item) => (
            <AnimatedStat key={item.label} item={item} active={started} />
          ))}
        </div>
      </div>
    </section>
  );
}
