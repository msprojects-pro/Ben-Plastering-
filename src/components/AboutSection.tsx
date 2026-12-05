import { motion, useReducedMotion } from 'motion/react';
import { BUSINESS_INFO, IMAGES } from '../data/plasteringData';
import { ArchitecturalImage } from './ArchitecturalImage';

const CREDENTIALS = [
  {
    value: '26+ Years',
    label: 'Continuous Trade Mastery',
  },
  {
    value: 'North Yorkshire',
    label: 'Residential & Architectural Projects',
  },
  {
    value: 'Bespoke Surfaces',
    label: 'Venetian, Liquid Metal & Seamless',
  },
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-16 bg-[#F7F7F5] text-[#191919] py-20 sm:py-28 lg:py-32 border-b border-[#C5C6C8]/40"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Craftsmanship Portrait */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] bg-[#45464A]/10 overflow-hidden">
              <ArchitecturalImage
                src={IMAGES.aboutCraftsman}
                alt="Ben Platt Plastering specialist craftsmanship — hand-burnishing Venetian lime plaster with a stainless steel trowel"
                className="w-full h-full object-cover object-top"
                fallbackTitle="Master Craftsmanship"
              />
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#77787D] mb-4">
                01. About Ben Platt
              </p>

              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.015em] text-[#191919] mb-8">
                Experience You Can See. Quality You Can Feel.
              </h2>

              <div className="space-y-6 text-base sm:text-[17px] leading-[1.75] text-[#45464A] max-w-2xl">
                <p>
                  Ben has gained vast experience in all things plaster related over the past 26
                  years. In more recent times, specialising in decorative finishes, Venetian plaster,
                  liquid metal infused finishes and seamless surface designs.
                </p>
                <p>
                  Operating across North Yorkshire, every commission is approached with quiet
                  precision—from meticulous substrate preparation and razor-sharp shadow gaps to
                  hand-burnished mineral surfaces that catch natural light throughout the day.
                </p>
                <p>
                  Whether restoring period architecture with traditional lime plasterwork or
                  sculpting a contemporary wetroom or feature wall, Ben delivers lasting
                  workmanship tailored to discerning homeowners, interior designers, and architects.
                </p>
              </div>
            </div>

            {/* Unboxed Architectural Ledger (Zero Pill Badges, Hairline Dividers) */}
            <div className="mt-12 pt-8 border-t border-[#C5C6C8]/70 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {CREDENTIALS.map((item) => (
                <div key={item.value}>
                  <p className="font-serif text-2xl sm:text-3xl text-[#191919] tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-xs sm:text-sm text-[#77787D] mt-1">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#C5C6C8]/40 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm text-[#77787D]">
                Serving {BUSINESS_INFO.location} &amp; surrounding estates
              </span>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#services')
                    ?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
                }}
                className="text-sm font-semibold text-[#191919] border-b border-[#191919] pb-0.5 hover:text-[#45464A] hover:border-[#45464A] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Specialist Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
