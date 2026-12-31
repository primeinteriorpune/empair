import {Facebook, Instagram, Mail, MapPin, Phone, Youtube} from 'lucide-react';
import {CONTACT_INFO, LOGO_IMAGE, SERVICES} from '../data/empireData';

const QUICK_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Portfolio', href: '#portfolio'},
  {label: 'Contact', href: '#contact'},
];

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: CONTACT_INFO.instagramHref,
    icon: Instagram,
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: Facebook,
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: Youtube,
  },
];

export function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#C8A96E]/35 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3 font-serif text-2xl font-semibold text-[#C8A96E] tracking-wide mb-3"
            >
              <img
                src={LOGO_IMAGE}
                alt="Empire Interior logo"
                loading="lazy"
                className="w-12 h-12 rounded-full object-cover ring-1 ring-[#C8A96E]/60 shrink-0"
              />
              <span>{CONTACT_INFO.brand}</span>
            </a>
            <p className="text-xs text-[#E8D2A2]/80 mb-4">
              {CONTACT_INFO.tagline}
            </p>
            <p className="text-sm text-[#B0B0B0] leading-relaxed mb-6">
              Bespoke residential and commercial interiors, modular kitchens,
              and handcrafted customised furniture with free delivery and
              installation.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-10 h-10 rounded-sm bg-[#1A1A1A] border border-[#C8A96E]/25 text-[#C8A96E] hover:bg-[#C8A96E] hover:text-[#0D0D0D] flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#B0B0B0] hover:text-[#C8A96E] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-5">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-[#B0B0B0] hover:text-[#C8A96E] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-white mb-5">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-3 text-sm text-[#D0D0D0] hover:text-[#C8A96E] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C8A96E] shrink-0" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-3 text-sm text-[#D0D0D0] hover:text-[#C8A96E] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#C8A96E] shrink-0" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-3 text-sm text-[#D0D0D0]">
                <MapPin className="w-4 h-4 text-[#C8A96E] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.serviceAreas}</span>
              </li>
              <li className="text-sm text-[#9E9E9E]">{CONTACT_INFO.hours}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#9E9E9E]">
          <p>&copy; 2025 Empire Interior. All rights reserved.</p>
          <p className="text-[#C8A96E]/80">
            Free Delivery · Free Installation · Customised Furniture
          </p>
        </div>
      </div>
    </footer>
  );
}
