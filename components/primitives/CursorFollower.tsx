'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

export function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(max-width: 900px)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });

    const onMove = (e: PointerEvent) => {
      dx(e.clientX - 3);
      dy(e.clientY - 3);
      rx(e.clientX - 18);
      ry(e.clientY - 18);
    };
    window.addEventListener('pointermove', onMove);

    const interactiveSelectors = 'a, button, [data-cursor="hover"]';
    const handleEnter = () => {
      ring.classList.add('is-hover');
      dot.classList.add('is-hover');
    };
    const handleLeave = () => {
      ring.classList.remove('is-hover');
      dot.classList.remove('is-hover');
    };
    const attach = () => {
      document.querySelectorAll(interactiveSelectors).forEach((el) => {
        el.addEventListener('pointerenter', handleEnter);
        el.addEventListener('pointerleave', handleLeave);
      });
    };
    // Pequeno delay pra DOM montar
    const t = window.setTimeout(attach, 300);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener('pointermove', onMove);
      document.querySelectorAll(interactiveSelectors).forEach((el) => {
        el.removeEventListener('pointerenter', handleEnter);
        el.removeEventListener('pointerleave', handleLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden />
    </>
  );
}
