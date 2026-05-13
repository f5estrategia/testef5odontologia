'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { MagneticButton } from '@/components/primitives/MagneticButton';
import { ArrowRight } from '@/components/icons/ArrowRight';

const links = [
  { href: '#metodo', label: 'Método' },
  { href: '#cases', label: 'Cases' },
  { href: '#dashboard', label: 'Tecnologia' },
  { href: '#diferencial', label: 'Diferencial' },
  { href: '#insights', label: 'Insights' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled ? 'py-3 bg-bg/80 backdrop-blur-xl border-b border-line' : 'py-5'
        )}
      >
        <div className="wrap flex items-center justify-between gap-8">
          <a href="#" className="flex items-center gap-2.5 font-display">
            <Image
              src="/brand/logo-f5.png"
              alt="F5 Estratégia"
              width={120}
              height={32}
              priority
              className="h-8 w-auto object-contain"
            />
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3.5 py-2 rounded-lg text-[13.5px] text-ink-2 hover:text-ink hover:bg-surface-1 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <MagneticButton>
              <a href="#cta" className="btn btn-primary" data-cursor="hover">
                Diagnóstico estratégico
                <ArrowRight size={14} />
              </a>
            </MagneticButton>
          </div>

          <button
            aria-label="Menu"
            className="lg:hidden w-10 h-10 grid place-items-center rounded-lg border border-line"
            onClick={() => setOpen((o) => !o)}
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                className="block w-4 h-[1.5px] bg-ink origin-center"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                className="block w-4 h-[1.5px] bg-ink"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                className="block w-4 h-[1.5px] bg-ink origin-center"
              />
            </div>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-bg/95 backdrop-blur-xl pt-24"
          >
            <div className="wrap flex flex-col gap-4">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="text-3xl font-display py-2 border-b border-line"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="#cta"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="btn btn-accent mt-6 self-start"
              >
                Diagnóstico estratégico <ArrowRight size={16} />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
