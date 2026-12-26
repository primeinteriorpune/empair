import {PROCESS_STEPS} from '../data/empireData';
import {Reveal} from './Reveal';

export function Process() {
  return (
    <section id="process" className="py-20 sm:py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm text-[#C8A96E] tracking-[0.16em] mb-3">
            Seamless Execution
          </p>
          <h2 className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-semibold text-white leading-tight mb-4">
            How We Work
          </h2>
          <p className="text-sm sm:text-base text-[#B0B0B0] leading-relaxed">
            A transparent five-stage workflow from initial site consultation to
            complimentary installation and warranty handover.
          </p>
        </Reveal>

        <div className="relative">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-px bg-gradient-to-r from-[#C8A96E]/20 via-[#C8A96E]/65 to-[#C8A96E]/20"
          />

          {/* Mobile vertical connector */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-[#C8A96E]/60 via-[#C8A96E]/35 to-[#C8A96E]/60"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6 relative">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 80}>
                <li className="flex lg:flex-col items-start lg:items-center lg:text-center gap-5 lg:gap-6">
                  <div className="relative z-10 w-16 h-16 rounded-full bg-[#141414] border-2 border-[#C8A96E] flex items-center justify-center shrink-0 shadow-[0_0_24px_-6px_rgba(200,169,110,0.45)]">
                    <span className="font-serif text-xl font-semibold text-[#E8D2A2] tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <div className="pt-1 lg:pt-0">
                    <p className="text-xs text-[#C8A96E] mb-1.5">
                      Step {idx + 1}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-white mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#B0B0B0] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
