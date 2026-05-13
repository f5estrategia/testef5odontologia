import type { Metadata, Viewport } from 'next';
import { poppins, display } from './fonts';
import './globals.css';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { BackgroundLayers } from '@/components/primitives/BackgroundLayers';
import { CursorFollower } from '@/components/primitives/CursorFollower';

export const metadata: Metadata = {
  title: 'F5 Estratégia — Engenharia de crescimento para clínicas odontológicas',
  description:
    'Estratégia, branding, performance e inteligência comercial para clínicas que querem crescer com previsibilidade e autoridade.',
  metadataBase: new URL('https://f5estrategia.com.br'),
};

export const viewport: Viewport = {
  themeColor: '#08080c',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${display.variable}`}>
      <body>
        <BackgroundLayers />
        <SmoothScrollProvider>
          <CursorFollower />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
