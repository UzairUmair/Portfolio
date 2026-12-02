"use client";
import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {projects, graphics, thumb} from '@/data/projects';
import {MOTION_OK} from '@/lib/motion';
import {useFilterSwap} from '@/lib/useFilterSwap';
import ArtViewer from '@/components/ArtViewer';
import ProjectCard from '@/components/ProjectCard';

gsap.registerPlugin(ScrollTrigger);

const filters = ['Poster & Visual Design', 'Branding & Print', 'Studio & Identity', 'Web Development', 'All Projects'] as const;
type Filter = (typeof filters)[number];
const slug = (filter: string) => filter.toLowerCase().replace(/[^a-z]+/g, '-');

export default function ProjectGallery() {
  const root = useRef<HTMLDivElement>(null), grid = useRef<HTMLDivElement>(null);
  const [viewing, setViewing] = useState<number | null>(null);
  const [filter, shown, selectFilter] = useFilterSwap<Filter>(filters[0], grid);

  // The chosen category lives in the URL so returning from a case study restores it.
  useEffect(() => {
    const saved = filters.find(f => slug(f) === new URLSearchParams(location.search).get('category'));
    if (saved) selectFilter(saved, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const choose = (next: Filter) => {
    selectFilter(next);
    history.replaceState(history.state, '', next === filters[0] ? location.pathname : `?category=${slug(next)}`);
  };

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.projects-hero .floating-folder').forEach((el, i) => {
          gsap.to(el, {y: -(65 + i * 25), rotation: (i % 2 ? 1 : -1) * 30, scrollTrigger: {trigger: '.projects-hero', start: 'top top', end: 'bottom top', scrub: 1}});
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const visible = shown === 'All Projects' ? graphics : graphics.filter(art => art.category === shown);
  const showWeb = shown === 'Web Development' || shown === 'All Projects';

  return <div className="projects-page" ref={root}>
    <section className="projects-hero" data-pause-offscreen>
      <h1 className="projects-title" data-split="chars">Projects</h1>
      {[0, 1, 2, 3].map(i => <div key={i} className={`floating-folder projects-folder-${i}`} aria-hidden="true"><i /><b /></div>)}
    </section>
    <section className="gallery-section" aria-label="Selected projects">
      <div className="gallery-filters" role="tablist" aria-label="Project categories" data-stagger>
        {filters.map((f, i) => <button key={f} type="button" id={`gallery-tab-${i}`} aria-controls="gallery-panel" role="tab" aria-selected={filter === f} tabIndex={filter === f ? 0 : -1} onClick={() => choose(f)}
          onKeyDown={event => {
            if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
            event.preventDefault();
            const next = (i + (event.key === 'ArrowRight' ? 1 : filters.length - 1)) % filters.length;
            choose(filters[next]);
            document.getElementById(`gallery-tab-${next}`)?.focus();
          }}>{f}</button>)}
      </div>
      <div id="gallery-panel" ref={grid} role="tabpanel" aria-labelledby={`gallery-tab-${filters.indexOf(filter)}`} className={`masonry-gallery ${shown === 'Web Development' ? 'web-gallery' : ''}`}>
        {showWeb && projects.map(project => <ProjectCard key={project.slug} project={project} className="masonry-web" sizes="(max-width: 600px) 92vw, 42vw" eager={shown === 'Web Development'} />)}
        {visible.map((art, i) => <button key={art.file} type="button" className="masonry-art" onClick={() => setViewing(graphics.indexOf(art))} aria-label={`View ${art.title}`} data-cursor="View">
          <img src={art.file} srcSet={`${thumb(art.file)} 640w, ${art.file} ${art.width}w`} sizes="(max-width: 600px) 46vw, 27vw" alt="" width={art.width} height={art.height} loading={i < 3 && !showWeb ? 'eager' : 'lazy'} fetchPriority={i === 0 && !showWeb ? 'high' : undefined} decoding="async" />
          <span>{art.title}<ArrowUpRight size={20} /></span>
        </button>)}
      </div>
      <p className="gallery-caption">A collection of personal projects and visual explorations.</p>
    </section>
    <ArtViewer items={graphics} index={viewing} onChange={setViewing} />
  </div>;
}
