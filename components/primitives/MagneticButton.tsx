'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from '@/lib/gsap';
import { cn } from '@/lib/cn';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({ children, className, strength = 22 }: MagneticButtonProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(min-width: 1024px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const wrap = wrapRef.current;
    if (!wrap) return;
    const child = wrap.firstElementChild as HTMLElement | null;
    if (!child) return;

    const xTo = gsap.quickTo(child, 'x', { duration: 0.5, ease: 'expo.out' });
    const yTo = gsap.quickTo(child, 'y', { duration: 0.5, ease: 'expo.out' });

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      xTo(x * strength);
      yTo(y * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    return () => {
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [strength]);

  return (
    <span ref={wrapRef} className={cn('inline-block relative', className)}>
      {children}
    </span>
  );
}
