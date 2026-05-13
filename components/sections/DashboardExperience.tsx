'use client';

import { SectionHeader } from '@/components/primitives/SectionHeader';
import { Reveal } from '@/components/primitives/Reveal';
import { AnimatedNumber } from '@/components/primitives/AnimatedNumber';
import { motion } from 'framer-motion';

export function DashboardExperience() {
  return (
    <section id="dashboard" className="relative z-10 py-24 lg:py-32">
      <div className="wrap">
        <SectionHeader
          eyebrow="Tecnologia de gestão"
          title={
            <>
              Sua clínica decidindo
              <br />
              com dashboards, não com achismo.
            </>
          }
          description="Cada operação F5 recebe um cockpit completo: CAC, LTV, ROI, agenda, comercial e mídia em tempo real."
        />

        <Reveal delay={0.15} className="mt-16">
          <div className="dash-shell p-6 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-xl lg:text-2xl">Cockpit clínico · visão executiva</h3>
                <p className="mt-1 text-sm text-ink-3">
                  Dados ao vivo · sincronização contínua · alertas inteligentes
                </p>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-display uppercase tracking-[0.18em]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
                Tempo real
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
              <div className="tile p-5">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-display text-sm">Receita vs. investimento · 90 dias</h4>
                  <div className="hidden sm:flex gap-4 text-[11px] text-ink-3">
                    <span className="flex items-center gap-1.5">
                      <i className="w-2 h-2 rounded-full bg-accent-ember" /> Receita
                    </span>
                    <span className="flex items-center gap-1.5">
                      <i className="w-2 h-2 rounded-full bg-accent" /> Investimento
                    </span>
                  </div>
                </div>
                <BigChart />
                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <BarKpi label="CAC" value="R$ 184" pct={22} />
                  <BarKpi label="LTV" value="R$ 12,8k" pct={86} />
                  <BarKpi label="Show rate" value="91%" pct={91} />
                  <BarKpi label="Conversão" value="34%" pct={34} />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <BigKpi
                  label="Receita mês"
                  value={
                    <>
                      R${' '}
                      <AnimatedNumber to={384200} format={(v) => Math.round(v).toLocaleString('pt-BR')} />
                    </>
                  }
                  delta="▲ 42,8% MoM"
                  color="#ea580c"
                />
                <BigKpi
                  label="ROI mídia"
                  value={<><AnimatedNumber to={8.4} decimals={1} />×</>}
                  delta="▲ 1,9× vs. trimestre"
                  color="#f97316"
                />
                <BigKpi
                  label="Novos high ticket"
                  value={<AnimatedNumber to={127} />}
                  delta="▲ 27 esta semana"
                  color="#ffb678"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BarKpi({ label, value, pct }: { label: string; value: string; pct: number }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.15em] text-ink-3">{label}</div>
      <div className="mt-1 font-display text-base">{value}</div>
      <div className="mt-2 h-1 rounded-full bg-surface-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="h-full bg-gradient-to-r from-accent-ember to-accent"
        />
      </div>
    </div>
  );
}

function BigKpi({
  label,
  value,
  delta,
  color,
}: {
  label: string;
  value: React.ReactNode;
  delta: string;
  color: string;
}) {
  return (
    <div className="tile p-5 relative overflow-hidden">
      <div className="text-[11px] uppercase tracking-[0.15em] text-ink-3">{label}</div>
      <div
        className="mt-2 font-display text-3xl tracking-tight"
        style={{
          background: `linear-gradient(135deg,#fff,${color})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {value}
      </div>
      <div className="mt-1 text-xs text-emerald-400">{delta}</div>
      <svg viewBox="0 0 200 48" preserveAspectRatio="none" className="absolute bottom-2 right-2 w-24 h-8 opacity-60">
        <motion.path
          d="M0,40 L20,38 L40,30 L60,32 L80,24 L100,20 L120,16 L140,14 L160,8 L180,6 L200,2"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.3 }}
        />
      </svg>
    </div>
  );
}

function BigChart() {
  return (
    <svg viewBox="0 0 600 240" preserveAspectRatio="none" className="w-full h-44 sm:h-52">
      <defs>
        <linearGradient id="dxG" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        <linearGradient id="dxA" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#ea580c" stopOpacity=".4" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="rgba(255,255,255,.05)" strokeWidth="1">
        <line x1="0" y1="60" x2="600" y2="60" />
        <line x1="0" y1="120" x2="600" y2="120" />
        <line x1="0" y1="180" x2="600" y2="180" />
      </g>
      <motion.path
        fill="url(#dxA)"
        d="M0,200 L50,190 L100,180 L150,160 L200,170 L250,140 L300,120 L350,130 L400,90 L450,70 L500,50 L550,30 L600,18 L600,240 L0,240 Z"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, delay: 0.4 }}
      />
      <motion.path
        fill="none"
        stroke="url(#dxG)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M0,200 L50,190 L100,180 L150,160 L200,170 L250,140 L300,120 L350,130 L400,90 L450,70 L500,50 L550,30 L600,18"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        fill="none"
        stroke="#f97316"
        strokeWidth="1.6"
        strokeDasharray="3 4"
        strokeLinecap="round"
        d="M0,210 L50,205 L100,200 L150,196 L200,194 L250,192 L300,190 L350,188 L400,184 L450,180 L500,178 L550,176 L600,174"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay: 0.4 }}
      />
      <motion.circle cx="600" cy="18" r="5" fill="#fff" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 2 }} style={{ filter: 'drop-shadow(0 0 8px #ea580c)' }} />
    </svg>
  );
}
