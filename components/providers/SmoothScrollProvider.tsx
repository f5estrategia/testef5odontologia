'use client';

import type { ReactNode } from 'react';

/**
 * SmoothScrollProvider — atualmente NO-OP.
 *
 * Antes usávamos Lenis pra smooth scroll. Removido porque:
 * 1) Lenis intercepta cada wheel tick e suaviza com lerp → percepção de delay
 * 2) Empilhado com pinned sections (useScroll), criava double-smoothing
 *
 * Scroll nativo é mais responsivo. `scroll-behavior: smooth` no <html> (definido
 * em globals.css) cuida de anchor links sem precisar de JS.
 *
 * Mantido como wrapper caso queiramos reintroduzir lib de scroll no futuro.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
