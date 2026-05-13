'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { CSSProperties } from 'react';

type SplitMode = 'chars' | 'words' | 'lines';
type SplitTrigger = 'inView' | 'mount';
type SplitGradient = 'white' | 'accent';

interface SplitRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  mode?: SplitMode;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
  trigger?: SplitTrigger;
  /**
   * Aplica gradient-text/accent-text em cada motion.span (não no pai).
   * Necessário porque inline-block filhos não recebem background-clip:text do pai.
   */
  gradient?: SplitGradient;
}

const easeOut = [0.16, 1, 0.3, 1] as const;

const WHITE_GRADIENT: CSSProperties = {
  background: 'linear-gradient(180deg, #fff 0%, rgba(255,255,255,0.72) 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  WebkitTextFillColor: 'transparent',
};

const ACCENT_GRADIENT: CSSProperties = {
  background:
    'linear-gradient(90deg, #fb923c 0%, #ffb678 25%, #f97316 50%, #ffb678 75%, #fb923c 100%)',
  backgroundSize: '300% 100%',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  WebkitTextFillColor: 'transparent',
  animation: 'accentSlide 6s linear infinite',
};

export function SplitReveal({
  text,
  as = 'span',
  mode = 'words',
  className,
  delay = 0,
  stagger,
  duration = 0.9,
  once = true,
  trigger = 'inView',
  gradient,
}: SplitRevealProps) {
  const reduced = useReducedMotion();

  const tokens =
    mode === 'chars'
      ? text.split('')
      : mode === 'words'
        ? text.split(/(\s+)/)
        : text.split(/\n/);

  const effectiveStagger =
    stagger ?? (mode === 'chars' ? 0.018 : mode === 'words' ? 0.045 : 0.12);

  const Wrapper = motion[as] as typeof motion.div;
  const tokenStyle: CSSProperties | undefined =
    gradient === 'white' ? WHITE_GRADIENT : gradient === 'accent' ? ACCENT_GRADIENT : undefined;

  if (reduced) {
    const Tag = as as keyof JSX.IntrinsicElements;
    return (
      <Tag className={className}>
        {tokens.map((t, i) => (
          <span key={i} style={tokenStyle}>
            {t}
          </span>
        ))}
      </Tag>
    );
  }

  const triggerProps =
    trigger === 'mount'
      ? { initial: 'hidden' as const, animate: 'visible' as const }
      : {
          initial: 'hidden' as const,
          whileInView: 'visible' as const,
          viewport: { once, margin: '0px 0px -60px 0px' },
        };

  return (
    <Wrapper
      className={cn('block', className)}
      {...triggerProps}
      transition={{ staggerChildren: effectiveStagger, delayChildren: delay }}
      aria-label={text}
    >
      {tokens.map((token, i) => {
        if (/^\s+$/.test(token)) return <span key={i}>{token}</span>;
        return (
          <motion.span
            key={i}
            className="inline-block will-change-transform"
            style={tokenStyle}
            variants={{
              hidden: { y: 24, opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration, ease: easeOut } },
            }}
            aria-hidden
          >
            {token}
          </motion.span>
        );
      })}
    </Wrapper>
  );
}
