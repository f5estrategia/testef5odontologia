import type { DetailedHTMLProps, HTMLAttributes } from 'react';

/**
 * Declara custom elements usados na app (Web Components externos).
 */
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'vturb-smartplayer': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        id?: string;
      };
    }
  }
}

export {};
