// Shared motion tokens so every page moves with the same rhythm.
export const motion = {
  ease: { out: 'power3.out', strong: 'power4.out', inOut: 'power3.inOut', in: 'power2.in' },
  duration: { micro: 0.22, swap: 0.55, base: 0.8, text: 0.95, image: 1.15, curtainIn: 0.42, curtainOut: 0.6 },
  stagger: { tight: 0.035, base: 0.07, loose: 0.11 },
  distance: { sm: 20, md: 40, lg: 72 },
} as const;

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';
export const FINE_POINTER = '(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)';
export const DESKTOP = '(min-width: 1000px) and (min-height: 560px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export const prefersReducedMotion = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Seconds an above-the-fold entrance should wait so it lands as the intro or route curtain lifts. */
export function entranceDelay() {
  const cls = document.documentElement.classList;
  if (cls.contains('intro-playing')) return 1.05;
  if (cls.contains('intro-quick')) return 0.3;
  return 0.22;
}
