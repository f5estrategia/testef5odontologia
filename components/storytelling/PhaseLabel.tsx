'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';

interface PhaseLabelProps {
  progress: MotionValue<number>;
  /** [in, peak, peak, out] — janela de visibilidade da fase */
  range: [number, number, number, number];
  index: string;
  title: string;
  description: string;
}

export function PhaseLabel({ progress, range, index, title, description }: PhaseLabelProps) {
  const [a, b, c, d] = range;
  // PERF: só opacity + y (composited / transform). Sem filter:blur por frame.
  const opacity = useTransform(progress, [a, b, c, d], [0, 1, 1, 0]);
  const y = useTransform(progress, [a, b, c, d], [40, 0, 0, -30]);

  return (
    <motion.div
      style={{ opacity, y, willChange: 'transform, opacity' }}
      className="absolute inset-0 flex flex-col justify-end pb-8 lg:pb-0 lg:justify-center pointer-events-none"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="font-display text-[11px] tracking-[0.25em] text-accent">{index}</span>
        <span className="h-px w-12 bg-gradient-to-r from-accent to-transparent" />
      </div>
      <h3 className="font-display text-[clamp(28px,4vw,52px)] leading-[1.05] gradient-text max-w-md">
        {title}
      </h3>
      <p className="mt-4 text-ink-2 text-base lg:text-lg max-w-md leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
