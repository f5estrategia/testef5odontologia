'use client';

import { Reveal } from '@/components/primitives/Reveal';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { MagneticButton } from '@/components/primitives/MagneticButton';
import { ArrowRight } from '@/components/icons/ArrowRight';

export function CTAFinal() {
  return (
    <section id="cta" className="relative z-10 py-32 lg:py-44">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-3xl border border-line glass p-10 lg:p-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(800px 400px at 50% -10%, rgba(251,146,60,0.22), transparent 60%), radial-gradient(600px 300px at 50% 110%, rgba(249,115,22,0.16), transparent 60%)',
            }}
          />

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <Reveal>
              <span className="eyebrow">Próximo passo</span>
            </Reveal>

            <h2 className="mt-7 text-[clamp(36px,6vw,72px)] leading-[1.08] font-display">
              <SplitReveal text="Sua clínica" mode="words" as="span" className="block" gradient="white" />
              <SplitReveal
                text="anos à frente."
                mode="words"
                as="span"
                className="block"
                gradient="accent"
                delay={0.1}
              />
            </h2>

            <Reveal delay={0.3}>
              <p className="mt-7 text-lg text-ink-2 max-w-xl mx-auto leading-relaxed">
                Vamos diagnosticar sua operação, mapear gargalos e desenhar o caminho mais curto
                para crescimento previsível.
              </p>
            </Reveal>

            <Reveal delay={0.5} className="mt-10 flex flex-wrap gap-3 justify-center">
              <MagneticButton>
                <a href="#" className="btn btn-accent text-base px-7 py-4" data-cursor="hover">
                  Solicitar diagnóstico estratégico
                  <ArrowRight size={18} />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a href="#cases" className="btn btn-ghost text-base px-7 py-4" data-cursor="hover">
                  Ver cases reais
                </a>
              </MagneticButton>
            </Reveal>

            <Reveal delay={0.7}>
              <p className="mt-8 text-xs text-ink-3">
                Análise gratuita · sem compromisso · resposta em até 48h úteis
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
