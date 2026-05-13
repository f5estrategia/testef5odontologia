'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { cn } from '@/lib/cn';

interface MarqueeProps {
  items: { label: string; outline?: boolean }[];
  speed?: number;
  className?: string;
}

export function Marquee({ items, speed = 28, className }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const track = trackRef.current;
    if (!track) return;
    const width = track.scrollWidth / 2;
    const tween = gsap.to(track, { x: -width, duration: speed, ease: 'none', repeat: -1 });
    return () => {
      tween.kill();
    };
  }, [speed]);

  const doubled = [...items, ...items];

  return (
    <div
      className={cn(
        'relative overflow-hidden py-5 border-y border-line',
        '[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]',
        '[-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]',
        className
      )}
    >
      <div ref={trackRef} className="flex gap-12 w-max will-change-transform">
        {doubled.map((it, i) => (
          <span
            key={i}
            className={cn(
              'inline-flex items-center gap-3.5 font-display whitespace-nowrap text-[clamp(28px,4vw,52px)]',
              it.outline ? 'text-transparent [-webkit-text-stroke:1px_#fb923c]' : 'text-ink-2'
            )}
          >
            {it.label}
            <span
              className="w-3.5 h-3.5 rounded-full shrink-0"
              style={{
                background: 'radial-gradient(circle, #fb923c 0%, transparent 70%)',
                filter: 'drop-shadow(0 0 8px #fb923c)',
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
