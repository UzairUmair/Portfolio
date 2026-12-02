"use client";
import {useEffect, useLayoutEffect, useRef, useState, type RefObject} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {motion, prefersReducedMotion} from '@/lib/motion';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Coordinates a filter change with an exit and entrance of the grid children.
 * `selected` updates at once for the controls; `shown` follows after the exit so the grid never jumps mid-animation.
 */
export function useFilterSwap<T>(initial: T, container: RefObject<HTMLElement | null>) {
  const [selected, setSelected] = useState(initial);
  const [shown, setShown] = useState(initial);
  const [swap, setSwap] = useState(0);
  const mounted = useRef(false);

  const select = (value: T, animate = true) => {
    if (value === selected) return;
    setSelected(value);
    const el = container.current;
    if (!animate || !el || prefersReducedMotion()) return setShown(value);
    gsap.to(el.children, {
      opacity: 0, y: 14, duration: motion.duration.micro, stagger: 0.015, ease: motion.ease.in, overwrite: true,
      onComplete: () => { setShown(value); setSwap(n => n + 1); },
    });
  };

  useIsoLayoutEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    const el = container.current;
    if (el && !prefersReducedMotion()) {
      gsap.fromTo(el.children, {opacity: 0, y: 26}, {
        opacity: 1, y: 0, duration: motion.duration.swap, stagger: 0.045, ease: motion.ease.out, overwrite: true, clearProps: 'transform,opacity',
      });
    }
    ScrollTrigger.refresh();
  }, [shown, swap]);

  return [selected, shown, select] as const;
}
