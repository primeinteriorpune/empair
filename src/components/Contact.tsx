import {useEffect, useState, type FormEvent} from 'react';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {CONTACT_INFO, SERVICES} from '../data/empireData';
import {Reveal} from './Reveal';

interface ContactProps {
  selectedServicePreset?: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const DEFAULT_SERVICE = SERVICES[0].title;

export function Contact({selectedServicePreset}: ContactProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service: selectedServicePreset || DEFAULT_SERVICE,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedServicePreset) {
      setForm((prev) => ({...prev, service: selectedServicePreset}));
      setSubmitted(false);
    }
  }, [selectedServicePreset]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message =
        'Please tell us briefly about your space or requirement.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: '',
      phone: '',
      email: '',
      service: DEFAULT_SERVICE,
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  const inputBase =
    'w-full bg-[#141414] border rounded-sm px-4 py-3 text-sm text-white placeholder-[#7D7D7D] transition-colors focus:outline-none focus:border-[#C8A96E]';

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm text-[#C8A96E] tracking-[0.16em] mb-3">
            Start Your Project
          </p>
          <h2 className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-semibold text-white leading-tight mb-4">
            Get In Touch
          </h2>
          <p className="text-sm sm:text-base text-[#B0B0B0] leading-relaxed">
            Share your floor plan, room dimensions, or renovation goals to book
            a free design consultation with our team.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <Reveal className="lg:col-span-7">
            <div className="h-full bg-[#222222] border border-[#C8A96E]/20 rounded-sm p-6 sm:p-9">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-[#C8A96E]/15 border border-[#C8A96E]/50 flex items-center justify-center mb-5 text-[#C8A96E]">
                    <CheckCircle2 className="w-8 h-8" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-3">
                    Consultation Request Received
                  </h3>
                  <p className="text-sm sm:text-base text-[#CFCFCF] max-w-md leading-relaxed mb-2">
                    Thank you, <span className="text-white">{form.name}</span>.
                    Our design specialist will reach out regarding{' '}
                    <span className="text-[#E8D2A2]">{form.service}</span> on{' '}
                    <span className="text-white tabular-nums">
                      {form.phone}
                    </span>{' '}
                    within one business day.
                  </p>
                  <p className="text-xs text-[#9E9E9E] mb-8">
                    Need immediate assistance? Reach us directly on WhatsApp at{' '}
                    {CONTACT_INFO.phoneDisplay}.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={CONTACT_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-[#25D366] text-[#0D0D0D] font-medium text-sm hover:brightness-95 transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 rounded-sm border border-[#C8A96E]/45 text-[#E8D2A2] text-sm hover:bg-[#C8A96E]/10 transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm text-[#E5E5E5] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm({...form, name: e.target.value});
                          if (errors.name)
                            setErrors({...errors, name: undefined});
                        }}
                        placeholder="e.g. Rohan Mehta"
                        aria-invalid={Boolean(errors.name)}
                        className={`${inputBase} ${
                          errors.name
                            ? 'border-red-400/80'
                            : 'border-white/15 hover:border-[#C8A96E]/45'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm text-[#E5E5E5] mb-2"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({...form, phone: e.target.value});
                          if (errors.phone)
                            setErrors({...errors, phone: undefined});
                        }}
                        placeholder="+91 9876543210"
                        aria-invalid={Boolean(errors.phone)}
                        className={`${inputBase} tabular-nums ${
                          errors.phone
                            ? 'border-red-400/80'
                            : 'border-white/15 hover:border-[#C8A96E]/45'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm text-[#E5E5E5] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({...form, email: e.target.value});
                          if (errors.email)
                            setErrors({...errors, email: undefined});
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`${inputBase} ${
                          errors.email
                            ? 'border-red-400/80'
                            : 'border-white/15 hover:border-[#C8A96E]/45'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm text-[#E5E5E5] mb-2"
                      >
                        Service Interested In
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={form.service}
                        onChange={(e) =>
                          setForm({...form, service: e.target.value})
                        }
                        className={`${inputBase} border-white/15 hover:border-[#C8A96E]/45 cursor-pointer`}
                      >
                        {SERVICES.map((service) => (
                          <option
                            key={service.id}
                            value={service.title}
                            className="bg-[#1A1A1A] text-white"
                          >
                            {service.title}
                          </option>
                        ))}
                        <option
                          value="Customised Furniture"
                          className="bg-[#1A1A1A] text-white"
                        >
                          Customised Furniture
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm text-[#E5E5E5] mb-2"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm({...form, message: e.target.value});
                        if (errors.message)
                          setErrors({...errors, message: undefined});
                      }}
                      placeholder="Tell us about your property type, preferred style, room sizes, or target timeline..."
                      aria-invalid={Boolean(errors.message)}
                      className={`${inputBase} resize-y min-h-[120px] ${
                        errors.message
                          ? 'border-red-400/80'
                          : 'border-white/15 hover:border-[#C8A96E]/45'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 gold-gradient-btn px-8 py-3.5 rounded-sm text-sm font-medium tracking-wide whitespace-nowrap cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                    <p className="text-sm text-[#E8D2A2]">
                      Or get FREE consultation
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5">
            <div className="h-full bg-[#1A1A1A] border border-[#C8A96E]/30 rounded-sm p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-2">
                  Speak With Our Studio
                </h3>
                <p className="text-sm text-[#B0B0B0] leading-relaxed mb-8">
                  Direct access to our interior designers for site visits,
                  material samples, and complimentary estimates.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 pb-5 border-b border-white/10">
                    <div className="w-11 h-11 rounded-sm bg-[#C8A96E]/12 border border-[#C8A96E]/35 flex items-center justify-center text-[#C8A96E] shrink-0">
                      <Phone className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <div>
                      <p className="text-xs text-[#9E9E9E] mb-1">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="text-base font-medium text-white hover:text-[#C8A96E] transition-colors tabular-nums"
                      >
                        {CONTACT_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pb-5 border-b border-white/10">
                    <div className="w-11 h-11 rounded-sm bg-[#C8A96E]/12 border border-[#C8A96E]/35 flex items-center justify-center text-[#C8A96E] shrink-0">
                      <Mail className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#9E9E9E] mb-1">Email</p>
                      <a
                        href={CONTACT_INFO.emailHref}
                        className="text-base font-medium text-white hover:text-[#C8A96E] transition-colors break-all"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pb-5 border-b border-white/10">
                    <div className="w-11 h-11 rounded-sm bg-[#C8A96E]/12 border border-[#C8A96E]/35 flex items-center justify-center text-[#C8A96E] shrink-0">
                      <Clock className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <div>
                      <p className="text-xs text-[#9E9E9E] mb-1">Available</p>
                      <p className="text-base font-medium text-white">
                        {CONTACT_INFO.hours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pb-5 border-b border-white/10">
                    <div className="w-11 h-11 rounded-sm bg-[#C8A96E]/12 border border-[#C8A96E]/35 flex items-center justify-center text-[#C8A96E] shrink-0">
                      <MapPin className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <div>
                      <p className="text-xs text-[#9E9E9E] mb-1">
                        Service Locations
                      </p>
                      <p className="text-base font-medium text-white">
                        {CONTACT_INFO.serviceAreas}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-sm bg-[#C8A96E]/12 border border-[#C8A96E]/35 flex items-center justify-center text-[#C8A96E] shrink-0">
                      <Instagram className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#9E9E9E] mb-1">Instagram</p>
                      <a
                        href={CONTACT_INFO.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-medium text-white hover:text-[#C8A96E] transition-colors break-all"
                      >
                        {CONTACT_INFO.instagramHandle}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-9 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-sm bg-[#25D366] text-[#0A1F12] font-semibold text-sm hover:brightness-95 transition whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={2.2} />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-sm gold-gradient-btn font-medium text-sm whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" strokeWidth={2.2} />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
