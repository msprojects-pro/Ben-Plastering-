import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/plasteringData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="scroll-mt-16 bg-[#202124] text-[#F7F7F5] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-18 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C5C6C8] mb-4">
              02. Specialist Services
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.015em] text-[#F7F7F5]">
              Bespoke Surface Disciplines.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#C5C6C8] max-w-md leading-relaxed">
            Every surface is specified and hand-applied to suit the architecture, lighting, and
            daily demands of your space.
          </p>
        </div>

        {/* 6 Specialist Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.55,
                delay: shouldReduceMotion ? 0 : Math.min(index * 0.06, 0.3),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#27292D] border border-white/10 hover:border-[#C5C6C8]/45 transition-colors duration-200 flex flex-col"
            >
              {/* 4:3 Architectural Image Frame */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#191919]">
                <ArchitecturalImage
                  src={service.image}
                  alt={service.alt}
                  className={`w-full h-full object-cover ${service.imagePosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  fallbackTitle={service.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#202124]/60 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-300"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#C5C6C8] tracking-wide mb-3">
                    <span className="tabular-nums font-medium">{service.number}</span>
                    <span aria-hidden="true" className="text-[#77787D]">·</span>
                    <span className="text-[#C5C6C8]/85">{service.category}</span>
                  </div>

                  <h3 className="font-serif text-2xl text-[#F7F7F5] mb-3 tracking-tight">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-[1.7] text-[#C5C6C8]/90 mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#F7F7F5] hover:text-[#C5C6C8] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5C6C8]"
                  >
                    <span>Request Quote</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
