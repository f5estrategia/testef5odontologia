'use client';

import { SectionHeader } from '@/components/primitives/SectionHeader';
import { Reveal } from '@/components/primitives/Reveal';
import { TiltCard } from '@/components/primitives/TiltCard';

const ITEMS = [
  {
    title: 'Squad sênior dedicado',
    desc: 'Estrategista, performance, branding, comercial e data — atuando em time. Sem terceirização.',
  },
  {
    title: 'Método documentado',
    desc: 'Cada operação roda no mesmo sistema testado em +200 clínicas. Replicável, mensurável, transparente.',
  },
  {
    title: 'Tecnologia proprietária',
    desc: 'Cockpit interno com integração de mídia, comercial, agenda e LTV. Decisão é dado, não opinião.',
  },
  {
    title: 'Compromisso com previsibilidade',
    desc: 'Não vendemos pico. Vendemos curva. A F5 só entra quando consegue garantir crescimento sustentado.',
  },
];

export function Diferencial() {
  return (
    <section id="diferencial" className="relative z-10 py-24 lg:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="O diferencial F5"
          title={
            <>
              Por que clínicas premium
              <br />
              escolhem a F5.
            </>
          }
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {ITEMS.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <TiltCard className="card p-7 h-full" amount={5}>
                <div className="flex items-start gap-4">
                  <span className="font-display text-3xl tracking-tighter accent-text shrink-0 mt-0.5">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg">{it.title}</h3>
                    <p className="mt-2 text-sm text-ink-2 leading-relaxed">{it.desc}</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
