import { FormEvent, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AlertCircle, CheckCircle2, Instagram, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/plasteringData';

interface ContactSectionProps {
  selectedService: string | null;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  details: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  details?: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!selectedService) return;
    setSubmitted(false);
    setFormData((prev) => {
      const prefix = `Service of interest: ${selectedService}. `;
      if (prev.details.includes(selectedService)) return prev;
      return {
        ...prev,
        details: prev.details ? `${prefix}\n${prev.details}` : prefix,
      };
    });
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = formData.phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || !/^\+?\d{7,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid contact telephone number.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.details.trim() || formData.details.trim().length < 10) {
      nextErrors.details = 'Please briefly describe your room, finish, or project requirements.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', phone: '', email: '', details: '' });
    setErrors({});
    setSubmitted(false);
  };

  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#202124] text-[#F7F7F5] pt-20 sm:pt-28 lg:pt-32 pb-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 sm:pb-24 border-b border-white/10">
          {/* Left Column: Direct Contact & Editorial Lead */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C5C6C8] mb-4">
                04. Contact &amp; Quote
              </p>

              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.015em] text-[#F7F7F5] mb-6">
                Let&apos;s Bring Your Vision to Life.
              </h2>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#C5C6C8] max-w-md mb-12">
                Have a project in mind? Get in touch with Ben to discuss your requirements.
              </p>
            </div>

            {/* Direct Architectural Contact Channels */}
            <div className="space-y-0 border-t border-white/10">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="group flex items-center justify-between py-5 border-b border-white/10 hover:border-[#C5C6C8]/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Phone className="w-4 h-4 text-[#C5C6C8] stroke-[1.5]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#C5C6C8]/75 uppercase tracking-wider">Telephone</p>
                    <p className="text-lg font-medium text-[#F7F7F5] tabular-nums mt-0.5 group-hover:text-[#C5C6C8] transition-colors">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C5C6C8] border-b border-[#C5C6C8]/40 pb-0.5">
                  Call Now
                </span>
              </a>

              <a
                href={BUSINESS_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 border-b border-white/10 hover:border-[#C5C6C8]/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Instagram className="w-4 h-4 text-[#C5C6C8] stroke-[1.5]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#C5C6C8]/75 uppercase tracking-wider">Instagram</p>
                    <p className="text-lg font-medium text-[#F7F7F5] mt-0.5 group-hover:text-[#C5C6C8] transition-colors">
                      {BUSINESS_INFO.instagramHandle}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C5C6C8] border-b border-[#C5C6C8]/40 pb-0.5">
                  View Portfolio
                </span>
              </a>

              <div className="flex items-center gap-4 py-5 border-b border-white/10">
                <MapPin className="w-4 h-4 text-[#C5C6C8] stroke-[1.5]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#C5C6C8]/75 uppercase tracking-wider">Location</p>
                  <p className="text-base text-[#F7F7F5] mt-0.5">{BUSINESS_INFO.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Enquiry Form */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-[#27292D] border border-white/10 p-6 sm:p-10">
              {submitted ? (
                <div className="py-10 text-left space-y-6">
                  <div className="inline-flex items-center gap-2.5 text-[#F7F7F5]">
                    <CheckCircle2 className="w-6 h-6 text-[#C5C6C8] stroke-[1.5]" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-wider uppercase text-[#C5C6C8]">
                      Enquiry Prepared
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl text-[#F7F7F5]">
                    Thank you, {formData.name}.
                  </h3>

                  <p className="text-sm sm:text-base text-[#C5C6C8] leading-relaxed max-w-lg">
                    Your project details have been noted. For an immediate discussion or to arrange
                    a site visit in North Yorkshire, please call Ben directly on{' '}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-[#F7F7F5] underline underline-offset-4 font-medium"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    .
                  </p>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F7F7F5] text-[#191919] text-xs font-semibold tracking-wider uppercase hover:bg-[#C5C6C8] transition-colors"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3.5 border border-white/20 text-xs font-semibold tracking-wider uppercase text-[#F7F7F5] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#C5C6C8] mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full bg-[#202124] border border-white/15 px-4 py-3.5 text-sm text-[#F7F7F5] placeholder:text-[#77787D] focus:outline-none focus:border-[#C5C6C8] transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-2 flex items-center gap-1.5 text-xs text-[#E5A9A9]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#C5C6C8] mb-2"
                      >
                        Phone
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="e.g. 07956 639677"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full bg-[#202124] border border-white/15 px-4 py-3.5 text-sm text-[#F7F7F5] placeholder:text-[#77787D] focus:outline-none focus:border-[#C5C6C8] transition-colors"
                      />
                      {errors.phone && (
                        <p className="mt-2 flex items-center gap-1.5 text-xs text-[#E5A9A9]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#C5C6C8] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.co.uk"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full bg-[#202124] border border-white/15 px-4 py-3.5 text-sm text-[#F7F7F5] placeholder:text-[#77787D] focus:outline-none focus:border-[#C5C6C8] transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-[#E5A9A9]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-details"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#C5C6C8] mb-2"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="enquiry-details"
                      name="details"
                      rows={5}
                      value={formData.details}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, details: e.target.value }));
                        if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                      }}
                      placeholder="Tell Ben about your space, preferred finish (e.g. Venetian plaster, liquid metal, seamless microcement, traditional plastering, tiling), location, and ideal timescale..."
                      aria-invalid={Boolean(errors.details)}
                      className="w-full bg-[#202124] border border-white/15 px-4 py-3.5 text-sm text-[#F7F7F5] placeholder:text-[#77787D] focus:outline-none focus:border-[#C5C6C8] transition-colors resize-y"
                    />
                    {errors.details && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-[#E5A9A9]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.details}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-4 bg-[#F7F7F5] text-[#191919] text-xs font-semibold tracking-wider uppercase hover:bg-[#C5C6C8] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F7F5]"
                    >
                      Request a Free Quote
                    </button>

                    <span className="text-xs text-[#C5C6C8]/75">
                      Or call directly:{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-[#F7F7F5] underline underline-offset-4 tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Clean Architectural Footer */}
        <footer className="pt-10 pb-16 sm:pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#C5C6C8]/80">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-serif text-base text-[#F7F7F5]">{BUSINESS_INFO.name}</span>
            <span aria-hidden="true" className="text-[#77787D]">·</span>
            <span>{BUSINESS_INFO.location}</span>
            <span aria-hidden="true" className="text-[#77787D]">·</span>
            <span>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#about');
              }}
              className="hover:text-[#F7F7F5] transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#services');
              }}
              className="hover:text-[#F7F7F5] transition-colors"
            >
              Services
            </a>
            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#gallery');
              }}
              className="hover:text-[#F7F7F5] transition-colors"
            >
              Gallery
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="hover:text-[#F7F7F5] transition-colors tabular-nums"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </nav>
        </footer>
      </div>
    </section>
  );
}
