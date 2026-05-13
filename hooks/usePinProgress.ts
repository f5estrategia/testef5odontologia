'use client';

import { useEffect, type RefObject } from 'react';
import { useMotionValue, type MotionValue } from 'framer-motion';

/**
 * Calcula progresso 0→1 do pin DIRETO via getBoundingClientRect.
 *
 *   progress = 0 → seção.top tocou viewport.top (pin engaja)
 *   progress = 1 → seção.bottom tocou viewport.bottom (pin desengaja)
 */
export function usePinProgress(ref: RefObject<HTMLElement>): MotionValue<number> {
  const progress = useMotionValue(0);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      // Lê ref.current DENTRO de update pra evitar closure stale
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const pinDistance = rect.height - viewportH;
      if (pinDistance <= 0) {
        progress.set(rect.top <= 0 ? 1 : 0);
        return;
      }
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / pinDistance));
      progress.set(p);
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          update();
          ticking = false;
        });
        ticking = true;
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, [ref, progress]);

  return progress;
}
