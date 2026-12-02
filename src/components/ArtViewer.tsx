"use client";
import {useEffect, useRef} from 'react';
import {ArrowLeft, ArrowRight, X} from 'lucide-react';
import type {Graphic} from '@/data/projects';

/**
 * Artwork lightbox on a native <dialog>, which provides the focus trap, Escape handling and
 * focus restoration. Adds previous/next via buttons, arrow keys and horizontal swipes.
 */
export default function ArtViewer({items, index, onChange}: {items: Graphic[]; index: number | null; onChange: (index: number | null) => void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | null>(null);
  const art = index === null ? null : items[index];
  const step = (by: number) => { if (index !== null) onChange((index + by + items.length) % items.length); };

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (art && !el.open) el.showModal();
    if (!art && el.open) el.close();
  }, [art]);

  return <dialog ref={dialog} className="portfolio-dialog" aria-label={art?.title ?? 'Artwork preview'}
    onClose={() => onChange(null)}
    onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
    onKeyDown={event => { if (event.key === 'ArrowRight') step(1); if (event.key === 'ArrowLeft') step(-1); }}
    onPointerDown={event => { swipe.current = event.pointerType === 'mouse' ? null : event.clientX; }}
    onPointerUp={event => { const start = swipe.current; swipe.current = null; if (start !== null && Math.abs(event.clientX - start) > 48) step(event.clientX < start ? 1 : -1); }}>
    <button autoFocus type="button" className="dialog-close" onClick={() => dialog.current?.close()} aria-label="Close artwork"><X /></button>
    {art && <>
      <img key={art.file} src={art.file} alt={art.title} width={art.width} height={art.height} />
      <div className="dialog-bar">
        <button type="button" onClick={() => step(-1)} aria-label="Previous artwork"><ArrowLeft size={18} /></button>
        <p aria-live="polite"><span>{art.title}</span><small>{index! + 1} / {items.length}</small></p>
        <button type="button" onClick={() => step(1)} aria-label="Next artwork"><ArrowRight size={18} /></button>
      </div>
    </>}
  </dialog>;
}
