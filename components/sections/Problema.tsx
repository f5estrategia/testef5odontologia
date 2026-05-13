'use client';

import { SectionHeader } from '@/components/primitives/SectionHeader';
import { Reveal } from '@/components/primitives/Reveal';
import { TiltCard } from '@/components/primitives/TiltCard';
import { motion } from 'framer-motion';

const ITEMS = [
  {
    num: '01',
    title: 'Dependência de indicação',
    desc: 'Sem indicação, sem agenda. O crescimento fica refém da boa vontade dos pacientes atuais.',
  },
  {
    num: '02',
    title: 'Marketing genérico',
    desc: 'Posts e templates iguais aos de 10.000 outras clínicas. Resultado: invisibilidade.',
  },
  {
    num: '03',
    title: 'Falta de previsibilidade',
    desc: 'Mês ótimo, mês péssimo. Sem dados, sem CAC, sem LTV — só achismo travestido de estratégia.',
  },
  {
    num: '04',
    title: 'Posicionamento fraco',
    desc: 'Sem narrativa, sem autoridade, sem percepção de valor. A clínica compete por preço — e perde.',
  },
];

export function Problema() {
  return (
    <section id="problema" className="relative z-10 py-24 lg:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="O cenário atual"
          title={
            <>
              A maioria das clínicas
              <br />
              cresce no improviso.
            </>
          }
          description="Indicação, posts genéricos, campanhas soltas. O ciclo se repete, mas o crescimento não."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <Reveal key={it.num} delay={i * 0.08}>
              <TiltCard className="card group p-6 h-full" amount={6}>
                <div className="relative z-10">
                  <span className="inline-flex w-9 h-9 items-center justify-center rounded-lg border border-line bg-surface-1 mb-5 text-accent">
                    <DotIcon />
                  </span>
                  <div className="font-display text-xs tracking-[0.2em] text-ink-3 mb-2">
                    {it.num}
                  </div>
                  <h3 className="text-lg font-display">{it.title}</h3>
                  <p className="mt-3 text-sm text-ink-2 leading-relaxed">{it.desc}</p>
                </div>
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      'radial-gradient(280px circle at var(--mx,50%) var(--my,50%), rgba(251,146,60,0.08), transparent 60%)',
                  }}
                />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function DotIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}
