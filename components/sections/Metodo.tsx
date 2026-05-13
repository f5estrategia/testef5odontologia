'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/primitives/SectionHeader';

const STEPS = [
  {
    num: '01',
    eyebrow: 'DIAGNÓSTICO',
    title: 'Raio-X estratégico',
    desc: 'Auditoria 360°: marca, comercial, mídia, posicionamento, ticket médio, CAC e gargalos.',
    detail:
      'Mergulhamos na operação antes de propor qualquer mudança. Cada peça analisada gera um mapa de prioridades baseado em impacto × esforço.',
    icon: ScopeIcon,
  },
  {
    num: '02',
    eyebrow: 'POSICIONAMENTO',
    title: 'Narrativa premium',
    desc: 'Reconstrução da percepção de valor, identidade visual e mensagem de mercado.',
    detail:
      'Posicionamento não é estética — é decisão estratégica. Reescrevemos a narrativa pra que ticket alto seja consequência, não exceção.',
    icon: TargetIcon,
  },
  {
    num: '03',
    eyebrow: 'AQUISIÇÃO',
    title: 'Tráfego estruturado',
    desc: 'Funis de mídia paga, conteúdo de autoridade e captação previsível de high ticket.',
    detail:
      'CAC, LTV, ROAS e payback medidos diariamente. Cada canal tem papel claro no funil — não tem orçamento sobrando em "testes".',
    icon: WaveIcon,
  },
  {
    num: '04',
    eyebrow: 'AUTORIDADE',
    title: 'Reputação de marca',
    desc: 'PR digital, conteúdo de cabeceira, presença regional dominante e prova social ativa.',
    detail:
      'Autoridade compõe juros sobre juros. Construímos os ativos de marca que fazem o paciente decidir antes de comparar preço.',
    icon: StarIcon,
  },
  {
    num: '05',
    eyebrow: 'ESCALA',
    title: 'Operação previsível',
    desc: 'Dashboards, otimização contínua e expansão controlada de receita, equipe e unidades.',
    detail:
      'Crescimento que aguenta o segundo, o terceiro, o quinto ano. Operação que escala sem perder margem nem qualidade.',
    icon: GrowthIcon,
  },
];

const easeOut = [0.16, 1, 0.3, 1] as const;

// Cada card subsequente sticka 28px abaixo do anterior → 28px do anterior espia
const STICKY_BASE = 120;
const STICKY_OFFSET = 28;
const CARD_GAP_SCROLL = '80vh';

export function Metodo() {
  return (
    <section id="metodo" className="relative z-10 py-24 lg:py-32">
      <div className="wrap">
        {/* TÍTULO no topo, full width */}
        <SectionHeader
          eyebrow="O método F5"
          title={
            <>
              Um sistema,
              <br />
              cinco fases.
            </>
          }
          description="Cada etapa é mensurável, documentada e replicável — porque crescimento previsível exige método, não sorte."
        />

        {/* CARDS empilhando, full width, abaixo do título */}
        <div className="mt-16 lg:mt-24 max-w-5xl mx-auto lg:pb-[20vh]">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className="lg:sticky mb-6 lg:mb-0"
              style={{
                top: `${STICKY_BASE + i * STICKY_OFFSET}px`,
                marginBottom: i === STEPS.length - 1 ? '0' : CARD_GAP_SCROLL,
              }}
            >
              <PhaseCard step={step} index={i} total={STEPS.length} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhaseCard({
  step,
  index,
  total,
}: {
  step: (typeof STEPS)[number];
  index: number;
  total: number;
}) {
  const Icon = step.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.9, ease: easeOut }}
      className="relative rounded-3xl border border-line-strong bg-bg-1/95 backdrop-blur-xl p-10 lg:p-16 overflow-hidden shadow-soft"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(800px 280px at 20% 0%, rgba(251,146,60,0.10), transparent 60%), radial-gradient(600px 240px at 90% 100%, rgba(249,115,22,0.08), transparent 60%)',
        }}
      />

      {/* Big phase number — outlined */}
      <span
        aria-hidden
        className="absolute -top-4 right-8 select-none pointer-events-none font-display font-bold leading-none"
        style={{
          color: 'transparent',
          WebkitTextStroke: '1.5px rgba(251,146,60,0.2)',
          fontSize: 'clamp(140px,18vw,240px)',
        }}
      >
        {step.num}
      </span>

      <div className="relative z-10 max-w-3xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl border border-line-strong bg-bg-1/60 grid place-items-center text-accent">
            <Icon />
          </div>
          <div className="font-display text-[12px] tracking-[0.28em] text-ink-3">
            FASE {step.num} · {step.eyebrow}
          </div>
        </div>

        <h3 className="font-display text-[clamp(32px,5vw,58px)] leading-[1.08] gradient-text">
          {step.title}
        </h3>

        <p className="mt-6 text-lg lg:text-xl text-ink-2 leading-relaxed">{step.desc}</p>

        <p className="mt-4 text-sm lg:text-base text-ink-3 leading-relaxed max-w-2xl">
          {step.detail}
        </p>

        <div className="mt-8 inline-flex items-center gap-2 text-[11px] tracking-[0.22em] text-ink-3 font-display uppercase">
          <span>
            {step.num} / {String(total).padStart(2, '0')}
          </span>
          <span className="h-px w-14 bg-line-strong" />
          <span>{step.eyebrow}</span>
        </div>
      </div>
    </motion.article>
  );
}

/* ============================================================
   Icons
   ============================================================ */
function ScopeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" strokeLinecap="round" />
    </svg>
  );
}
function TargetIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}
function WaveIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M3 12c3-4 6-4 9 0s6 4 9 0" />
      <path d="M3 18c3-4 6-4 9 0s6 4 9 0" opacity=".5" />
    </svg>
  );
}
function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2l2.6 6.6L21 9.3l-5 4.6L17.4 21 12 17.7 6.6 21 8 13.9l-5-4.6 6.4-.7L12 2z" />
    </svg>
  );
}
function GrowthIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M14 7h7v7" />
    </svg>
  );
}
