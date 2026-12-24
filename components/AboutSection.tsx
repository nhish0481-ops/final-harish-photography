import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_MEDIA, BUSINESS_INFO } from '../data/media';
import { LuxuryImage } from './LuxuryImage';
import { MagneticButton } from './MagneticButton';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onBook: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onBook }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(14% 0% 14% 0%)', opacity: 0.6 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      if (imageInnerRef.current) {
        gsap.fromTo(
          imageInnerRef.current,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1,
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

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1,
            ease: 'power3.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.about-line',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#F3E8D9] overflow-hidden"
    >
      {/* Subtle radial mocha accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-[#F3E8D9]/20 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Portrait Photography with Gold Editorial Framing */}
        <div className="lg:col-span-6 relative">
          {/* Decorative offset champagne border */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-4 -left-4 w-full h-full border border-[#C99B42]/30 rounded-sm pointer-events-none"
          />

          <div
            ref={imageWrapRef}
            data-cursor-media="STORY"
            className="relative aspect-[4/5] w-full rounded-sm overflow-hidden border border-[#C99B42]/25 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          >
            <div ref={imageInnerRef} className="w-full h-full will-change-transform">
              <LuxuryImage
                src={ABOUT_MEDIA.srcLarge}
                alt={ABOUT_MEDIA.alt}
                wrapperClassName="w-full h-full"
                className="object-cover object-top"
              />
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#F3E8D9]/70 via-transparent to-transparent"
            />
            <div className="absolute bottom-16 right-4 sm:right-6 rounded-sm border border-[#C99B42]/55 bg-[#F3E8D9]/85 px-4 py-3 text-center shadow-lg backdrop-blur-sm">
              <p className="font-[var(--font-display)] text-2xl leading-none text-[#C99B42]">
                10
              </p>
              <p className="mt-1 text-[9px] tracking-[0.18em] uppercase text-[#171310]">
                Years Experience
              </p>
              <div aria-hidden="true" className="my-2 h-px bg-[#C99B42]/30" />
              <p className="font-[var(--font-display)] text-xl leading-none text-[#C99B42]">
                1K+
              </p>
              <p className="mt-1 text-[9px] tracking-[0.18em] uppercase text-[#171310]">
                Happy Families
              </p>
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[10px] tracking-[0.3em] uppercase text-[#C99B42]/90">
              <span>{BUSINESS_INFO.city}</span>
              <span>Traditional &amp; Candid Cinema</span>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Story */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <div className="about-line inline-flex items-center gap-3 mb-4">
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#68182B] font-semibold">
              About The Studio
            </span>
            <span className="h-[1px] w-10 bg-[#C99B42]/45" />
          </div>

          <h2 className="about-line font-[var(--font-display)] text-3xl sm:text-5xl md:text-[3.35rem] leading-[1.1] tracking-[0.02em] text-[#171310] mb-6">
            MORE THAN PHOTOGRAPHS,{' '}
            <span className="italic text-[#C99B42]">WE PRESERVE MEMORIES.</span>
          </h2>

          <div
            ref={lineRef}
            aria-hidden="true"
            className="w-24 h-[1.5px] bg-gradient-to-r from-[#C99B42] to-[#68182B] mb-7"
          />

          <p className="about-line text-lg sm:text-xl text-[#171310]/95 font-light leading-relaxed mb-6">
            We believe every photograph holds a story, every emotion deserves to be remembered,
            and every celebration deserves to be captured beautifully.
          </p>

          <p className="about-line text-sm sm:text-base text-[#171310] leading-relaxed mb-8">
            Based in Thirukkadaiyur, Tamil Nadu, Harish Photo Studios brings editorial artistry and
            deep respect for South Indian traditions to every wedding, pre-wedding session, and
            sacred 60th, 70th, and 80th milestone celebration.
          </p>

          {/* Editorial Pillar Badges (factual service scope only) */}
          <div className="about-line grid grid-cols-2 sm:grid-cols-3 gap-4 w-full py-6 border-y border-[#C99B42]/20 mb-8">
            <div>
              <p className="font-[var(--font-display)] text-xl sm:text-2xl text-[#C99B42]">
                Weddings
              </p>
              <p className="text-xs text-[#171310]/85 mt-0.5 tracking-wide">
                Candid &amp; Traditional
              </p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-xl sm:text-2xl text-[#C99B42]">
                Cinema
              </p>
              <p className="text-xs text-[#171310]/85 mt-0.5 tracking-wide">
                Wedding Videography
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-[var(--font-display)] text-xl sm:text-2xl text-[#C99B42]">
                Milestones
              </p>
              <p className="text-xs text-[#171310]/85 mt-0.5 tracking-wide">
                60th, 70th &amp; 80th Celebrations
              </p>
            </div>
          </div>

          <div className="about-line">
            <MagneticButton
              onClick={onBook}
              className="px-8 py-3.5 bg-[#68182B] hover:bg-[#7D2037] text-[#FFFFFF] text-xs tracking-[0.26em] uppercase font-semibold rounded-sm border border-[#C99B42]/35 transition-colors duration-300"
            >
              Plan Your Celebration
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
};
