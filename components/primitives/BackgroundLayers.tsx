'use client';

/**
 * Camadas ambiente puramente CSS — sem motion JS.
 *
 * Decisão de performance: antes tinha parallax via ScrollTrigger.scrub + pointer-follow
 * com gsap.quickTo. Isso forçava repaint da aurora (fullscreen com radial-gradient
 * pesado) a cada frame de scroll/mouse. Movimento agora é só CSS animation (GPU).
 */
export function BackgroundLayers() {
  return (
    <>
      <div className="bg-canvas" aria-hidden />
      <div className="bg-aurora" aria-hidden />
      <div className="bg-grid" aria-hidden />
      <div className="bg-noise" aria-hidden />
    </>
  );
}
