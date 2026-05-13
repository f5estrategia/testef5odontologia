'use client';

import { motion, useTransform, type MotionValue } from 'framer-motion';

interface StoryDashboardProps {
  progress: MotionValue<number>;
}

const PATH_FLAT =
  'M0,130 L40,128 L80,131 L120,129 L160,130 L200,128 L240,129 L280,130 L320,129 L360,128 L400,130';
const PATH_DIAG =
  'M0,130 L40,126 L80,128 L120,122 L160,118 L200,114 L240,110 L280,106 L320,102 L360,100 L400,96';
const PATH_GROW =
  'M0,130 L40,120 L80,118 L120,108 L160,98 L200,88 L240,72 L280,58 L320,44 L360,32 L400,22';
const PATH_SCALE =
  'M0,130 L40,118 L80,124 L120,106 L160,92 L200,84 L240,64 L280,52 L320,40 L360,30 L400,18';

export function StoryDashboard({ progress }: StoryDashboardProps) {
  // ─── Shell motion ───────────────────────────────────────────
  // PERF: NÃO animar `filter: blur()` por scroll-frame — força paint pesado.
  // Em vez disso usamos uma camada-véu (opacity) que cobre o shell na fase Caos.
  const veilOpacity = useTransform(progress, [0, 0.3], [1, 0]);
  const shellOpacity = useTransform(progress, [0, 0.15, 1], [0.55, 0.85, 1]);
  const shellScale = useTransform(progress, [0, 1], [0.97, 1.01]);

  // ─── Phase cross-fade pros 4 paths ──────────────────────────
  const phase0Op = useTransform(progress, [0, 0.2, 0.3], [1, 1, 0]);
  const phase1Op = useTransform(progress, [0.2, 0.3, 0.45, 0.55], [0, 1, 1, 0]);
  const phase2Op = useTransform(progress, [0.45, 0.55, 0.7, 0.8], [0, 1, 1, 0]);
  const phase3Op = useTransform(progress, [0.7, 0.8, 1], [0, 1, 1]);
  const areaOpacity = useTransform(progress, [0.4, 0.7], [0, 1]);
  const dotOpacity = useTransform(progress, [0.75, 0.9], [0, 1]);

  // ─── Live badge ─────────────────────────────────────────────
  const liveOpacity = useTransform(progress, [0.1, 0.4], [0, 1]);

  // ─── KPIs numéricos ─────────────────────────────────────────
  const receita = useTransform(progress, [0.2, 0.95], [12000, 384200]);
  const pacientes = useTransform(progress, [0.25, 0.95], [3, 127]);
  const cac = useTransform(progress, [0.3, 0.7], [890, 184]);
  const roi = useTransform(progress, [0.4, 0.95], [1.2, 8.4]);
  const conversao = useTransform(progress, [0.3, 0.9], [4, 34]);
  const showRate = useTransform(progress, [0.35, 0.9], [42, 91]);

  const receitaText = useTransform(receita, (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR'));
  const pacientesText = useTransform(pacientes, (v) => Math.round(v).toString());
  const cacText = useTransform(cac, (v) => 'R$ ' + Math.round(v));
  const roiText = useTransform(roi, (v) => v.toFixed(1) + '×');
  const convText = useTransform(conversao, (v) => Math.round(v) + '%');
  const showText = useTransform(showRate, (v) => Math.round(v) + '%');

  // ─── Bar widths ─────────────────────────────────────────────
  const barCac = useTransform(cac, (v) => `${Math.max(8, 100 - v / 9)}%`);
  const barShow = useTransform(showRate, (v) => `${v}%`);
  const barConv = useTransform(conversao, (v) => `${v * 2.5}%`);

  // ─── Delta labels & extras ──────────────────────────────────
  const deltaOpacity = useTransform(progress, [0.35, 0.6], [0, 1]);
  const chartDeltaOp = useTransform(progress, [0.45, 0.7], [0, 1]);
  const barsOpacity = useTransform(progress, [0.5, 0.75], [0, 1]);
  const leadsBadgeOp = useTransform(progress, [0.6, 0.85], [0, 1]);
  const roiTileOp = useTransform(progress, [0.65, 0.9], [0, 1]);
  const glowOpacity = useTransform(progress, [0.5, 1], [0, 0.6]);

  // ─── Linhas conectoras (diagnóstico) ────────────────────────
  const connectIn = useTransform(progress, [0.25, 0.5], [0, 0.5]);
  const connectOut = useTransform(progress, [0.7, 0.9], [0.5, 0.15]);
  const finalConnect = useTransform(
    [connectIn, connectOut],
    ([a, b]) => Math.max(a as number, b as number)
  );

  return (
    <motion.div
      style={{
        opacity: shellOpacity,
        scale: shellScale,
      }}
      className="relative dash-shell w-full will-change-transform"
    >
      {/* Véu de "caos" — escurece o shell na fase 1 sem usar filter:blur */}
      <motion.div
        style={{ opacity: veilOpacity }}
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[24px] z-20 bg-bg/60 backdrop-saturate-50"
      />

      {/* Ambient glow overlay */}
      <motion.div
        style={{ opacity: glowOpacity }}
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[24px] z-0"
      >
        <div
          className="absolute inset-0 rounded-[24px]"
          style={{
            background:
              'radial-gradient(600px 200px at 50% 0%, rgba(251,146,60,0.25), transparent 60%), radial-gradient(400px 200px at 90% 100%, rgba(249,115,22,0.18), transparent 60%)',
          }}
        />
      </motion.div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-5 py-3.5 border-b border-line">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        </div>
        <span className="text-[11px] tracking-[0.18em] text-ink-3 uppercase font-display hidden sm:inline">
          F5 · clinica-overview
        </span>
        <motion.div
          style={{ opacity: liveOpacity }}
          className="flex items-center gap-1.5 text-[11px] text-emerald-400"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
          ao vivo
        </motion.div>
      </div>

      {/* Body grid */}
      <div className="relative z-10 p-4 sm:p-5 grid gap-3 grid-cols-2 lg:grid-cols-12">
        <KpiTile className="col-span-2 lg:col-span-5" label="Receita / mês" accent deltaText="42,8% MoM" deltaOp={deltaOpacity}>
          <motion.span>{receitaText}</motion.span>
        </KpiTile>
        <KpiTile className="col-span-1 lg:col-span-4" label="ROI mídia" deltaText="1,9× tri" deltaOp={deltaOpacity}>
          <motion.span>{roiText}</motion.span>
        </KpiTile>
        <KpiTile className="col-span-1 lg:col-span-3" label="High ticket" deltaText="+27 sem" deltaOp={deltaOpacity}>
          <motion.span>{pacientesText}</motion.span>
        </KpiTile>

        {/* Chart principal */}
        <div className="col-span-2 lg:col-span-8 tile p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-ink-3">
            <span>Receita · 12 meses</span>
            <motion.span style={{ opacity: chartDeltaOp }} className="text-emerald-400 normal-case tracking-normal">
              ▲ 42,8%
            </motion.span>
          </div>

          <div className="mt-4 relative">
            <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="w-full h-32 sm:h-40">
              <defs>
                <linearGradient id="storyLine" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#ea580c" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
                <linearGradient id="storyArea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ea580c" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
                </linearGradient>
              </defs>

              <g stroke="rgba(255,255,255,.05)" strokeWidth="1">
                <line x1="0" y1="40" x2="400" y2="40" />
                <line x1="0" y1="80" x2="400" y2="80" />
                <line x1="0" y1="120" x2="400" y2="120" />
              </g>

              <motion.path d={PATH_SCALE + ' L400,160 L0,160 Z'} fill="url(#storyArea)" style={{ opacity: areaOpacity }} />

              <motion.path d={PATH_FLAT} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="1.5" style={{ opacity: phase0Op }} />
              <motion.path
                d={PATH_DIAG}
                fill="none"
                stroke="url(#storyLine)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: phase1Op }}
              />
              <motion.path
                d={PATH_GROW}
                fill="none"
                stroke="url(#storyLine)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: phase2Op }}
              />
              <motion.path
                d={PATH_SCALE}
                fill="none"
                stroke="url(#storyLine)"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: phase3Op }}
              />

              <motion.circle
                cx="400"
                cy="18"
                r="5"
                fill="#fff"
                style={{ opacity: dotOpacity, filter: 'drop-shadow(0 0 8px #ea580c)' }}
              />
            </svg>

            <motion.svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ opacity: finalConnect }}
              viewBox="0 0 400 160"
              preserveAspectRatio="none"
            >
              <g stroke="rgba(251,146,60,.35)" strokeWidth="1" strokeDasharray="2 4" fill="none">
                <line x1="200" y1="0" x2="200" y2="160" />
                <line x1="300" y1="0" x2="300" y2="160" />
              </g>
            </motion.svg>
          </div>

          <motion.div style={{ opacity: barsOpacity }} className="mt-4 grid grid-cols-3 gap-3">
            <BarStat label="CAC" value={cacText} width={barCac} />
            <BarStat label="Show rate" value={showText} width={barShow} />
            <BarStat label="Conversão" value={convText} width={barConv} />
          </motion.div>
        </div>

        {/* Leads list */}
        <div className="col-span-2 lg:col-span-4 tile p-4 flex flex-col">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-ink-3">
            <span>Leads · hoje</span>
            <motion.span style={{ opacity: leadsBadgeOp }} className="text-accent normal-case tracking-normal">
              +12 agora
            </motion.span>
          </div>

          <div className="mt-3 flex flex-col gap-2.5">
            {LEADS.map((lead, i) => (
              <LeadRow key={i} lead={lead} progress={progress} index={i} />
            ))}
          </div>

          <motion.div style={{ opacity: roiTileOp }} className="mt-auto pt-4 border-t border-line">
            <div className="text-[11px] uppercase tracking-[0.18em] text-ink-3">ROI mídia</div>
            <div className="mt-1 flex items-end gap-2">
              <motion.div className="font-display text-3xl tracking-tight accent-text">
                {roiText}
              </motion.div>
              <div className="text-xs text-emerald-400 mb-1.5">▲ 1,9× tri</div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

const LEADS = [
  { name: 'Implante full arch', source: 'Meta', tag: 'Convertido' },
  { name: 'Lente de contato', source: 'Google', tag: 'Qualificado' },
  { name: 'Harmonização', source: 'Orgânico', tag: 'Convertido' },
  { name: 'Ortodontia premium', source: 'Meta', tag: 'Agendado' },
];

function LeadRow({
  lead,
  progress,
  index,
}: {
  lead: (typeof LEADS)[number];
  progress: MotionValue<number>;
  index: number;
}) {
  const start = 0.55 + index * 0.06;
  const op = useTransform(progress, [start, start + 0.1], [0, 1]);
  const x = useTransform(progress, [start, start + 0.1], [12, 0]);
  return (
    <motion.div style={{ opacity: op, x }} className="flex items-center gap-3 text-[12px]">
      <span
        className="w-6 h-6 rounded-md shrink-0"
        style={{
          background:
            index % 2 === 0
              ? 'linear-gradient(135deg,#ea580c,#fb923c)'
              : 'linear-gradient(135deg,#ffb678,#ea580c)',
        }}
      />
      <span className="flex-1 truncate text-ink">{lead.name}</span>
      <span className="text-ink-3 text-[11px] hidden sm:inline">{lead.source}</span>
      <span className="text-emerald-400 text-[11px]">{lead.tag}</span>
    </motion.div>
  );
}

function KpiTile({
  className,
  label,
  children,
  accent,
  deltaText,
  deltaOp,
}: {
  className?: string;
  label: string;
  children: React.ReactNode;
  accent?: boolean;
  deltaText: string;
  deltaOp: MotionValue<number>;
}) {
  return (
    <div className={`tile p-4 ${className ?? ''}`}>
      <div className="text-[11px] uppercase tracking-[0.15em] text-ink-3">{label}</div>
      <div
        className="mt-2 font-display text-[clamp(22px,3vw,32px)] tracking-tight"
        style={
          accent
            ? {
                background: 'linear-gradient(135deg,#fff,#ffb678)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }
            : undefined
        }
      >
        {children}
      </div>
      <motion.div style={{ opacity: deltaOp }} className="mt-1.5 text-[11px] text-emerald-400">
        ▲ {deltaText}
      </motion.div>
    </div>
  );
}

function BarStat({
  label,
  value,
  width,
}: {
  label: string;
  value: MotionValue<string>;
  width: MotionValue<string>;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-[11px] text-ink-3">
        <span>{label}</span>
        <motion.span className="text-ink font-medium">{value}</motion.span>
      </div>
      <div className="mt-1.5 h-1 rounded-full bg-surface-2 overflow-hidden">
        <motion.div style={{ width }} className="h-full rounded-full bg-gradient-to-r from-accent-ember to-accent" />
      </div>
    </div>
  );
}
