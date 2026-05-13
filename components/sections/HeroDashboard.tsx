'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { AnimatedNumber } from '@/components/primitives/AnimatedNumber';

export function HeroDashboard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 18,
  });

  const onMove = (e: React.PointerEvent) => {
    if (!wrapRef.current) return;
    if (!window.matchMedia('(min-width: 1024px)').matches) return;
    const r = wrapRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative [perspective:1400px]"
    >
      {/* Floating pills */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute -top-5 right-8 z-20 px-3.5 py-2 rounded-full glass text-xs font-medium flex items-center gap-2 animate-float-y"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
        Nova consulta agendada · há 12s
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-12 -left-6 z-20 px-3.5 py-2 rounded-full glass text-xs font-medium flex items-center gap-2 animate-float-y [animation-direction:reverse]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-glow" />
        CAC ↓ 38% este mês
      </motion.div>

      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1400 }}
        className="dash-shell will-change-transform [transform-style:preserve-3d]"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-line">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          </div>
          <span className="text-[11px] tracking-[0.15em] text-ink-3 uppercase">
            F5 / clinica-overview
          </span>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
            ao vivo
          </div>
        </div>

        <div className="p-6 grid gap-4 md:grid-cols-2">
          <KPI
            label="Receita / mês"
            value={
              <>
                R${' '}
                <AnimatedNumber
                  to={384200}
                  format={(v) => Math.round(v).toLocaleString('pt-BR')}
                />
              </>
            }
            delta="▲ 42,8% vs. mês anterior"
            tone="ember"
          />
          <KPI
            label="Pacientes high ticket"
            value={<AnimatedNumber to={127} />}
            delta="▲ 27 nesta semana"
            tone="warm"
          />

          <div className="md:col-span-2 relative">
            <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="w-full h-40">
              <defs>
                <linearGradient id="chartGrad" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#ea580c" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
                <linearGradient id="chartArea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ea580c" stopOpacity=".5" />
                  <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="rgba(255,255,255,.06)" strokeWidth="1">
                <line x1="0" y1="40" x2="400" y2="40" />
                <line x1="0" y1="80" x2="400" y2="80" />
                <line x1="0" y1="120" x2="400" y2="120" />
              </g>
              <motion.path
                fill="url(#chartArea)"
                d="M0,130 L40,118 L80,124 L120,106 L160,92 L200,84 L240,64 L280,52 L320,40 L360,30 L400,18 L400,160 L0,160 Z"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1.2 }}
              />
              <motion.path
                fill="none"
                stroke="url(#chartGrad)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M0,130 L40,118 L80,124 L120,106 L160,92 L200,84 L240,64 L280,52 L320,40 L360,30 L400,18"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.9, duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.circle
                cx="400"
                cy="18"
                r="4"
                fill="#fff"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.4 }}
                style={{ filter: 'drop-shadow(0 0 8px #ea580c)' }}
              />
            </svg>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function KPI({
  label,
  value,
  delta,
  tone,
}: {
  label: string;
  value: React.ReactNode;
  delta: string;
  tone: 'ember' | 'warm';
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-[11px] uppercase tracking-[0.15em] text-ink-3">{label}</div>
      <div
        className="mt-2 font-display text-2xl tracking-tight"
        style={{
          background:
            tone === 'ember'
              ? 'linear-gradient(135deg,#fff,#ffb678)'
              : 'linear-gradient(135deg,#fff,#fb923c)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {value}
      </div>
      <div className="mt-2 text-xs text-emerald-400">{delta}</div>
    </div>
  );
}
