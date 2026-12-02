"use client";
import {useEffect, useRef} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import gsap from 'gsap';
import {motion, prefersReducedMotion} from '@/lib/motion';

/**
 * Curtain transition for internal navigation. Internal link clicks are intercepted so the
 * curtain can cover the page before the router swaps it; the curtain lifts once the new
 * pathname has committed. Back/forward, external links and modified clicks are left alone.
 */
export default function RouteTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const curtain = useRef<HTMLDivElement>(null);
  const covering = useRef(false);
  const failsafe = useRef<ReturnType<typeof setTimeout>>(undefined);

  const lift = () => {
    const el = curtain.current;
    clearTimeout(failsafe.current);
    if (!el || !covering.current) return;
    gsap.to(el, {
      yPercent: -100, duration: motion.duration.curtainOut, ease: motion.ease.inOut, overwrite: true,
      onComplete: () => { covering.current = false; el.dataset.active = 'false'; },
    });
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.('a');
      if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
      const url = new URL(anchor.href, location.href);
      // Same-page hash links and external URLs keep their native behaviour.
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      event.preventDefault();
      if (covering.current) return;
      const href = url.pathname + url.search + url.hash;
      const el = curtain.current;
      if (!el || prefersReducedMotion()) return router.push(href);
      covering.current = true;
      el.dataset.active = 'true';
      gsap.fromTo(el, {yPercent: 100}, {yPercent: 0, duration: motion.duration.curtainIn, ease: motion.ease.inOut, overwrite: true, onComplete: () => router.push(href)});
      // Never leave the page covered if the navigation stalls or is cancelled.
      clearTimeout(failsafe.current);
      failsafe.current = setTimeout(lift, 5000);
    };
    document.addEventListener('click', onClick, true);
    return () => { document.removeEventListener('click', onClick, true); clearTimeout(failsafe.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    document.documentElement.classList.add('is-navigated');
    lift();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return <div ref={curtain} className="route-curtain" data-active="false" aria-hidden="true"><span>Uzair Umair</span></div>;
}
