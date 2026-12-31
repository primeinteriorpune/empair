import {ArrowRight, Check} from 'lucide-react';
import {ABOUT_IMAGE} from '../data/empireData';
import {ResilientImage} from './ResilientImage';
import {Reveal} from './Reveal';

const ABOUT_PILLARS = [
  {
    title: 'Premium materials',
    desc: 'Kiln-dried solid woods, moisture-resistant boards, European hardware, and hand-selected stones.',
  },
  {
    title: 'Expert designers',
    desc: 'In-house interior architects and master craftsmen translating lifestyle briefs into livable luxury.',
  },
  {
    title: 'On-time delivery',
    desc: 'Milestone-tracked workshop production with complimentary doorstep delivery and guided handover.',
  },
];

interface AboutProps {
  onConsultationClick: () => void;
}

export function About({onConsultationClick}: AboutProps) {
  return (
    <section id="about" className="py-20 sm:py-24 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] rounded-sm overflow-hidden border border-[#C8A96E]/25">
              <ResilientImage
                src={ABOUT_IMAGE}
                alt="Bespoke luxury dining lounge featuring custom dark oak millwork, marble table with brass inlay, and cognac leather seating"
                loading="lazy"
                fallbackTitle="Bespoke Craftsmanship"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 border-t border-[#C8A96E]/35 pt-4">
                <div>
                  <p className="font-serif text-lg text-white">
                    Handcrafted Millwork
                  </p>
                  <p className="text-xs text-[#E8D2A2]/90">
                    Tailored dimensions · In-house workshop
                  </p>
                </div>
                <span className="font-serif text-2xl text-[#C8A96E] tabular-nums">
                  8 Yrs
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm text-[#C8A96E] tracking-[0.16em] mb-3">
              Our Heritage
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-semibold text-white leading-tight mb-6">
              About Empire Interior
            </h2>
            <p className="text-[#D4D4D4] text-sm sm:text-base leading-relaxed mb-4">
              Empire Interior is a full-service luxury interior design and
              customised furniture studio built on one conviction: exceptional
              spaces should feel effortless to live in and enduringly refined.
            </p>
            <p className="text-[#B0B0B0] text-sm sm:text-base leading-relaxed mb-8">
              Over the past 8 years, our designers, engineers, and master
              carpenters have completed 100+ residences, modular kitchens,
              wardrobes, and executive offices. Every piece is proportioned to
              your exact floor plan — never pulled from a generic warehouse.
            </p>

            <div className="space-y-4 mb-9">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 pb-4 border-b border-white/10 last:border-b-0 last:pb-0"
                >
                  <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#C8A96E]/15 border border-[#C8A96E]/45 text-[#C8A96E] shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-medium text-white mb-0.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#B0B0B0] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <button
                type="button"
                onClick={onConsultationClick}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#C8A96E] hover:text-[#E8D2A2] border-b border-[#C8A96E]/50 hover:border-[#E8D2A2] pb-1 transition-colors cursor-pointer"
              >
                <span>Schedule a complimentary site visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
