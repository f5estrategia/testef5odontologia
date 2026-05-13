'use client';

import { SectionHeader } from '@/components/primitives/SectionHeader';
import { MediaPlaceholder } from '@/components/primitives/MediaPlaceholder';
import { Reveal } from '@/components/primitives/Reveal';

export function Bastidores() {
  return (
    <section id="bastidores" className="relative z-10 py-24 lg:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="Bastidores"
          title={
            <>
              Por trás dos números,
              <br />
              um time que respira estratégia.
            </>
          }
          description="Estrategistas, performance, branding, data e comercial. Squad sênior atuando como extensão da sua operação."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:grid-rows-2">
          {/* Vídeo principal — manifesto da marca */}
          <Reveal className="lg:row-span-2">
            <MediaPlaceholder
              type="video"
              aspect="4/5"
              label="Manifesto F5 · 90s"
              hint="Apresentação da operação · diretor estratégico"
              rounded="3xl"
              className="h-full"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <MediaPlaceholder
              type="photo"
              aspect="4/3"
              label="Time estratégico"
              hint="Squad sênior dedicado · foto wide"
              rounded="2xl"
            />
          </Reveal>

          <Reveal delay={0.2}>
            <MediaPlaceholder
              type="photo"
              aspect="4/3"
              label="Sala de operação"
              hint="Cockpit interno · dashboards ao vivo"
              rounded="2xl"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
