import {useEffect, useState} from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  ChefHat,
  Home,
  KeyRound,
  Layers,
  X,
} from 'lucide-react';
import {SERVICES, type ServiceItem} from '../data/empireData';
import {Reveal} from './Reveal';

function ServiceIcon({icon}: {icon: ServiceItem['icon']}) {
  const className = 'w-6 h-6 text-[#C8A96E]';
  switch (icon) {
    case 'home':
      return <Home className={className} strokeWidth={1.5} />;
    case 'building':
      return <Building2 className={className} strokeWidth={1.5} />;
    case 'chefHat':
      return <ChefHat className={className} strokeWidth={1.5} />;
    case 'layers':
      return <Layers className={className} strokeWidth={1.5} />;
    case 'briefcase':
      return <Briefcase className={className} strokeWidth={1.5} />;
    case 'key':
      return <KeyRound className={className} strokeWidth={1.5} />;
  }
}

interface ServicesProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export function Services({onSelectServiceForContact}: ServicesProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeService]);

  return (
    <section id="services" className="py-20 sm:py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm text-[#C8A96E] tracking-[0.16em] mb-3">
              Design &amp; Fabrication
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-semibold text-white leading-tight">
              Our Services
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#B0B0B0] max-w-md leading-relaxed">
            End-to-end luxury interior architecture, modular systems, and
            bespoke furniture under a single experienced team.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delayMs={(idx % 3) * 70}>
              <article className="luxury-card h-full p-8 rounded-sm flex flex-col group">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-sm bg-[#C8A96E]/10 border border-[#C8A96E]/25 flex items-center justify-center shrink-0">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <span className="font-serif text-lg text-[#C8A96E]/70 tabular-nums">
                    {service.index}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-white mb-3 leading-snug">
                  {service.title}
                </h3>

                <p className="text-sm text-[#B0B0B0] leading-relaxed mb-6 flex-1">
                  {service.shortDesc}
                </p>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#9E9E9E] tabular-nums">
                    Est. {service.timeline}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C8A96E] hover:text-[#E8D2A2] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {activeService && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <button
            type="button"
            aria-label="Close service details"
            onClick={() => setActiveService(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
          />

          <div className="relative z-10 w-full max-w-xl bg-[#1A1A1A] border border-[#C8A96E]/40 rounded-sm p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-sm bg-[#C8A96E]/10 border border-[#C8A96E]/30 flex items-center justify-center shrink-0">
                  <ServiceIcon icon={activeService.icon} />
                </div>
                <div>
                  <p className="text-xs text-[#C8A96E] tracking-[0.12em] mb-1">
                    Service {activeService.index} · {activeService.timeline}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-serif text-2xl font-semibold text-white leading-tight"
                  >
                    {activeService.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close modal"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-white/15 text-[#B0B0B0] hover:text-white hover:border-[#C8A96E]/50 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-[#D4D4D4] leading-relaxed mt-6 mb-6">
              {activeService.fullDesc}
            </p>

            <div className="mb-8">
              <h4 className="font-sans text-sm font-medium text-[#E8D2A2] mb-3">
                What&apos;s Included
              </h4>
              <ul className="space-y-2.5">
                {activeService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#CFCFCF]"
                  >
                    <Check
                      className="w-4 h-4 text-[#C8A96E] shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  const chosen = activeService.title;
                  setActiveService(null);
                  onSelectServiceForContact(chosen);
                }}
                className="flex-1 gold-gradient-btn py-3 px-6 rounded-sm text-sm font-medium tracking-wide cursor-pointer"
              >
                Book Free Consultation
              </button>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="py-3 px-6 rounded-sm border border-white/15 text-sm text-[#D0D0D0] hover:border-[#C8A96E]/50 hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
