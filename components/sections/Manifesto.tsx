'use client';

import { Reveal } from '@/components/primitives/Reveal';
import { VturbPlayer } from '@/components/primitives/VturbPlayer';

export function Manifesto() {
  return (
    <section id="manifesto" className="relative z-10 py-20 lg:py-28">
      <div className="wrap">
        <Reveal>
          <div className="text-center mb-10 lg:mb-14 max-w-2xl mx-auto">
            <span className="eyebrow">Apresentação F5</span>
            <h2 className="mt-5 text-[clamp(28px,4vw,46px)] leading-[1.08] font-display gradient-text">
              90 segundos pra entender o método.
            </h2>
            <p className="mt-4 text-ink-2 text-base lg:text-lg leading-relaxed">
              Como transformamos clínicas em operações previsíveis de crescimento — com método, dados e posicionamento.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mx-auto max-w-[1080px]">
            {/* Ambient glow atrás do player */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-8 -z-10 opacity-70"
              style={{
                background:
                  'radial-gradient(60% 50% at 50% 50%, rgba(251,146,60,0.18), transparent 70%)',
              }}
            />

            {/* Frame premium ao redor do player */}
            <div className="relative rounded-3xl border border-line-strong bg-bg-1/80 backdrop-blur-md p-2 lg:p-3 shadow-soft overflow-hidden">
              {/* Inner shell */}
              <div className="relative rounded-2xl overflow-hidden bg-bg">
                <VturbPlayer
                  videoId="68dde6f34641b9b22f3e764d"
                  accountId="de1f52b9-182e-4159-9b25-8c5e55b7fd12"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
