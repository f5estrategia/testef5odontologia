'use client';

import Script from 'next/script';
import { cn } from '@/lib/cn';

interface VturbPlayerProps {
  /**
   * ID do vídeo no vTurb. Ex: "68dde6f34641b9b22f3e764d"
   * (será concatenado com prefixo "vid-")
   */
  videoId: string;
  /**
   * Account ID do vTurb (vem na URL do script gerado pelo painel).
   * Ex: "de1f52b9-182e-4159-9b25-8c5e55b7fd12"
   */
  accountId: string;
  /**
   * Versão do player. Default v4 (atual).
   */
  version?: 'v3' | 'v4';
  className?: string;
}

/**
 * Wrapper React pro player do vTurb (Web Component <vturb-smartplayer>).
 *
 * - Carrega o script do player via next/script com strategy "afterInteractive"
 *   (não bloqueia o paint inicial)
 * - Renderiza o custom element que o script vai hidratar
 * - O script vai injetar o player real (vídeo, controls, etc.) dentro do
 *   <vturb-smartplayer> assim que carregar
 */
export function VturbPlayer({
  videoId,
  accountId,
  version = 'v4',
  className,
}: VturbPlayerProps) {
  const scriptSrc = `https://scripts.converteai.net/${accountId}/players/${videoId}/${version}/player.js`;
  const elementId = `vid-${videoId}`;

  return (
    <div className={cn('w-full', className)}>
      <vturb-smartplayer
        id={elementId}
        style={{ display: 'block', margin: '0 auto', width: '100%' }}
      />
      <Script id={`vturb-${videoId}`} src={scriptSrc} strategy="afterInteractive" />
    </div>
  );
}
