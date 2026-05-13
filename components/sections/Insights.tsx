'use client';

import { SectionHeader } from '@/components/primitives/SectionHeader';
import { Reveal } from '@/components/primitives/Reveal';
import { TiltCard } from '@/components/primitives/TiltCard';
import { ArrowRight } from '@/components/icons/ArrowRight';

const POSTS = [
  {
    tag: 'STRATEGY',
    title: 'Por que indicação não escala (e o que fazer a respeito).',
    excerpt: 'Mapa estratégico para sair da dependência da boa vontade dos pacientes atuais.',
  },
  {
    tag: 'PERFORMANCE',
    title: 'CAC, LTV, ROI: os 3 números que definem se sua clínica cresce.',
    excerpt: 'Uma operação só é previsível quando você sabe o custo real de cada paciente premium.',
  },
  {
    tag: 'BRANDING',
    title: 'Posicionamento premium não é caro. É raro.',
    excerpt: 'Como construir percepção de valor que justifica ticket alto, sem competir por preço.',
  },
];

export function Insights() {
  return (
    <section id="insights" className="relative z-10 py-24 lg:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="Insights F5"
          title={
            <>
              Inteligência estratégica,
              <br />
              em alta resolução.
            </>
          }
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {POSTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <TiltCard className="card card-hover p-7 h-full flex flex-col group cursor-pointer" amount={5}>
                <div className="font-display text-[10px] tracking-[0.25em] text-accent">{p.tag}</div>
                <h3 className="mt-4 text-lg font-display leading-snug">{p.title}</h3>
                <p className="mt-3 text-sm text-ink-2 leading-relaxed">{p.excerpt}</p>
                <div className="mt-auto pt-6 flex items-center gap-2 text-sm text-ink">
                  Ler insight
                  <ArrowRight className="group-hover:translate-x-1" size={14} />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
