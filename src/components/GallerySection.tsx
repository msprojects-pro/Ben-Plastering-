import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryFilter, GalleryItem } from '../data/plasteringData';
import { ArchitecturalImage } from './ArchitecturalImage';

const FILTER_TABS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'venetian-decorative', label: 'Venetian & Decorative' },
  { id: 'liquid-seamless', label: 'Liquid Metal & Seamless' },
  { id: 'plastering-tiling', label: 'Plastering & Tiling' },
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.filterGroup === activeFilter);
  }, [activeFilter]);

  const activeItem: GalleryItem | null =
    selectedIndex !== null && filteredItems[selectedIndex] ? filteredItems[selectedIndex] : null;

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrevious();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrevious, showNext]);

  return (
    <section
      id="gallery"
      className="scroll-mt-16 bg-[#F7F7F5] text-[#191919] py-20 sm:py-28 lg:py-32 border-b border-[#C5C6C8]/40"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#77787D] mb-4">
              03. Selected Works
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.015em] text-[#191919]">
              Craftsmanship That Speaks for Itself.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter project gallery"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAEAE6] border border-[#C5C6C8]/50 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#202124] text-[#F7F7F5]'
                      : 'text-[#45464A] hover:text-[#191919]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Image-Focused Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="break-inside-avoid group relative overflow-hidden bg-[#202124]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Inspect ${item.title} — ${item.discipline}`}
                className="block w-full text-left relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#191919]"
              >
                <div className={`w-full overflow-hidden ${item.aspectClass}`}>
                  <ArchitecturalImage
                    src={item.image}
                    alt={item.alt}
                    className={`w-full h-full object-cover ${item.objectPosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                    fallbackTitle={item.title}
                  />
                </div>

                {/* Subtle Gradient Scrim & Hover Reveal */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#202124]/85 via-[#202124]/20 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300">
                  <div>
                    <p className="text-xs text-[#C5C6C8] tracking-wide">
                      {item.discipline} · {item.location}
                    </p>
                    <p className="font-serif text-xl text-[#F7F7F5] mt-1">{item.title}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 border border-[#C5C6C8]/40 bg-[#202124]/60 text-[#F7F7F5] flex items-center justify-center shrink-0"
                  >
                    <Expand className="w-4 h-4 stroke-[1.5]" />
                  </span>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Fullscreen Architectural Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#202124]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-4 pb-4 text-[#F7F7F5]">
                <div>
                  <p className="text-xs text-[#C5C6C8] tracking-wide">
                    {activeItem.discipline} · {activeItem.location}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl mt-0.5">{activeItem.title}</h3>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery preview"
                  className="w-11 h-11 border border-white/20 text-[#F7F7F5] hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Image Viewport */}
              <div className="relative bg-[#191919] border border-white/10 overflow-hidden max-h-[72vh] flex items-center justify-center">
                <ArchitecturalImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  loading="eager"
                  className="w-full max-h-[72vh] object-contain"
                  fallbackTitle={activeItem.title}
                />
              </div>

              {/* Navigation Controls */}
              {filteredItems.length > 1 && (
                <div className="flex items-center justify-between pt-4 text-[#C5C6C8]">
                  <span className="text-xs tabular-nums">
                    {(selectedIndex ?? 0) + 1} / {filteredItems.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous project image"
                      className="inline-flex items-center gap-1.5 px-4 py-2 border border-white/20 text-xs font-medium text-[#F7F7F5] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next project image"
                      className="inline-flex items-center gap-1.5 px-4 py-2 border border-white/20 text-xs font-medium text-[#F7F7F5] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
