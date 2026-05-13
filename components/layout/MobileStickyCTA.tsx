'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from '@/components/icons/ArrowRight';

export function MobileStickyCTA() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [200, 400], [0, 1]);
  const y = useTransform(scrollY, [200, 400], [40, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="fixed bottom-3 left-3 right-3 z-40 lg:hidden flex items-center gap-3 p-3 pl-4 rounded-2xl bg-bg-1/90 backdrop-blur-xl border border-line shadow-soft"
    >
      <div className="flex-1">
        <div className="font-display font-semibold text-sm leading-tight">
          Diagnóstico estratégico
        </div>
        <div className="text-[11px] text-ink-3">Análise gratuita da sua clínica</div>
      </div>
      <a href="#cta" className="btn btn-accent !py-2.5 !px-4 text-[13px]">
        Solicitar <ArrowRight size={14} />
      </a>
    </motion.div>
  );
}
