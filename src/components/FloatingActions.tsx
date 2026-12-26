import {Phone} from 'lucide-react';
import {CONTACT_INFO} from '../data/empireData';

export function FloatingActions() {
  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex items-center gap-3"
      aria-label="Quick contact actions"
    >
      <a
        href={CONTACT_INFO.phoneHref}
        aria-label="Call Empire Interior"
        title="Call us: +91 8585852398"
        className="soft-pulse-ring gold-pulse w-12 h-12 sm:w-14 sm:h-14 rounded-full gold-gradient-btn flex items-center justify-center shadow-[0_10px_25px_rgba(0,0,0,0.55)]"
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-[#0D0D0D]" strokeWidth={2} />
      </a>

      <div className="relative group">
        <span
          role="tooltip"
          className="pointer-events-none hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#1A1A1A] text-white text-xs font-medium px-3.5 py-2 rounded-sm border border-[#C8A96E]/40 whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-xl"
        >
          Chat with us! Free consultation
        </span>
        <a
          href={CONTACT_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp for a free consultation"
          className="soft-pulse-ring whatsapp-pulse w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_10px_25px_rgba(0,0,0,0.55)] hover:brightness-95 transition"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="w-6 h-6 sm:w-7 sm:h-7 fill-white"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.78 13.97c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.42-.13-.97-.31-1.67-.61-2.94-1.27-4.86-4.24-5.01-4.43-.14-.2-1.19-1.59-1.19-3.03 0-1.44.75-2.15 1.02-2.44.27-.29.59-.37.78-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.73-.85.93-1.14.2-.29.39-.24.66-.15.27.1 1.71.8 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
