import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Calendar, ChevronDown } from 'lucide-react';
import { BUSINESS_INFO, HERO_MEDIA } from '../data/media';
import { LuxuryImage } from './LuxuryImage';
import { MagneticButton } from './MagneticButton';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
  onExplore: () => void;
  onBook: () => void;
}

const HEADLINE_LINES = [
  ['EVERY', 'FRAME'],
  ['TELLS', 'A', 'LOVE'],
  ['STORY.'],
];

const GOLD_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 94}%`,
  top: `${(i * 23 + 11) % 86}%`,
  size: 2 + (i % 3) * 1.5,
  delay: (i % 6) * 0.7,
  duration: 6 + (i % 5) * 1.6,
}));

export const Hero: React.FC<HeroProps> = ({ ready, onExplore, onBook }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (!ready || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Initial cinematic mask reveal & slow zoom
      if (maskRef.current) {
        gsap.fromTo(
          maskRef.current,
          { clipPath: 'inset(6% 4% 6% 4%)', scale: 1.1 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1.02,
            duration: 1.6,
            ease: 'power3.out',
          }
        );
      }

      // Word-by-word heading entrance
      gsap.fromTo(
        '.hero-word',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.11,
          ease: 'power3.out',
          delay: 0.18,
        }
      );

      gsap.fromTo(
        '.hero-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.35,
        }
      );

      // Multi-layer scroll parallax
      if (bgLayerRef.current && sectionRef.current) {
        gsap.to(bgLayerRef.current, {
          yPercent: 18,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (contentLayerRef.current && sectionRef.current) {
        gsap.to(contentLayerRef.current, {
          yPercent: -12,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#F3E8D9]"
    >
      {/* Background Parallax & Slow Cinematic Zoom */}
      <div ref={bgLayerRef} className="absolute inset-0 will-change-transform">
        <div ref={maskRef} className="w-full h-full will-change-transform">
          {reducedMotion ? (
            <LuxuryImage
              src={HERO_MEDIA.srcLarge}
              alt={HERO_MEDIA.alt}
              eager
              wrapperClassName="w-full h-full"
              className="object-cover object-center"
            />
          ) : (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster={HERO_MEDIA.srcLarge}
              className="w-full h-full object-cover object-center"
              aria-label={HERO_MEDIA.alt}
            >
              <source src="/videos/hero-background.mp4" type="video/mp4" />
            </video>
          )}
        </div>
      </div>

      {/* Editorial Warm Vignette & Mocha Gradient Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#171310]/75 via-[#171310]/45 to-[#171310]/95"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171310]/80 via-transparent to-[#171310]/65"
      />
      <div aria-hidden="true" className="absolute inset-0 warm-vignette" />

      {/* Subtle Floating Champagne Gold Particles */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {GOLD_PARTICLES.map((p) => (
            <span
              key={p.id}
              className="absolute rounded-full bg-[#C99B42]/45 shadow-[0_0_8px_rgba(201,155,66,0.45)]"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animation: `floatGold ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
              }}
            />
          ))}
        </div>
      )}

      {/* Decorative Editorial Frame Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-8 border border-[#C99B42]/18 rounded-sm"
      />

      {/* Foreground Content Layer */}
      <div
        ref={contentLayerRef}
        className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 pt-24 pb-20 text-center flex flex-col items-center will-change-transform"
      >
        <div className="hero-stagger inline-flex items-center gap-3 mb-5">
          <span className="h-[1px] w-8 sm:w-12 bg-[#C99B42]/70" />
          <span className="text-[11px] sm:text-xs tracking-[0.38em] uppercase text-[#C99B42] font-medium">
            {BUSINESS_INFO.name} &bull; {BUSINESS_INFO.city}
          </span>
          <span className="h-[1px] w-8 sm:w-12 bg-[#C99B42]/70" />
        </div>

        {/* Word-by-word Main Heading */}
        <h1 className="font-[var(--font-playfair)] text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-medium tracking-[0.04em] leading-[1.06] text-[#FFFFFF] mb-6 drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
          {HEADLINE_LINES.map((line) => (
            <span key={line.join('-')} className="block sm:inline">
              {line.map((word) => (
                  <span key={word} className="inline-block overflow-hidden mr-[0.22em] last:mr-0 align-bottom">
                    <span className="hero-word inline-block">
                      {word}
                    </span>
                  </span>
              ))}
            </span>
          ))}
        </h1>

        <p className="hero-stagger max-w-2xl text-base sm:text-lg md:text-xl text-[#F3E8D9] font-light leading-relaxed mb-10">
          Every wedding has a story. We capture the moments that make yours unforgettable.
        </p>

        {/* Action Buttons */}
        <div className="hero-stagger flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto">
          <MagneticButton
            onClick={onExplore}
            className="w-full sm:w-auto px-8 py-4 bg-[#68182B] hover:bg-[#7D2037] text-[#FFFFFF] text-xs tracking-[0.28em] uppercase font-semibold rounded-sm border border-[#C99B42]/40 shadow-[0_12px_30px_rgba(104,24,43,0.35)] transition-colors duration-300 gap-2.5"
          >
            <span>Explore Our Work</span>
            <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </MagneticButton>

          <MagneticButton
            onClick={onBook}
            className="w-full sm:w-auto px-8 py-4 bg-[#F3E8D9]/90 hover:bg-[#FFFFFF] text-[#171310] text-xs tracking-[0.28em] uppercase font-semibold rounded-sm border border-[#C99B42]/50 backdrop-blur-sm transition-colors duration-300 gap-2.5"
          >
            <Calendar className="w-4 h-4 text-[#68182B]" />
            <span>Book Your Session</span>
          </MagneticButton>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#services"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById('services');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#C99B42]/80 hover:text-[#C99B42] transition-colors group"
        aria-label="Scroll to Services section"
      >
        <span className="text-[9px] tracking-[0.38em] uppercase">Scroll</span>
        <span className="w-6 h-9 rounded-full border border-[#C99B42]/45 flex items-start justify-center p-1.5">
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#C99B42] ${
              reducedMotion ? '' : 'animate-bounce'
            }`}
          />
        </span>
      </a>

      <style>{`
        @keyframes heroKenBurns {
          0% { transform: scale(1) translate3d(0, 0, 0); }
          100% { transform: scale(1.09) translate3d(-1%, -1%, 0); }
        }
        @keyframes floatGold {
          0% { transform: translate3d(0, 0, 0); opacity: 0.25; }
          50% { opacity: 0.7; }
          100% { transform: translate3d(12px, -28px, 0); opacity: 0.2; }
        }
      `}</style>
    </section>
  );
};
