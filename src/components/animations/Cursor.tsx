"use client";
import {useEffect, useRef} from 'react';

/** Small follow cursor for precise pointers. Elements may opt into a label with data-cursor="View". */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(pointer:fine) and (hover:hover)').matches) return;
    const root = document.documentElement;
    const move = (event: PointerEvent) => {
      const el = dot.current;
      if (event.pointerType !== 'mouse' || !el) return;
      root.classList.add('custom-pointer');
      el.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
      const target = event.target as Element;
      const label = target.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';
      if (el.dataset.label !== label) { el.dataset.label = label; el.firstElementChild!.textContent = label; }
      el.dataset.interactive = String(Boolean(target.closest('a,button,summary')));
    };
    const hide = () => root.classList.remove('custom-pointer');
    const key = (event: KeyboardEvent) => { if (event.key === 'Tab') hide(); };
    window.addEventListener('pointermove', move, {passive: true});
    document.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    window.addEventListener('keydown', key);
    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      window.removeEventListener('keydown', key);
    };
  }, []);
  return <div ref={dot} className="folio-cursor" aria-hidden="true"><span /></div>;
}
