import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/media';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export const TestimonialsSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);

  const handleNext = () => {
    setPaused(true);
    setDirection(1);
    setIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setPaused(true);
    setDirection(-1);
    setIndex((prev) => (prev - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length);
  };

  const current = SAMPLE_TESTIMONIALS[index];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#F3E8D9] via-[#F3E8D9]/30 to-[#F3E8D9] border-t border-[#C99B42]/10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10 text-center">
        <div className="inline-flex items-center gap-3 mb-3">
          <span className="h-[1px] w-8 bg-[#68182B]" />
          <span className="text-[11px] tracking-[0.35em] uppercase text-[#C99B42] font-semibold">
            Client Words (Sample Preview)
          </span>
          <span className="h-[1px] w-8 bg-[#68182B]" />
        </div>

        <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl tracking-[0.03em] text-[#171310] mb-10">
          KIND WORDS &amp; <span className="italic text-[#C99B42]">REFLECTIONS</span>
        </h2>

        {/* Editorial Carousel Box */}
        <div className="relative px-6 sm:px-14 py-12 sm:py-16 rounded-sm bg-[#F3E8D9]/90 border border-[#C99B42]/25 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
          {/* Animated Quotation Mark */}
          <motion.div
            key={`quote-${current.id}`}
            initial={reducedMotion ? false : { scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="mx-auto mb-6 w-12 h-12 rounded-full border border-[#C99B42]/30 flex items-center justify-center text-[#C99B42]"
            aria-hidden="true"
          >
            <Quote className="w-5 h-5" />
          </motion.div>

          {/* Transparent Placeholder Notice */}
          <div className="inline-block px-3 py-1 mb-6 rounded-sm bg-[#F3E8D9]/55 border border-[#C99B42]/25">
            <span className="text-[10px] tracking-[0.26em] uppercase text-[#C99B42]">
              {current.label}
            </span>
          </div>

          <div className="min-h-[150px] sm:min-h-[130px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={current.id}
                custom={direction}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, x: direction > 0 ? 40 : -40 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? -40 : 40 }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-3xl mx-auto"
              >
                <p className="font-[var(--font-display)] italic text-xl sm:text-3xl text-[#171310] leading-relaxed mb-7">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <footer className="flex flex-col items-center">
                  <cite className="not-italic text-xs sm:text-sm tracking-[0.26em] uppercase text-[#C99B42] font-semibold">
                    {current.author}
                  </cite>
                  <span className="text-xs text-[#171310]/80 mt-1">{current.occasion}</span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center gap-6 mt-9 pt-6 border-t border-[#C99B42]/15">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-[#C99B42]/30 text-[#C99B42] hover:bg-[#68182B] hover:border-[#68182B] hover:text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Testimonial slides">
              {SAMPLE_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`Show sample testimonial ${idx + 1}`}
                  onClick={() => {
                    setPaused(true);
                    setDirection(idx > index ? 1 : -1);
                    setIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === index ? 'w-8 bg-[#C99B42]' : 'w-2 bg-[#C99B42]/30 hover:bg-[#C99B42]/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-[#C99B42]/30 text-[#C99B42] hover:bg-[#68182B] hover:border-[#68182B] hover:text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
