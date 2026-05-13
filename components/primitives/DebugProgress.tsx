'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';

/**
 * DEV: overlay flutuante mostrando o valor de progress em tempo real.
 * Remover depois que o pin estiver funcionando.
 */
export function DebugProgress({
  progress,
  label = 'progress',
}: {
  progress: MotionValue<number>;
  label?: string;
}) {
  const text = useTransform(progress, (v) => `${label}: ${v.toFixed(3)}`);
  const barWidth = useTransform(progress, (v) => `${(v * 100).toFixed(1)}%`);

  return (
    <div className="fixed bottom-4 right-4 z-[100] bg-black/80 backdrop-blur-md border border-accent rounded-lg px-4 py-3 font-mono text-xs text-white shadow-2xl pointer-events-none">
      <motion.div className="mb-2">{text}</motion.div>
      <div className="w-40 h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          style={{ width: barWidth }}
          className="h-full bg-gradient-to-r from-accent-ember to-accent"
        />
      </div>
    </div>
  );
}
