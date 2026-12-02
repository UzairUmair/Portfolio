"use client";
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';
import type Lenis from 'lenis';
import {DESKTOP, FINE_POINTER, MOTION_OK, entranceDelay, motion} from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger, SplitText);

let lenis: Lenis | null = null;

/**
 * Site-wide motion layer. Owns the single smooth-scroll instance and turns the
 * declarative data attributes into scroll-triggered reveals on every route:
 *   data-split[="chars"]   masked line (or character) reveal
 *   data-reveal[="clip"]   fade-up, or a clip-path image reveal
 *   data-stagger           staggered fade-up of direct children
 *   data-inview            flips to "true" on entry, for CSS-driven entrances
 *   data-parallax="12"     desktop-only vertical drift, in percent
 *   data-pause-offscreen   pauses CSS animations while out of view
 *   .magnetic              subtle pointer attraction on precise pointers
 */
export default function Motion() {
  const pathname = usePathname();

  // One Lenis instance for the whole session, driven by GSAP's ticker so ScrollTrigger and scroll share a frame loop.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      let cancelled = false, dispose = () => {};
      // Loaded on demand so touch devices never download or parse the smooth-scroll code.
      import('lenis').then(({default: Lenis}) => {
        if (cancelled) return;
        const instance = new Lenis({lerp: 0.12, smoothWheel: true, syncTouch: false, anchors: true, prevent: node => Boolean(node.closest('dialog,[data-lenis-prevent]'))});
        const tick = (time: number) => instance.raf(time * 1000);
        instance.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        lenis = instance;
        dispose = () => { gsap.ticker.remove(tick); instance.destroy(); lenis = null; };
      });
      return () => { cancelled = true; dispose(); };
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    // Next has already restored or reset the scroll position; make Lenis adopt it instead of easing back.
    lenis?.resize();
    lenis?.scrollTo(window.scrollY, {immediate: true, force: true});

    const mm = gsap.matchMedia();
    const {ease, duration, stagger, distance} = motion;

    mm.add(MOTION_OK, () => {
      const delay = entranceDelay();
      // Elements already on screen wait for the intro or page fade; the rest reveal as they scroll in.
      // Measured once, before any DOM writes, so splitting text does not force a layout per element.
      const onScreen = new Set(Array.from(document.querySelectorAll('[data-split],[data-reveal],[data-stagger]')).filter(el => el.getBoundingClientRect().top < window.innerHeight));
      const lead = (el: Element) => (onScreen.has(el) ? delay : 0);
      const splits: SplitText[] = [];

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-split]').forEach(el => {
          const chars = el.dataset.split === 'chars';
          const wait = lead(el);
          let entered = false, played = false;
          let tween: gsap.core.Tween | undefined;
          const split = SplitText.create(el, {
            type: chars ? 'words,chars' : 'lines', mask: chars ? 'chars' : 'lines', linesClass: 'split-line', charsClass: 'split-char', wordsClass: 'split-word', autoSplit: !chars, aria: /^H[1-6]$/.test(el.tagName) ? 'auto' : 'none',
            onSplit: self => {
              if (played) return; // re-split after a resize: leave the text in place
              tween = gsap.from(chars ? self.chars : self.lines, {
                yPercent: 110, duration: chars ? duration.image : duration.text, ease: ease.strong, stagger: chars ? stagger.tight : stagger.base,
                delay: wait, paused: !entered, onComplete: () => { played = true; },
              });
              return tween;
            },
          });
          splits.push(split);
          ScrollTrigger.create({trigger: el, start: 'top 92%', once: true, onEnter: () => { entered = true; tween?.play(); }});
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el => {
          const scrollTrigger = {trigger: el, start: 'top 92%', once: true};
          if (el.dataset.reveal === 'clip') {
            gsap.fromTo(el, {clipPath: 'inset(14% 6% 14% 6%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: duration.image, ease: ease.strong, delay: lead(el), scrollTrigger, clearProps: 'clipPath'});
            const media = el.querySelector('img');
            if (media) gsap.from(media, {scale: 1.14, duration: duration.image + 0.3, ease: ease.out, delay: lead(el), scrollTrigger});
          } else {
            gsap.from(el, {y: distance.md, opacity: 0, duration: duration.base, ease: ease.out, delay: lead(el), scrollTrigger, clearProps: 'transform,opacity'});
          }
        });

        gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach(el => {
          gsap.from(el.children, {y: distance.md, opacity: 0, duration: duration.base, ease: ease.out, stagger: stagger.loose, delay: lead(el), scrollTrigger: {trigger: el, start: 'top 88%', once: true}, clearProps: 'transform,opacity'});
        });

        gsap.utils.toArray<HTMLElement>('[data-inview]').forEach(el => {
          el.dataset.inview = 'false';
          ScrollTrigger.create({trigger: el, start: 'top 82%', once: true, onEnter: () => { el.dataset.inview = 'true'; }});
        });
      });

      return () => {
        ctx.revert();
        splits.forEach(split => split.revert());
        document.querySelectorAll<HTMLElement>('[data-inview]').forEach(el => { el.dataset.inview = ''; });
      };
    });

    mm.add(DESKTOP, () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el => {
          const amount = Number(el.dataset.parallax) || 8;
          gsap.fromTo(el, {yPercent: amount}, {yPercent: -amount, ease: 'none', scrollTrigger: {trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true}});
        });
      });
      return () => ctx.revert();
    });

    mm.add(FINE_POINTER, () => {
      const cleanups = Array.from(document.querySelectorAll<HTMLElement>('.magnetic')).map(el => {
        const x = gsap.quickTo(el, 'x', {duration: 0.4, ease: ease.out}), y = gsap.quickTo(el, 'y', {duration: 0.4, ease: ease.out});
        const move = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          x((event.clientX - rect.left - rect.width / 2) * 0.18);
          y((event.clientY - rect.top - rect.height / 2) * 0.24);
        };
        const leave = () => { x(0); y(0); };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); gsap.set(el, {clearProps: 'transform'}); };
      });
      return () => cleanups.forEach(fn => fn());
    });

    // Continuous CSS animation only runs while its section is on screen.
    const paused = new IntersectionObserver(entries => entries.forEach(entry => { (entry.target as HTMLElement).dataset.offscreen = String(!entry.isIntersecting); }), {rootMargin: '120px'});
    document.querySelectorAll('[data-pause-offscreen]').forEach(el => paused.observe(el));

    // Images reserve their space with width/height, so one debounced re-measure after fonts and load is enough.
    let timer: ReturnType<typeof setTimeout> | undefined, alive = true;
    const refresh = () => { clearTimeout(timer); timer = setTimeout(() => { if (alive) ScrollTrigger.refresh(); }, 200); };
    document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);

    return () => {
      alive = false;
      clearTimeout(timer);
      window.removeEventListener('load', refresh);
      paused.disconnect();
      mm.revert();
    };
  }, [pathname]);

  return null;
}
