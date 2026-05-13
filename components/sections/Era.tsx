'use client';

import { Reveal } from '@/components/primitives/Reveal';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { MediaPlaceholder } from '@/components/primitives/MediaPlaceholder';

const ITEMS = [
  'Marca reconhecida na região e fora dela',
  'Aquisição previsível via mídia paga e orgânica',
  'Comercial estruturado convertendo high ticket',
  'Dashboards de decisão, não planilhas de reação',
];

export function Era() {
  return (
    <section id="era" className="relative z-10 py-24 lg:py-32">
      <div className="wrap grid lg:grid-cols-[1.1fr_1fr] gap-16 items-center">
        <div>
          <Reveal>
            <span className="eyebrow">A nova era</span>
          </Reveal>

          <h2 className="mt-7 text-[clamp(32px,5vw,56px)] leading-[1.08] font-display">
            <SplitReveal
              as="span"
              text="Clínicas modernas não crescem"
              mode="words"
              className="block"
              gradient="white"
            />
            <SplitReveal
              as="span"
              text="apenas com indicação."
              mode="words"
              className="block"
              gradient="white"
              delay={0.15}
            />
          </h2>

          <Reveal delay={0.3} className="mt-7 text-xl lg:text-2xl text-ink-2 max-w-lg leading-snug">
            <p>
              Crescem com <span className="accent-text">posicionamento</span>,{' '}
              <span className="accent-text">autoridade</span> e{' '}
              <span className="accent-text">previsibilidade</span>.
            </p>
          </Reveal>

          <ul className="mt-9 flex flex-col gap-3">
            {ITEMS.map((it, i) => (
              <Reveal key={it} delay={0.4 + i * 0.08} as="li" className="flex items-center gap-3 text-ink-2">
                <span className="w-5 h-5 grid place-items-center rounded-full bg-gradient-to-br from-accent to-accent-ember">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {it}
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.3} className="relative">
          <MediaPlaceholder
            type="photo"
            aspect="4/5"
            label="Time F5 em operação"
            hint="Foto wide · estrategistas em ação"
            rounded="3xl"
          />
        </Reveal>
      </div>
    </section>
  );
}
