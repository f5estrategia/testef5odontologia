import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#08080c',
          1: '#0c0c12',
          2: '#11111a',
        },
        ink: {
          DEFAULT: '#f6f6f8',
          2: 'rgba(246,246,248,.65)',
          3: 'rgba(246,246,248,.42)',
          4: 'rgba(246,246,248,.22)',
        },
        accent: {
          DEFAULT: '#fb923c',
          deep: '#f97316',
          warm: '#ffb678',
          ember: '#ea580c',
        },
        surface: {
          1: 'rgba(255,255,255,.035)',
          2: 'rgba(255,255,255,.06)',
          3: 'rgba(255,255,255,.09)',
        },
        line: {
          DEFAULT: 'rgba(255,255,255,.08)',
          strong: 'rgba(255,255,255,.14)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-text)', 'system-ui', 'sans-serif'],
        text: ['var(--font-text)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.025em',
        tight: '-0.015em',
      },
      borderRadius: {
        sm: '14px',
        DEFAULT: '20px',
        lg: '24px',
        xl: '28px',
      },
      maxWidth: {
        wrap: '1240px',
      },
      boxShadow: {
        glow: '0 0 40px rgba(251,146,60,.35)',
        soft: '0 30px 80px -30px rgba(0,0,0,.5)',
        ring: '0 0 0 1px rgba(255,255,255,.06)',
      },
      backgroundImage: {
        'grid-soft':
          'linear-gradient(to right, rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.04) 1px, transparent 1px)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(.16,1,.3,1)',
        spring: 'cubic-bezier(.2,.7,.2,1)',
      },
      animation: {
        'accent-slide': 'accentSlide 6s linear infinite',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite',
        'float-y': 'floatY 9s ease-in-out infinite',
      },
      keyframes: {
        accentSlide: {
          '0%': { backgroundPosition: '0% 0' },
          '100%': { backgroundPosition: '300% 0' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        floatY: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
