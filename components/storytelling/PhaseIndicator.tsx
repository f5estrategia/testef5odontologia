'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';
import { cn } from '@/lib/cn';

const PHASES = [
  { idx: '01', label: 'Caos' },
  { idx: '02', label: 'Diagnóstico' },
  { idx: '03', label: 'Crescimento' },
  { idx: '04', label: 'Escala' },
];

export function PhaseIndicator({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="hidden lg:flex flex-col gap-5">
      {PHASES.map((p, i) => (
        <PhaseRow key={p.idx} idx={p.idx} label={p.label} index={i} progress={progress} />
      ))}
    </div>
  );
}

function PhaseRow({
  idx,
  label,
  index,
  progress,
}: {
  idx: string;
  label: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const a = index / 4;
  const b = (index + 1) / 4;
  const center = (a + b) / 2;

  const op = useTransform(progress, [Math.max(0, a - 0.05), center, Math.min(1, b + 0.05)], [0.35, 1, 0.35]);
  const dotScale = useTransform(progress, [a, center, b], [1, 1.6, 1]);
  const dotGlow = useTransform(progress, [a, center, b], [0, 1, 0]);

  return (
    <motion.div style={{ opacity: op }} className="flex items-center gap-3">
      <div className="relative w-6 h-6 grid place-items-center">
        <motion.span
          style={{ scale: dotScale, opacity: dotGlow }}
          className="absolute inset-0 rounded-full bg-accent blur-md"
        />
        <motion.span
          style={{ scale: dotScale }}
          className={cn('relative block w-2 h-2 rounded-full bg-gradient-to-br from-accent to-accent-ember')}
        />
      </div>
      <div>
        <div className="font-display text-[11px] tracking-[0.25em] text-ink-3">{idx}</div>
        <div className="font-display text-sm leading-tight">{label}</div>
      </div>
    </motion.div>
  );
}
