'use client';

import { useRef } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import { StoryDashboard } from './StoryDashboard';
import { PhaseLabel } from './PhaseLabel';
import { PhaseIndicator } from './PhaseIndicator';
import { useIsDesktop } from '@/hooks/useMediaQuery';
import { usePinProgress } from '@/hooks/usePinProgress';

/**
 * Pinned 4-phase storytelling. Recebe scroll global → progress 0→1 suavizado
 * por useSpring e distribui pra todos os filhos (dashboard morfável + labels).
 */
export function Storytelling() {
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();

  // PERF/UX: pin compacto — cada fase ≈ 35vh de scroll = 1-2 ticks da roda
  const sectionHeight = isDesktop ? '240vh' : '200vh';

  // Cálculo manual do progress via getBoundingClientRect (mais previsível
  // que useScroll com offset, que às vezes erra quando há outras pinned
  // sections acima ou contain layout)
  const progress = usePinProgress(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="storytelling"
      className="relative z-10"
      style={{ height: sectionHeight }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <AmbientBackdrop progress={progress} />

        <div className="wrap relative z-10 w-full grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-center">
          {/* Coluna texto */}
          <div className="relative order-2 lg:order-1">
            {isDesktop ? <DesktopLabels progress={progress} /> : <MobileLabels progress={progress} />}
          </div>

          {/* Coluna dashboard */}
          <div className="order-1 lg:order-2 relative">
            <StoryDashboard progress={progress} />
          </div>
        </div>

        <ProgressBar progress={progress} />
      </div>
    </section>
  );
}

function AmbientBackdrop({ progress }: { progress: MotionValue<number> }) {
  // Um único transform composto — menos cheap-painting que múltiplas camadas
  const bg = useTransform(
    progress,
    [0, 0.35, 0.7, 1],
    [
      'radial-gradient(70% 60% at 50% 50%, rgba(20,20,28,0.6), transparent)',
      'radial-gradient(70% 60% at 50% 50%, rgba(251,146,60,0.08), transparent)',
      'radial-gradient(70% 60% at 50% 50%, rgba(251,146,60,0.14), transparent)',
      'radial-gradient(70% 60% at 50% 50%, rgba(251,146,60,0.22), transparent)',
    ]
  );
  return (
    <motion.div
      style={{ background: bg }}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}

function DesktopLabels({ progress }: { progress: MotionValue<number> }) {
  return (
    <>
      <PhaseIndicator progress={progress} />
      <div className="mt-10 relative h-[40vh]">
        <PhaseLabel
          progress={progress}
          range={[0, 0.05, 0.18, 0.28]}
          index="FASE 01"
          title="Clínicas que crescem apenas com indicação operam no improviso."
          description="Dashboards sem dados, gráficos apagados, decisões no escuro. O crescimento é refém da sorte."
        />
        <PhaseLabel
          progress={progress}
          range={[0.22, 0.32, 0.45, 0.55]}
          index="FASE 02"
          title="Diagnóstico estratégico e posicionamento."
          description="As primeiras conexões aparecem. Métricas surgem. A operação começa a se enxergar."
        />
        <PhaseLabel
          progress={progress}
          range={[0.5, 0.6, 0.72, 0.82]}
          index="FASE 03"
          title="Aquisição previsível e crescimento estruturado."
          description="ROI sobe, CAC estabiliza, agenda enche. A clínica deixa de reagir e começa a operar."
        />
        <PhaseLabel
          progress={progress}
          range={[0.78, 0.88, 1, 1.05]}
          index="FASE 04"
          title="Transformamos clínicas em operações previsíveis de crescimento."
          description="Dashboards completos, branding premium, operação que escala. Anos à frente."
        />
      </div>
    </>
  );
}

function MobileLabels({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="mt-4 relative h-44">
      <PhaseLabel
        progress={progress}
        range={[0, 0.05, 0.2, 0.3]}
        index="FASE 01 · CAOS"
        title="Improviso virou o método padrão."
        description="Sem dados, sem previsibilidade. O crescimento é refém da sorte."
      />
      <PhaseLabel
        progress={progress}
        range={[0.25, 0.35, 0.45, 0.55]}
        index="FASE 02 · DIAGNÓSTICO"
        title="As primeiras conexões aparecem."
        description="Posicionamento, métricas e clareza estratégica."
      />
      <PhaseLabel
        progress={progress}
        range={[0.5, 0.6, 0.72, 0.82]}
        index="FASE 03 · CRESCIMENTO"
        title="ROI sobe. CAC estabiliza."
        description="Aquisição previsível e funil estruturado."
      />
      <PhaseLabel
        progress={progress}
        range={[0.78, 0.88, 0.97, 1.02]}
        index="FASE 04 · ESCALA"
        title="Operação previsível de crescimento."
        description="Dashboards completos, branding premium, anos à frente."
      />
    </div>
  );
}

function ProgressBar({ progress }: { progress: MotionValue<number> }) {
  const hintOpacity = useTransform(progress, [0, 0.05], [1, 0]);
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[min(420px,80vw)] z-10">
      <div className="relative h-[2px] rounded-full bg-line overflow-hidden">
        <motion.div
          style={{ scaleX: progress, transformOrigin: '0% 50%' }}
          className="absolute inset-0 bg-gradient-to-r from-accent-ember to-accent"
        />
      </div>
      <motion.div
        style={{ opacity: hintOpacity }}
        className="mt-3 text-[10px] tracking-[0.25em] uppercase text-ink-3 text-center font-display"
      >
        role para acompanhar a evolução
      </motion.div>
    </div>
  );
}
