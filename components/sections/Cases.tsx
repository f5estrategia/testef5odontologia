'use client';

import { SectionHeader } from '@/components/primitives/SectionHeader';
import { Reveal } from '@/components/primitives/Reveal';
import { TiltCard } from '@/components/primitives/TiltCard';
import { MediaPlaceholder } from '@/components/primitives/MediaPlaceholder';
import { ArrowRight } from '@/components/icons/ArrowRight';

const CASES = [
  {
    tag: '● Implantodontia · São Paulo',
    title: 'De clínica regional a referência em implantes full arch no Sudeste.',
    sub: '12 meses de método: posicionamento premium, funil de captação e estruturação comercial high ticket.',
    metrics: [
      { v: '+412%', label: 'Receita 12 meses' },
      { v: '-58%', label: 'CAC otimizado' },
      { v: '9×', label: 'ROI mídia' },
    ],
    media: { type: 'photo' as const, label: 'Clínica · São Paulo', hint: 'Foto da operação · interior' },
  },
  {
    tag: '● Estética avançada · Curitiba',
    title: 'Lente de contato dental: do anonimato à fila de espera de 4 meses.',
    sub: 'Branding cinematográfico, autoridade nas redes e funil de qualificação que aumentou o ticket médio em 3×.',
    metrics: [
      { v: '3,2×', label: 'Ticket médio' },
      { v: '+670', label: 'Leads/mês' },
      { v: '94%', label: 'Show rate' },
    ],
    media: { type: 'video' as const, label: 'Depoimento · 60s', hint: 'Dra. C. Werneck — sócia' },
  },
  {
    tag: '● Ortodontia premium · Belo Horizonte',
    title: 'De 1 unidade para 3 — sem queda na qualidade, com previsibilidade total.',
    sub: 'Estruturação operacional, expansão estratégica e branding unificado em 18 meses de execução.',
    metrics: [
      { v: '3', label: 'Unidades' },
      { v: '+218%', label: 'Faturamento' },
      { v: '68%', label: 'Margem líquida' },
    ],
    media: { type: 'photo' as const, label: 'Expansão MG', hint: '3 unidades · ambiente clínico' },
  },
];

export function Cases() {
  return (
    <section id="cases" className="relative z-10 py-24 lg:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="Cases reais"
          title={
            <>
              Quando o método encontra
              <br />
              execução, o mercado nota.
            </>
          }
          description="Três operações que saíram do improviso e construíram crescimento sustentado em 12 meses."
        />

        <div className="mt-16 flex flex-col gap-8">
          {CASES.map((c, i) => (
            <Reveal key={i}>
              <TiltCard className="card p-6 lg:p-10" amount={4}>
                <div className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <div>
                    <div className="eyebrow !text-accent/80">{c.tag}</div>
                    <h3 className="mt-4 text-2xl lg:text-3xl font-display leading-tight">{c.title}</h3>
                    <p className="mt-3 text-ink-2 leading-relaxed text-sm">{c.sub}</p>

                    <div className="mt-6 grid grid-cols-3 gap-4">
                      {c.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-display text-2xl tracking-tight accent-text">{m.v}</div>
                          <div className="text-[11px] uppercase tracking-[0.15em] text-ink-3 mt-1">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <a href="#cta" className="mt-7 inline-flex items-center gap-2 text-sm text-ink hover:text-accent transition-colors group">
                      Ver case completo
                      <ArrowRight className="group-hover:translate-x-1" size={16} />
                    </a>
                  </div>

                  <MediaPlaceholder
                    type={c.media.type}
                    label={c.media.label}
                    hint={c.media.hint}
                    aspect="4/3"
                    rounded="2xl"
                  />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

