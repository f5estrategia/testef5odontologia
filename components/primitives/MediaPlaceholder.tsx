'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';

type MediaType = 'video' | 'photo';

interface MediaPlaceholderProps {
  type?: MediaType;
  label?: string;
  hint?: string;
  /** Ex: "16/9", "4/5", "1/1" */
  aspect?: string;
  className?: string;
  rounded?: 'lg' | 'xl' | '2xl' | '3xl';
}

const easeOut = [0.16, 1, 0.3, 1] as const;

export function MediaPlaceholder({
  type = 'photo',
  label,
  hint,
  aspect = '16/9',
  className,
  rounded = '2xl',
}: MediaPlaceholderProps) {
  const defaultLabel = type === 'video' ? 'Inserir vídeo' : 'Inserir foto';
  const defaultHint =
    type === 'video'
      ? '.mp4 / .webm · 16:9 · até 3 min'
      : '.jpg / .webp · alta resolução · 4000px+';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 1, ease: easeOut }}
      style={{ aspectRatio: aspect }}
      className={cn(
        'relative w-full overflow-hidden border border-dashed border-line-strong bg-surface-1',
        rounded === 'lg' && 'rounded-lg',
        rounded === 'xl' && 'rounded-xl',
        rounded === '2xl' && 'rounded-2xl',
        rounded === '3xl' && 'rounded-3xl',
        className
      )}
    >
      {/* Grid sutil de fundo */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.03) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* Ambient gradient */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(251,146,60,0.06), transparent 60%)',
        }}
      />

      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center gap-3 p-6">
        <div className="w-14 h-14 rounded-2xl border border-line-strong bg-bg-1/60 grid place-items-center text-accent">
          {type === 'video' ? <PlayIcon /> : <PhotoIcon />}
        </div>
        <div className="font-display text-base text-ink">{label ?? defaultLabel}</div>
        <div className="font-display text-[10px] tracking-[0.2em] uppercase text-ink-3">
          {hint ?? defaultHint}
        </div>
      </div>

      {/* Corner brackets */}
      <Bracket className="top-3 left-3" />
      <Bracket className="top-3 right-3 rotate-90" />
      <Bracket className="bottom-3 right-3 rotate-180" />
      <Bracket className="bottom-3 left-3 -rotate-90" />
    </motion.div>
  );
}

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PhotoIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M21 17l-5-5L7 21" />
    </svg>
  );
}

function Bracket({ className }: { className?: string }) {
  return (
    <svg
      className={cn('absolute w-4 h-4 text-ink-3', className)}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden
    >
      <path d="M1 6 V1 H6" strokeLinecap="round" />
    </svg>
  );
}
