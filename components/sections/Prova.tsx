'use client';

import { SectionHeader } from '@/components/primitives/SectionHeader';
import { Reveal } from '@/components/primitives/Reveal';

const QUOTES = [
  {
    quote:
      'Em 14 meses saímos de 80 para 380 implantes/mês. Mas o mais importante: temos previsibilidade real, não picos.',
    name: 'Dr. R. Maranhão',
    role: 'Diretor clínico · Implantodontia',
  },
  {
    quote:
      'A F5 não vendeu marketing. Estruturou nossa operação. Hoje decidimos baseado em dado, não em achismo.',
    name: 'Dra. C. Werneck',
    role: 'Sócia · Estética avançada',
  },
  {
    quote:
      'Passamos de 1 para 3 unidades sem perder qualidade — e mantendo margem. Isso não é marketing, é engenharia.',
    name: 'Dr. F. Almeida',
    role: 'Fundador · Ortodontia premium',
  },
];

export function Prova() {
  return (
    <section id="prova" className="relative z-10 py-24 lg:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="Prova social"
          title={
            <>
              Não acreditem em nós.
              <br />
              Acreditem nos números deles.
            </>
          }
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {QUOTES.map((q, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <article className="card p-7 h-full flex flex-col">
                <Quote />
                <p className="mt-4 text-base text-ink-2 leading-relaxed italic">"{q.quote}"</p>
                <div className="mt-auto pt-6 flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-full border border-dashed border-line-strong bg-surface-1 grid place-items-center shrink-0 overflow-hidden">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-ink-3" aria-hidden>
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21a8 8 0 0 1 16 0" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-display">{q.name}</div>
                    <div className="text-xs text-ink-3">{q.role}</div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="1.5" opacity="0.5">
      <path d="M9 7H7a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v3a3 3 0 0 1-3 3" />
      <path d="M19 7h-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v3a3 3 0 0 1-3 3" />
    </svg>
  );
}
