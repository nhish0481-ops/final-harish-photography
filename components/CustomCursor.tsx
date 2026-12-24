import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export const CustomCursor: React.FC = () => {
  const reducedMotion = useReducedMotionPref();
  const outerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState<'default' | 'pointer' | 'media'>('default');
  const [label, setLabel] = useState<string>('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!isFinePointer) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const tick = () => {
      currentX += (mouseX - currentX) * 0.18;
      currentY += (mouseY - currentY) * 0.18;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const mediaEl = target?.closest('[data-cursor-media]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, input, select, textarea, [role="button"]');

      if (mediaEl) {
        setCursorMode('media');
        setLabel(mediaEl.getAttribute('data-cursor-media') || 'VIEW');
      } else if (interactiveEl) {
        setCursorMode('pointer');
        setLabel('');
      } else {
        setCursorMode('default');
        setLabel('');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  const sizeClass =
    cursorMode === 'media'
      ? 'w-20 h-20 border-[#C99B42] bg-[#F3E8D9]/75 backdrop-blur-xs'
      : cursorMode === 'pointer'
      ? 'w-11 h-11 border-[#68182B] bg-[#C99B42]/10'
      : 'w-8 h-8 border-[#C99B42]/70 bg-transparent';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={outerRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color] duration-300 ease-out flex items-center justify-center ${sizeClass}`}
      >
        {cursorMode === 'media' && label && (
          <span className="text-[9px] tracking-[0.26em] uppercase text-[#C99B42] font-semibold">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#C99B42] transition-opacity duration-200 ${
          cursorMode === 'media' ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
};
