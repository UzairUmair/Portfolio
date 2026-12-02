"use client";

import {useEffect, useLayoutEffect, useRef, useState, type CSSProperties} from 'react';
import Link from 'next/link';
import {ArrowDown, ArrowUpRight} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';
import {Flip} from 'gsap/Flip';
import {projects, graphics, archiveGraphics, thumb} from '@/data/projects';
import {site} from '@/data/site';
import {DESKTOP, FINE_POINTER, MOTION_OK, WIDE, entranceDelay, motion, prefersReducedMotion} from '@/lib/motion';
import ArtViewer from '@/components/ArtViewer';
import Connect from '@/components/Connect';
import ProjectCard from '@/components/ProjectCard';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const services = [
  {title: 'Branding & Visual Design', colors: ['#00cff6', '#123ac8'], items: ['Adobe Photoshop', 'Adobe Illustrator', 'Graphic design', 'Visual composition']},
  {title: 'Web Design & Development', colors: ['#00bf77', '#00acd1'], items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive web design']},
  {title: 'React & UI Engineering', colors: ['#ff27ae', '#ff6a28'], items: ['React.js', 'Component architecture', 'Material UI', 'UI development']},
  {title: 'Exploring the Full Stack', colors: ['#ffed00', '#ff6408'], items: ['Currently learning', 'Node.js', 'Express.js', 'MongoDB']},
];
const toolkit = [
  ['react', 'React', '#071c26'], ['javascript', 'JavaScript', '#f7df1e'], ['firebase', 'Firebase', '#fff3d6'], ['html5', 'HTML5', '#fff3eb'], ['css3', 'CSS3', '#e9f4ff'], ['photoshop', 'Photoshop', '#001e36'],
  ['illustrator', 'Illustrator', '#330000'], ['nodejs', 'Node.js', '#eef9e7'], ['mongodb', 'MongoDB', '#eff7ee'], ['git', 'Git', '#fff1e9'], ['github', 'GitHub', '#eee'], ['vscode', 'VS Code', '#edf7ff'],
] as const;
// Deterministic pile: left %, top % and resting rotation per card.
const pile = [[4, 7, -12], [23, 0, 8], [43, 9, -6], [62, 2, 13], [80, 11, -9], [12, 37, 10], [32, 31, -14], [52, 38, 7], [71, 33, -11], [8, 66, -7], [35, 63, 12], [60, 67, -10]];
// Visual Archive scatter: left vw, width vw, vertical pull vh, parallax travel px.
const scatter = [[9, 27, 0, 60], [60, 31, -30, 120], [36, 22, 8, 40], [5, 30, -6, 100], [64, 25, -38, 50], [28, 33, 6, 130], [8, 23, 2, 70], [56, 34, -32, 110]];
const tabs = ['Web Development', 'Graphic Design', 'All Projects'] as const;
const tabId = (label: string) => `tab-${label.replaceAll(' ', '-')}`;
const featuredGraphics = archiveGraphics.slice(0, 6);

function Orb({index}: {index: number}) {
  return <svg className="service-orb" viewBox="0 0 300 300" aria-hidden="true">
    <defs>
      <linearGradient id={`orb-${index}`} x1="0" y1="1" x2="1" y2="0"><stop stopColor={services[index].colors[0]} /><stop offset="1" stopColor={services[index].colors[1]} /></linearGradient>
      <clipPath id={`clip-${index}`}><circle cx="150" cy="150" r="130" /></clipPath>
    </defs>
    <circle cx="150" cy="150" r="130" fill={`url(#orb-${index})`} />
    <g clipPath={`url(#clip-${index})`} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.3">{Array.from({length: 13}, (_, i) => <ellipse key={i} cx="150" cy="150" rx={22 + i * 9} ry="130" transform={`rotate(${i * 12} 150 150)`} />)}</g>
    {index === 0 ? <circle cx="150" cy="150" r="36" /> : index === 1 ? <rect x="114" y="114" width="72" height="72" /> : index === 2 ? <path d="M150 107 192 181 108 181Z" /> : <path d="m150 100 41 50-41 50-41-50Z" />}
  </svg>;
}
function Folder({className = ''}: {className?: string}) {
  return <div className={`floating-folder ${className}`} aria-hidden="true"><i /><b /></div>;
}
const Flower = ({name}: {name: string}) => <img className={`flower flower-${name}`} src="/images/sunflower-520.webp" alt="" width="520" height="520" decoding="async" />;

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null), grid = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null), flipHeight = useRef(0);
  const [viewing, setViewing] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [filter, setFilter] = useState<(typeof tabs)[number]>('Web Development');
  const openArt = (file: string) => setViewing(graphics.findIndex(art => art.file === file));

  // Filtering keeps every card mounted and lets Flip move the survivors, so quick changes never strand a card mid-fade.
  const selectFilter = (label: (typeof tabs)[number]) => {
    if (label === filter) return;
    if (grid.current && !prefersReducedMotion()) { flipState.current = Flip.getState(grid.current.children); flipHeight.current = grid.current.offsetHeight; }
    setFilter(label);
  };
  useIsoLayoutEffect(() => {
    const state = flipState.current, el = grid.current;
    flipState.current = null;
    if (!state || !el) return;
    // Cards go absolute while they move; hold the taller of the two layouts so the next section never shows through.
    el.style.minHeight = `${Math.max(flipHeight.current, el.offsetHeight)}px`;
    Flip.from(state, {
      duration: 0.6, ease: motion.ease.out, absolute: true, stagger: 0.015,
      onEnter: els => gsap.fromTo(els, {opacity: 0, scale: 0.94}, {opacity: 1, scale: 1, duration: 0.5, ease: motion.ease.out, overwrite: true}),
      onLeave: els => gsap.to(els, {opacity: 0, scale: 0.94, duration: 0.3, ease: motion.ease.in, overwrite: true}),
      onComplete: () => { el.style.minHeight = ''; gsap.set(el.querySelectorAll(':scope > :not([data-off="true"])'), {clearProps: 'opacity,scale,transform'}); ScrollTrigger.refresh(); },
    });
  }, [filter]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const {ease, duration, stagger} = motion;

    mm.add(MOTION_OK, () => {
      let words: SplitText | undefined;
      const ctx = gsap.context(() => {
        // Hero entrance: one timeline so type, portrait, flowers and copy land as a single gesture.
        gsap.timeline({delay: entranceDelay(), defaults: {ease: ease.strong}})
          .from('.hero-word-inner', {yPercent: 108, duration: 1.25})
          .from('.hero-person img', {yPercent: 9, scale: 0.95, duration: 1.4, ease: ease.out}, 0.1)
          .from('.flower', {scale: 0.2, duration: 1.1, stagger: 0.09, ease: ease.out}, 0.35)
          .from('.hero-greeting > *', {y: 26, opacity: 0, duration: duration.base, stagger: 0.09, ease: ease.out}, 0.55)
          .from('.hero-location, .hero-scroll', {opacity: 0, duration: duration.base, stagger: 0.1, ease: 'none'}, 0.9);

        // Hero exit: the wordmark sinks behind the portrait while the copy fades away.
        const exit = {trigger: '.portrait-hero', start: 'top top', end: 'bottom top'};
        gsap.to('.hero-word', {y: 130, ease: 'none', scrollTrigger: {...exit, scrub: true}});
        gsap.to('.hero-greeting, .hero-location', {y: -60, opacity: 0, ease: 'none', scrollTrigger: {...exit, end: '55% top', scrub: true}});
        // Rotation lives on its own tween so it never competes with the entrance.
        gsap.utils.toArray<HTMLElement>('.flower').forEach((el, i) => {
          const start = [-17, 13, -12, 20][i];
          gsap.fromTo(el, {rotation: start, y: 0}, {y: -(70 + i * 28), rotation: start + (i % 2 ? 1 : -1) * (300 + i * 40), transformOrigin: '50% 50%', ease: 'none', scrollTrigger: {...exit, scrub: true}});
        });

        // Introduction: words settle from a readable grey to full ink as the paragraph crosses the viewport.
        words = SplitText.create('.intro-copy p', {type: 'words', aria: 'none'});
        gsap.fromTo(words.words, {opacity: 0.7}, {opacity: 1, ease: 'none', stagger: 0.08, scrollTrigger: {trigger: '.intro-copy', start: 'top 85%', end: 'top 40%', scrub: true}});

      }, root);
      return () => { ctx.revert(); words?.revert(); };
    });

    // Wide screens: toolkit cards settle into their pile and the projects heading slides in as its section arrives.
    mm.add(WIDE, () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.tool-card').forEach((el, i) => {
          const travel = 46 + (i % 3) * 34, spin = (i % 2 ? 1 : -1) * 14;
          gsap.fromTo(el, {y: travel, rotation: spin}, {y: -travel, rotation: -spin / 3, ease: 'none', scrollTrigger: {trigger: '.tool-cloud', start: 'top bottom', end: 'bottom top', scrub: true}});
        });
        gsap.fromTo('.beyond-heading', {x: () => window.innerWidth * 0.42}, {x: 0, ease: 'none', scrollTrigger: {trigger: '.project-showcase', start: 'top bottom', end: 'top 25%', scrub: true, invalidateOnRefresh: true}});
      }, root);
      return () => ctx.revert();
    });

    // Visual Archive: artwork drifts past the fixed title at different speeds. Touch layouts keep plain native scrolling.
    mm.add(DESKTOP, () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.archive-art').forEach((el, i) => {
          const travel = scatter[i % scatter.length][3];
          gsap.fromTo(el, {y: travel}, {y: -travel, ease: 'none', scrollTrigger: {trigger: el, start: 'top bottom', end: 'bottom top', scrub: true}});
        });
      }, root);
      return () => ctx.revert();
    });

    // Pointer depth in the hero: small, damped offsets per layer.
    mm.add(FINE_POINTER, () => {
      const hero = root.current!.querySelector<HTMLElement>('.portrait-hero')!;
      const layers = [['.hero-word-inner', -14], ['.hero-person img', 8], ['.flower-one', 20], ['.flower-two', -24], ['.flower-three', 34], ['.flower-four', -30]] as const;
      const movers = layers.map(([selector, depth]) => [gsap.quickTo(hero.querySelector(selector), 'x', {duration: 0.9, ease: ease.out}), depth] as const);
      const move = (event: PointerEvent) => { const ratio = event.clientX / window.innerWidth - 0.5; movers.forEach(([to, depth]) => to(ratio * depth)); };
      hero.addEventListener('pointermove', move, {passive: true});
      return () => hero.removeEventListener('pointermove', move);
    });

    return () => mm.revert();
  }, []);

  return <div ref={root} className="new-portfolio">
    <section className="portrait-hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-word"><span className="hero-word-inner">Uzair</span></h1>
      <div className="hero-greeting"><span>Hello I’m</span><strong>Uzair Umair</strong><p>I design with purpose.<br />And bring it to life with code.</p></div>
      <Flower name="one" /><Flower name="two" />
      <div className="hero-person"><img src="/images/uzair-cutout-1122.webp" srcSet="/images/uzair-cutout-640.webp 640w, /images/uzair-cutout-1122.webp 1122w" sizes="(max-width: 600px) 90vw, (max-width: 1000px) 66vw, 53vw" alt="Uzair Umair, creative front-end developer" width="1122" height="1402" fetchPriority="high" /></div>
      <Flower name="three" /><Flower name="four" />
      <span className="hero-location">CREATIVE DEVELOPER<br />KARACHI, PAKISTAN</span>
      <a className="hero-scroll" href="#intro" aria-label="Scroll to introduction"><ArrowDown size={18} /></a>
    </section>

    <section id="intro" className="intro-copy">
      <p>I combine a designer’s eye with a developer’s mindset to build thoughtful digital experiences. From expressive visuals to responsive React interfaces, my work brings clarity, creativity, and a little personality to the web.</p>
      <div data-reveal><Link href="/about" className="round-link brown magnetic">More About Me <ArrowUpRight size={18} /></Link></div>
    </section>

    <section className="services-section" id="expertise">
      <h2 data-split>What I can<br />Help you with?</h2>
      <div className="service-deck" data-inview="">
        {services.map((service, i) => <article key={service.title} className={`service-card ${expanded === i ? 'expanded' : ''}`} style={{'--angle': `${[8, -8, 8, -8][i]}deg`, '--color-a': service.colors[0], '--color-b': service.colors[1], '--i': i} as CSSProperties}>
          <div className="service-face"><Orb index={i} /><ul className="service-details" id={`service-${i}`} aria-hidden={expanded !== i}>{service.items.map(item => <li key={item}>{item}</li>)}</ul></div>
          <h3><button type="button" className="service-toggle" aria-expanded={expanded === i} aria-controls={`service-${i}`} onClick={() => setExpanded(expanded === i ? null : i)}>{service.title}<span className="service-hint"><span>{expanded === i ? 'Close skills' : 'Explore skills'}</span><i aria-hidden="true" /></span></button></h3>
        </article>)}
      </div>
    </section>

    <section className="visual-archive" aria-labelledby="archive-title">
      <div className="archive-ghost" aria-hidden="true">Visual<br />Archive</div>
      <div className="archive-field">
        <div className="archive-lead"><h2 id="archive-title">Visual Archive</h2><p>A collection of personal projects and visual explorations.</p></div>
        <Folder className="folder-one" /><Folder className="folder-two" /><Folder className="folder-three" />
        {archiveGraphics.map((art, i) => {
          const [x, w, pull] = scatter[i % scatter.length];
          return <button key={art.file} type="button" className="archive-art" style={{'--ratio': art.width / art.height, '--x': x, '--w': w, '--pull': pull} as CSSProperties} onClick={() => openArt(art.file)} aria-label={`View ${art.title}`} data-cursor="View">
            <span className="archive-frame" data-reveal="clip"><img src={art.file} srcSet={`${thumb(art.file)} 640w, ${art.file} ${art.width}w`} sizes={`(max-width: 760px) 72vw, ${w}vw`} alt="" width={art.width} height={art.height} loading="lazy" decoding="async" /></span>
            <span className="archive-caption">{art.title}<ArrowUpRight size={16} /></span>
          </button>;
        })}
        <Link href="/work" className="archive-more">View the full archive <ArrowUpRight size={22} /></Link>
      </div>
    </section>

    <section className="toolkit" aria-labelledby="toolkit-title" data-pause-offscreen>
      <h2 id="toolkit-title" data-split>My Creative<br />Toolkit.</h2>
      <p className="toolkit-caption" data-reveal>The tools behind the ideas.<br />Design. Develop. Keep exploring.</p>
      <div className="tool-cloud">{toolkit.map(([id, label, color], i) => <div className="tool-card" key={id} style={{'--tool-bg': color, '--x': pile[i][0], '--y': pile[i][1], '--r': `${pile[i][2]}deg`} as CSSProperties}><div><img src={`/icons/${id}.svg`} alt="" width="130" height="130" loading="lazy" decoding="async" /></div><span>{label}{id === 'nodejs' || id === 'mongodb' ? ' · Learning' : ''}</span></div>)}</div>
    </section>

    <section className="project-showcase" id="projects">
      <h2 className="beyond-heading">Beyond the <span>Visuals.</span></h2>
      <div className="project-tabs" role="tablist" aria-label="Project categories">
        {tabs.map((label, i) => <button role="tab" type="button" aria-selected={filter === label} aria-controls="project-panel" id={tabId(label)} key={label} tabIndex={filter === label ? 0 : -1} onClick={() => selectFilter(label)}
          onKeyDown={event => {
            if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
            event.preventDefault();
            const next = tabs[(i + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
            selectFilter(next);
            document.getElementById(tabId(next))?.focus();
          }}>{label}</button>)}
      </div>
      <div id="project-panel" ref={grid} role="tabpanel" aria-labelledby={tabId(filter)} className="featured-grid">
        {projects.map(project => <ProjectCard key={project.slug} project={project} off={filter === 'Graphic Design'} />)}
        {featuredGraphics.map(art => <button key={art.file} type="button" className="featured-project graphic-project" data-off={filter === 'Web Development'} onClick={() => openArt(art.file)} data-cursor="View">
          <div><img src={art.file} srcSet={`${thumb(art.file)} 640w, ${art.file} ${art.width}w`} sizes="(max-width: 600px) 92vw, 40vw" alt={art.title} width={art.width} height={art.height} loading="lazy" decoding="async" /><span className="project-open" aria-hidden="true"><ArrowUpRight /></span></div>
          <span className="featured-label"><strong>{art.title.split(' — ')[0]}</strong><small>{art.type}</small></span>
        </button>)}
      </div>
      <div data-reveal><Link href="/work" className="all-projects magnetic">View All Projects <ArrowUpRight size={21} /></Link></div>
    </section>

    <Connect id="connect" lead={<>From creative collaborations to new opportunities,<br />let’s make something meaningful happen.</>}>
      <div className="contact-alternatives" data-reveal><a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
    </Connect>

    <ArtViewer items={graphics} index={viewing} onChange={setViewing} />
  </div>;
}
