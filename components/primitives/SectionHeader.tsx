'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'center' | 'left';
  className?: string;
}

const easeOut = [0.16, 1, 0.3, 1] as const;

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        align === 'center' ? 'text-center items-center' : 'text-left items-start',
        'max-w-3xl',
        align === 'center' && 'mx-auto',
        className
      )}
    >
      <motion.span
        initial={{ opacity: 0, x: align === 'left' ? -24 : 0, y: align === 'center' ? -8 : 0 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 0.9, ease: easeOut }}
        className="eyebrow"
      >
        {eyebrow}
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 1, ease: easeOut, delay: 0.08 }}
        className="text-[clamp(34px,5vw,64px)] gradient-text"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
          transition={{ duration: 1, ease: easeOut, delay: 0.18 }}
          className="text-lg text-ink-2 max-w-2xl"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
