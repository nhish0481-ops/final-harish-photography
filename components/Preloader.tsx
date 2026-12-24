import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

interface PreloaderProps {
  onComplete: () => void;
}

const BRAND_LETTERS = 'HARISH PHOTO STUDIOS'.split('');

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotionPref();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      const timer = setTimeout(() => {
        setExiting(true);
        setTimeout(onComplete, 200);
      }, 150);
      return () => clearTimeout(timer);
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 550);
        }, 120);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#68182B] text-[#FFFFFF] overflow-hidden select-none"
          aria-label="Loading Harish Photo Studios"
          role="status"
        >
          {/* Ambient wine-red radial glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(125,32,55,0.92)_0%,rgba(104,24,43,1)_48%,rgba(74,10,28,1)_100%)]"
          />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Animated Harish Photography Logo */}
            <motion.div
              initial={reducedMotion ? false : { scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7"
            >
              <motion.img
                src="/harish-photography-logo.png"
                alt="Harish Photography"
                animate={reducedMotion ? {} : { scale: [0.96, 1.03, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[280px] max-w-[78vw] sm:w-[390px] md:w-[460px] h-auto object-contain drop-shadow-[0_12px_35px_rgba(201,155,66,0.28)]"
                draggable={false}
              />
            </motion.div>

            {/* Letter-by-letter Brand Reveal */}
            <div className="flex flex-wrap justify-center gap-x-[0.06em] mb-3 max-w-xl">
              {BRAND_LETTERS.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: reducedMotion ? 0 : 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`font-[var(--font-engraved)] text-lg sm:text-2xl md:text-3xl tracking-[0.22em] text-[#C99B42] font-semibold ${
                    char === ' ' ? 'w-3 sm:w-4' : ''
                  }`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-[10px] sm:text-xs tracking-[0.42em] uppercase text-[#F3E8D9] mb-8"
            >
              THIRUKKADAIYUR
            </motion.p>

            {/* Golden Progress Bar */}
            <div className="w-56 sm:w-64 flex flex-col items-center gap-2.5">
              <div className="w-full h-[1.5px] bg-[#F3E8D9]/60 overflow-hidden rounded-full">
                <div
                  className="h-full bg-gradient-to-r from-[#68182B] via-[#C99B42] to-[#C99B42] transition-[width] duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-[10px] tracking-[0.35em] text-[#C99B42]/80 tabular-nums">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
