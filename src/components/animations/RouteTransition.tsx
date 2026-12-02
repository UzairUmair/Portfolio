"use client";
import {useEffect, useRef} from 'react';
import {usePathname, useRouter} from 'next/navigation';
import {motion, prefersReducedMotion} from '@/lib/motion';

/**
 * Fade-through for internal navigation: the current page fades out, the router swaps it, and the
 * new page fades in (see .is-leaving and .page-enter). Back/forward, external links, hash links and
 * modified clicks keep their native behaviour.
 */
export default function RouteTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const leaving = useRef(false);

  const settle = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    leaving.current = false;
    document.documentElement.classList.remove('is-leaving');
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.('a');
      if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      event.preventDefault();
      const href = url.pathname + url.search + url.hash;
      if (prefersReducedMotion()) return router.push(href);
      // A second click while leaving simply retargets the navigation.
      timers.current.forEach(clearTimeout);
      router.prefetch(href);
      leaving.current = true;
      document.documentElement.classList.add('is-leaving');
      timers.current = [
        setTimeout(() => router.push(href), motion.duration.leave * 1000),
        // Never leave the page hidden if the navigation stalls or is cancelled.
        setTimeout(settle, 4000),
      ];
    };
    // Restored from the back/forward cache: make sure nothing is left faded out.
    const onShow = (event: PageTransitionEvent) => { if (event.persisted) settle(); };
    document.addEventListener('click', onClick, true);
    window.addEventListener('pageshow', onShow);
    return () => { document.removeEventListener('click', onClick, true); window.removeEventListener('pageshow', onShow); settle(); };
  }, [router]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    document.documentElement.classList.add('is-navigated');
    settle();
  }, [pathname]);

  return null;
}
