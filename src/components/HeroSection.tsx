import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/plasteringData';
import { ArchitecturalImage } from './ArchitecturalImage';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToQuote = () => {
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] lg:min-h-[94vh] flex items-end bg-[#202124] text-[#F7F7F5] overflow-hidden pt-24 pb-16 sm:pb-24"
    >
      {/* Background Architectural Media */}
      <div className="absolute inset-0">
        <ArchitecturalImage
          src={IMAGES.heroVenetian}
          alt="Luxurious contemporary residence featuring a grand floor-to-ceiling charcoal Venetian plaster feature wall"
          loading="eager"
          className="w-full h-full object-cover object-center"
          fallbackTitle="Ben Platt Plastering"
        />
        {/* Measured Contrast Scrim for WCAG AA Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#202124]/95 via-[#202124]/55 to-[#202124]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#202124]/80 via-[#202124]/30 to-transparent"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Unboxed Experience Indicator (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#C5C6C8] mb-6">
            <span className="inline-block w-8 h-px bg-[#C5C6C8]/70" aria-hidden="true" />
            <span>26+ Years of Experience</span>
            <span aria-hidden="true" className="text-[#77787D]">·</span>
            <span>{BUSINESS_INFO.location}</span>
          </div>

          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.015em] font-normal text-[#F7F7F5] mb-6">
            Transforming Surfaces Into Something Extraordinary.
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#C5C6C8] max-w-2xl mb-10 font-normal">
            Expert plastering and bespoke decorative finishes, backed by over 26 years of
            experience.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToQuote}
              className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#F7F7F5] text-[#191919] text-sm font-semibold tracking-wide hover:bg-[#C5C6C8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F7F5]"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </button>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 border border-[#C5C6C8]/50 bg-[#202124]/45 backdrop-blur-sm text-[#F7F7F5] text-sm font-semibold tracking-wide hover:bg-[#F7F7F5]/10 hover:border-[#F7F7F5] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5C6C8]"
            >
              <Phone className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>Call Ben</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
