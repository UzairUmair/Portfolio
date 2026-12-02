"use client";
import {useEffect, useLayoutEffect, useRef, useState, type CSSProperties} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {ArrowUpRight} from 'lucide-react';
import {site} from '@/data/site';

const links = [['/', 'Home'], ['/work', 'Projects'], ['/about', 'About Me']] as const;
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pill = useRef<HTMLElement>(null), indicator = useRef<HTMLSpanElement>(null);
  const toggle = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);
  const section = path === '/' ? '/' : '/' + path.split('/')[1];
  const contactHref = path === '/' ? '#connect' : '/contact';

  // Slide the highlight under the active link; it stays put on routes outside the main three.
  useIsoLayoutEffect(() => {
    const place = (animate = true) => {
      const active = pill.current?.querySelector<HTMLElement>('[data-active="true"]'), el = indicator.current;
      if (!el) return;
      el.style.transition = animate ? '' : 'none';
      el.style.opacity = active ? '1' : '0';
      if (active) { el.style.width = active.offsetWidth + 'px'; el.style.transform = `translateX(${active.offsetLeft}px)`; }
    };
    place();
    // Font swaps and resizes re-measure without animating, so the highlight never trails the link.
    const snap = () => place(false);
    document.fonts?.ready.then(snap);
    const observer = new ResizeObserver(snap);
    if (pill.current) observer.observe(pill.current);
    return () => observer.disconnect();
  }, [section]);

  // Hide while reading down the page, return as soon as the visitor scrolls up.
  useEffect(() => {
    let last = window.scrollY, frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (Math.abs(y - last) > 6) { setHidden(y > last && y > 220); last = y; }
        setScrolled(y > 40);
      });
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => { setOpen(false); setHidden(false); }, [path]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add('menu-open');
    const focusables = () => [toggle.current!, ...Array.from(panel.current?.querySelectorAll<HTMLElement>('a') ?? [])];
    panel.current?.querySelector<HTMLElement>('a')?.focus({preventScroll: true});
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); return; }
      if (event.key !== 'Tab') return;
      const items = focusables(), index = items.indexOf(document.activeElement as HTMLElement);
      const next = event.shiftKey ? (index <= 0 ? items.length - 1 : index - 1) : (index === items.length - 1 ? 0 : index + 1);
      event.preventDefault();
      items[next].focus();
    };
    const wide = matchMedia('(min-width: 761px)');
    const onWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => { root.classList.remove('menu-open'); document.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide); };
  }, [open]);

  return <header className="folio-header" data-hidden={hidden && !open} data-scrolled={scrolled} data-open={open}>
    <nav className="nav-pill" aria-label="Main navigation" ref={pill}>
      <span className="nav-indicator" ref={indicator} aria-hidden="true" />
      {links.map(([href, label]) => <Link key={href} href={href} className="nav-link" data-active={section === href} aria-current={path === href ? 'page' : undefined}><span className="nav-text"><span data-text={label}>{label}</span></span></Link>)}
      <Link className="connect-pill" href={contactHref}>Let’s Connect <ArrowUpRight size={17} /></Link>
    </nav>
    <div className="nav-mobile">
      <Link href="/" className="nav-brand" aria-label="Uzair Umair, home">Uzair Umair</Link>
      <button ref={toggle} type="button" className="nav-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(value => !value)}><i /><i /></button>
    </div>
    <div id="mobile-menu" className="mobile-menu" ref={panel} role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
      <nav aria-label="Mobile navigation">
        {[...links, [contactHref, 'Let’s Connect'] as const].map(([href, label], i) => <Link key={label} href={href} style={{'--i': i} as CSSProperties} aria-current={path === href ? 'page' : undefined} onClick={() => { if (href === path || href.startsWith('#')) setOpen(false); }}><span>{label}</span></Link>)}
      </nav>
      <div className="mobile-menu-foot">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <div><a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a></div>
        <span>{site.location}</span>
      </div>
    </div>
  </header>;
}
