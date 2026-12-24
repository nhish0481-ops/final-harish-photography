import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Aperture, Eye, HeartHandshake, Sparkles } from 'lucide-react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: HeartHandshake,
    number: '01',
    title: 'Emotion-Focused Storytelling',
    description:
      'Every frame centers on genuine human connection—the quiet anticipation, shared tears of joy, and warm family blessings.',
  },
  {
    icon: Eye,
    number: '02',
    title: 'Attention to Every Detail',
    description:
      'From woven Kanjeevaram borders and temple garlands to sacred rituals, we honor the artistry woven into your celebration.',
  },
  {
    icon: Aperture,
    number: '03',
    title: 'Beautiful Visual Memories',
    description:
      'Warm cinematic tones, thoughtful lighting, and timeless compositions designed to feel treasured for generations.',
  },
  {
    icon: Sparkles,
    number: '04',
    title: 'Personalized Photography Experience',
    description:
      'Every celebration is planned thoughtfully around your schedule, traditions, and comfort so you feel effortlessly present.',
  },
];

export const WhyChooseUsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.why-heading',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.why-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 80%',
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
      className="relative py-24 sm:py-32 bg-[#F3E8D9] border-t border-[#C99B42]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="why-heading inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#68182B]" />
            <span className="text-[11px] tracking-[0.35em] uppercase text-[#C99B42] font-semibold">
              Our Philosophy
            </span>
            <span className="h-[1px] w-8 bg-[#68182B]" />
          </div>

          <h2 className="why-heading font-[var(--font-display)] text-4xl sm:text-5xl md:text-6xl tracking-[0.03em] text-[#171310]">
            EVERY DETAIL <span className="italic text-[#C99B42]">MATTERS.</span>
          </h2>
        </div>

        <div className="why-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="why-card group relative p-7 sm:p-8 rounded-sm bg-gradient-to-b from-[#F3E8D9]/25 to-[#F3E8D9] border border-[#C99B42]/20 hover:border-[#C99B42]/60 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-full border border-[#C99B42]/35 bg-[#F3E8D9] flex items-center justify-center text-[#C99B42] group-hover:bg-[#68182B] group-hover:border-[#68182B] group-hover:text-[#FFFFFF] group-hover:scale-105 transition-all duration-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-[var(--font-display)] text-2xl text-[#C99B42]/40 group-hover:text-[#C99B42] transition-colors">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="font-[var(--font-display)] text-2xl text-[#171310] group-hover:text-[#C99B42] transition-colors mb-3 leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-[#171310]/90 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-8 h-[1px] w-10 group-hover:w-full bg-gradient-to-r from-[#68182B] to-[#C99B42] transition-all duration-500"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
