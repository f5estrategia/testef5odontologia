'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { Reveal } from '@/components/primitives/Reveal';
import { MagneticButton } from '@/components/primitives/MagneticButton';
import { AnimatedNumber } from '@/components/primitives/AnimatedNumber';
import { ArrowRight } from '@/components/icons/ArrowRight';
import { HeroDashboard } from '@/components/sections/HeroDashboard';

const easeOut = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const dashY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -120]);
  const textY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 80]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative z-10 pt-36 lg:pt-44 pb-24 lg:pb-32 min-h-screen flex items-center"
    >
      <div className="wrap grid lg:grid-cols-[1.05fr_1fr] gap-16 items-center w-full">
        <motion.div style={{ y: textY, opacity: fade }} className="relative">
          <Reveal delay={0}>
            <span className="eyebrow">Engenharia de crescimento odontológico</span>
          </Reveal>

          <h1 className="mt-8 text-[clamp(40px,6vw,80px)] leading-[1.08] font-display">
            <SplitReveal
              as="span"
              text="Transformamos clínicas em"
              mode="words"
              className="block"
              gradient="white"
              stagger={0.05}
              trigger="mount"
            />
            <SplitReveal
              as="span"
              text="operações previsíveis"
              mode="words"
              className="block"
              gradient="accent"
              stagger={0.05}
              delay={0.15}
              trigger="mount"
            />
            <SplitReveal
              as="span"
              text="de crescimento."
              mode="words"
              className="block"
              gradient="white"
              stagger={0.05}
              delay={0.3}
              trigger="mount"
            />
          </h1>

          <Reveal delay={0.4}>
            <p className="mt-7 text-lg text-ink-2 max-w-xl leading-relaxed">
              Estratégia, branding, performance e inteligência comercial para clínicas que
              querem crescer acima da média — com método, dados e posicionamento.
            </p>
          </Reveal>

          <Reveal delay={0.55} className="mt-9 flex flex-wrap gap-3">
            <MagneticButton>
              <a href="#cta" className="btn btn-accent" data-cursor="hover">
                Solicitar diagnóstico estratégico
                <ArrowRight size={16} />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href="#cases" className="btn btn-ghost" data-cursor="hover">
                Ver cases reais
                <ArrowRight size={16} />
              </a>
            </MagneticButton>
          </Reveal>

          <Reveal delay={0.7} className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-xl">
            <Stat label="Empresas atendidas" value={3000} suffix="+" />
            <Stat label="Gerados em receita" value={280} prefix="R$ " suffix="M+" />
            <Stat label="Cases documentados" value={200} suffix="+" />
            <Stat label="ROI médio" value={8.4} decimals={1} suffix="×" />
          </Reveal>
        </motion.div>

        <motion.div
          style={{ y: dashY }}
          initial={{ opacity: 0, scale: 0.96, filter: 'blur(12px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.4, ease: easeOut, delay: 0.2 }}
          className="relative will-change-transform"
        >
          <HeroDashboard />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
}: {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}) {
  return (
    <div>
      <div className="font-display text-2xl tracking-tight">
        {prefix}
        <AnimatedNumber to={value} decimals={decimals} />
        {suffix}
      </div>
      <div className="text-[11px] uppercase tracking-[0.15em] text-ink-3 mt-1">{label}</div>
    </div>
  );
}
