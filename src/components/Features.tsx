import {ShieldCheck, Sofa, Truck, Wrench} from 'lucide-react';
import {FEATURES, type FeatureItem} from '../data/empireData';
import {Reveal} from './Reveal';

function FeatureIcon({icon}: {icon: FeatureItem['icon']}) {
  const className = 'w-6 h-6 text-[#C8A96E]';
  switch (icon) {
    case 'truck':
      return <Truck className={className} strokeWidth={1.6} />;
    case 'sofa':
      return <Sofa className={className} strokeWidth={1.6} />;
    case 'wrench':
      return <Wrench className={className} strokeWidth={1.6} />;
    case 'shield':
      return <ShieldCheck className={className} strokeWidth={1.6} />;
  }
}

export function Features() {
  return (
    <section className="py-20 sm:py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm text-[#C8A96E] tracking-[0.16em] mb-3">
            The Empire Promise
          </p>
          <h2 className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-semibold text-white leading-tight mb-4">
            Why Choose Empire Interior?
          </h2>
          <p className="text-[#B0B0B0] text-sm sm:text-base leading-relaxed">
            Every project pairs bespoke workshop craftsmanship with transparent
            pricing and zero hidden logistics fees.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => (
            <Reveal key={feature.id} delayMs={idx * 70}>
              <div className="luxury-card h-full p-7 rounded-sm flex flex-col">
                <div className="w-12 h-12 rounded-sm bg-[#C8A96E]/10 border border-[#C8A96E]/30 flex items-center justify-center mb-6">
                  <FeatureIcon icon={feature.icon} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm font-medium text-[#C8A96E] mb-3">
                  {feature.description}
                </p>
                <p className="text-sm text-[#B0B0B0] leading-relaxed mt-auto">
                  {feature.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
