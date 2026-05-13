'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { motion } from 'framer-motion';

interface AnimatedNumberProps {
  to: number;
  duration?: number;
  format?: (v: number) => string;
  className?: string;
  decimals?: number;
}

export function AnimatedNumber({
  to,
  duration = 1.8,
  format,
  className,
  decimals = 0,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' });
  const mv = useMotionValue(0);
  const display = useTransform(mv, (v) => {
    const rounded = decimals > 0 ? Number(v.toFixed(decimals)) : Math.round(v);
    return format ? format(rounded) : rounded.toLocaleString('pt-BR');
  });
  const [text, setText] = useState<string>(format ? format(0) : '0');

  useEffect(() => {
    const unsub = display.on('change', (v) => setText(v));
    return () => unsub();
  }, [display]);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(mv, to, { duration, ease: [0.16, 1, 0.3, 1] });
    return controls.stop;
  }, [isInView, to, duration, mv]);

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}
