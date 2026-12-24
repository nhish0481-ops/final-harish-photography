import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INTERLUDE_MEDIA } from '../data/media';
import { LuxuryImage } from './LuxuryImage';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

export const CinematicInterlude: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (bgRef.current && sectionRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -10, scale: 1.15 },
          {
            yPercent: 10,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.interlude-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.interlude-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[78vh] sm:min-h-[86vh] w-full flex items-center justify-center overflow-hidden bg-[#F3E8D9]"
    >
      {/* Full-Screen Parallax Wedding Photography */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <LuxuryImage
          src={INTERLUDE_MEDIA.srcLarge}
          alt={INTERLUDE_MEDIA.alt}
          wrapperClassName="w-full h-full"
          className="object-cover object-center"
        />
      </div>

      {/* Atmospheric Mocha / Espresso Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#F3E8D9] via-[#F3E8D9]/55 to-[#F3E8D9]"
      />
      <div aria-hidden="true" className="absolute inset-0 warm-vignette" />

      {/* Decorative Gold Framing Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 sm:inset-12 border border-[#C99B42]/20 rounded-sm"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 text-center flex flex-col items-center">
        <div className="interlude-reveal flex items-center gap-4 mb-6">
          <div className="interlude-line h-[1px] w-12 sm:w-20 bg-[#C99B42]/70 origin-right" />
          <span className="text-[11px] tracking-[0.38em] uppercase text-[#C99B42] font-medium">
            Cinematic Storytelling
          </span>
          <div className="interlude-line h-[1px] w-12 sm:w-20 bg-[#C99B42]/70 origin-left" />
        </div>

        <h2 className="interlude-reveal font-[var(--font-display)] text-4xl sm:text-6xl md:text-7xl leading-[1.08] tracking-[0.03em] text-[#171310] mb-6 drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
          YOUR MOMENTS. YOUR STORY.{' '}
          <span className="italic text-[#C99B42]">OUR FRAME.</span>
        </h2>

        <p className="interlude-reveal max-w-2xl text-base sm:text-xl text-[#171310] font-light leading-relaxed">
          From the first glance to the final celebration, every moment deserves to be remembered.
        </p>
      </div>
    </section>
  );
};
