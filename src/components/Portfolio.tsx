"use client";

import {useEffect, useRef, useState, type CSSProperties} from 'react';
import Link from 'next/link';
import {ArrowDown, ArrowRight, ArrowUpRight} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';
import {projects, graphics, archiveGraphics, thumb} from '@/data/projects';
import {site} from '@/data/site';
import {DESKTOP, FINE_POINTER, MOTION_OK, entranceDelay, motion} from '@/lib/motion';
import {useFilterSwap} from '@/lib/useFilterSwap';
import ArtViewer from '@/components/ArtViewer';
import Connect from '@/components/Connect';
import ProjectCard from '@/components/ProjectCard';

gsap.registerPlugin(ScrollTrigger, SplitText);

const services = [
  {title: 'Branding & Visual Design', colors: ['#00cff6', '#123ac8'], items: ['Adobe Photoshop', 'Adobe Illustrator', 'Graphic design', 'Visual composition']},
  {title: 'Web Design & Development', colors: ['#00bf77', '#00acd1'], items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive web design']},
  {title: 'React & UI Engineering', colors: ['#ff27ae', '#ff6a28'], items: ['React.js', 'Component architecture', 'Material UI', 'UI development']},
  {title: 'Exploring the Full Stack', colors: ['#ffed00', '#ff6408'], items: ['Currently learning', 'Node.js', 'Express.js', 'MongoDB']},
];
const toolkit = [
  ['react', 'React', '#071c26'], ['javascript', 'JavaScript', '#f7df1e'], ['firebase', 'Firebase', '#fff3d6'], ['html5', 'HTML5', '#fff3eb'], ['css3', 'CSS3', '#e9f4ff'], ['photoshop', 'Photoshop', '#001e36'],
  ['illustrator', 'Illustrator', '#330000'], ['nodejs', 'Node.js', '#eef9e7'], ['mongodb', 'MongoDB', '#eff7ee'], ['git', 'Git', '#fff1e9'], ['github', 'GitHub', '#eee'], ['vscode', 'VS Code', '#edf7ff'],
];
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
  const track = useRef<HTMLDivElement>(null), bar = useRef<HTMLElement>(null), count = useRef<HTMLSpanElement>(null);
  const [viewing, setViewing] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [filter, shown, selectFilter] = useFilterSwap<(typeof tabs)[number]>('Web Development', grid);
  const openArt = (file: string) => setViewing(graphics.findIndex(art => art.file === file));

  const setProgress = (progress: number) => {
    if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.04, progress)})`;
    if (count.current) count.current.textContent = String(Math.round(progress * (archiveGraphics.length - 1)) + 1).padStart(2, '0');
  };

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
        gsap.to('.hero-word', {y: 130, ease: 'none', scrollTrigger: {...exit, scrub: 0.8}});
        gsap.to('.hero-greeting, .hero-location', {y: -60, opacity: 0, ease: 'none', scrollTrigger: {...exit, end: '55% top', scrub: true}});
        // Rotation lives on its own tween so it never competes with the entrance.
        gsap.utils.toArray<HTMLElement>('.flower').forEach((el, i) => {
          const start = [-17, 13, -12, 20][i];
          gsap.fromTo(el, {rotation: start, y: 0}, {y: -(70 + i * 28), rotation: start + (i % 2 ? 1 : -1) * (300 + i * 40), transformOrigin: '50% 50%', ease: 'none', scrollTrigger: {...exit, scrub: 0.65, invalidateOnRefresh: true}});
        });

        // Introduction: words settle from a readable grey to full ink as the paragraph crosses the viewport.
        words = SplitText.create('.intro-copy p', {type: 'words', aria: 'none'});
        gsap.fromTo(words.words, {opacity: 0.7}, {opacity: 1, ease: 'none', stagger: 0.08, scrollTrigger: {trigger: '.intro-copy', start: 'top 82%', end: 'top 32%', scrub: 0.6}});

        gsap.utils.toArray<HTMLElement>('.tool-card').forEach((el, i) => gsap.fromTo(el, {y: 150 + i % 3 * 50, rotation: (i % 2 ? 1 : -1) * 35}, {y: -80 - i % 3 * 55, rotation: (i % 2 ? -1 : 1) * (8 + i * 2), ease: 'none', scrollTrigger: {trigger: '.toolkit', start: 'top bottom', end: 'bottom top', scrub: 1.1}}));
        gsap.fromTo('.beyond-heading', {xPercent: 35}, {xPercent: -18, ease: 'none', scrollTrigger: {trigger: '.project-showcase', start: 'top bottom', end: 'top top', scrub: 1}});
      }, root);
      return () => { ctx.revert(); words?.revert(); };
    });

    // Visual Archive: a pinned horizontal run on desktop. Elsewhere the track stays a native swipeable scroller.
    mm.add(DESKTOP, () => {
      const section = root.current!.querySelector<HTMLElement>('.visual-archive')!, rail = track.current!;
      const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth);
      section.dataset.pinned = 'true';
      rail.scrollLeft = 0;
      const ctx = gsap.context(() => {
        const timeline = gsap.timeline({
          defaults: {ease: 'none'},
          scrollTrigger: {trigger: '.archive-pin', start: 'top top', end: () => '+=' + distance(), pin: true, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: self => setProgress(self.progress)},
        });
        timeline.to(rail, {x: () => -distance()}, 0).to('.archive-title', {xPercent: -14}, 0).to('.archive-pin .floating-folder', {x: -260, rotation: '-=40', stagger: 0.04}, 0);
        // Keyboard focus moves the page to the matching point of the pinned run so focused artwork is visible.
        const onFocus = (event: FocusEvent) => {
          const card = (event.target as HTMLElement).closest<HTMLElement>('.archive-art, .archive-more'), trigger = timeline.scrollTrigger;
          if (!card || !trigger || !card.matches(':focus-visible')) return;
          const progress = gsap.utils.clamp(0, 1, (card.offsetLeft + card.offsetWidth / 2 - window.innerWidth / 2) / (distance() || 1));
          window.scrollTo({top: trigger.start + progress * (trigger.end - trigger.start)});
        };
        rail.addEventListener('focusin', onFocus);
        return () => rail.removeEventListener('focusin', onFocus);
      }, root);
      return () => { ctx.revert(); delete section.dataset.pinned; setProgress(0); };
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

  // Native scroller progress for touch and reduced-motion layouts.
  const onTrackScroll = () => {
    const rail = track.current;
    if (rail && rail.scrollWidth > rail.clientWidth) setProgress(rail.scrollLeft / (rail.scrollWidth - rail.clientWidth));
  };

  useEffect(() => { ScrollTrigger.refresh(); }, [expanded]);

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
      <div className="archive-pin">
        <h2 id="archive-title" className="archive-title">Visual<br />Archive</h2>
        <Folder className="folder-one" /><Folder className="folder-two" />
        <div className="archive-track" ref={track} onScroll={onTrackScroll} tabIndex={-1}>
          <div className="archive-lead"><p>A collection of personal projects and visual explorations.</p><span><span className="when-pinned">Scroll</span><span className="when-native">Swipe</span> to explore <ArrowRight size={16} /></span></div>
          {archiveGraphics.map(art => <button key={art.file} type="button" className="archive-art" style={{'--ratio': art.width / art.height} as CSSProperties} onClick={() => openArt(art.file)} aria-label={`View ${art.title}`} data-cursor="View">
            <img src={art.file} srcSet={`${thumb(art.file)} 640w, ${art.file} ${art.width}w`} sizes="(max-width: 1000px) 74vw, 46vw" alt="" width={art.width} height={art.height} loading="lazy" decoding="async" />
            <span>{art.title}<ArrowUpRight size={17} /></span>
          </button>)}
          <Link href="/work" className="archive-more">View the<br />full archive <ArrowUpRight size={22} /></Link>
        </div>
        <div className="archive-progress" aria-hidden="true"><span><span ref={count}>01</span> / {String(archiveGraphics.length).padStart(2, '0')}</span><div><i ref={bar} /></div></div>
      </div>
    </section>

    <section className="toolkit" aria-labelledby="toolkit-title" data-pause-offscreen>
      <h2 id="toolkit-title" data-split>My Creative<br />Toolkit.</h2>
      <p className="toolkit-caption" data-reveal>The tools behind the ideas.<br />Design. Develop. Keep exploring.</p>
      <div className="tool-cloud">{toolkit.map(([id, label, color], i) => <div className={`tool-card tool-${i}`} key={id} style={{'--tool-bg': color} as CSSProperties}><div><img src={`/icons/${id}.svg`} alt="" width="130" height="130" loading="lazy" /></div><span>{label}{['nodejs', 'mongodb'].includes(id) ? ' · Learning' : ''}</span></div>)}</div>
    </section>

    <section className="project-showcase" id="projects">
      <h2 className="beyond-heading">Beyond the Visuals.</h2>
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
        {shown !== 'Graphic Design' && projects.map(project => <ProjectCard key={project.slug} project={project} />)}
        {shown !== 'Web Development' && featuredGraphics.map(art => <button key={art.file} type="button" className="featured-project graphic-project" onClick={() => openArt(art.file)} data-cursor="View">
          <div><img src={art.file} srcSet={`${thumb(art.file)} 640w, ${art.file} ${art.width}w`} sizes="(max-width: 600px) 92vw, 40vw" alt={art.title} width={art.width} height={art.height} loading="lazy" decoding="async" /><span className="project-open" aria-hidden="true"><ArrowUpRight /></span></div>
          <span className="featured-label"><strong>{art.title.split(' — ')[0]}</strong><small>{art.type}</small></span>
        </button>)}
      </div>
      <div data-reveal><Link href="/work" className="all-projects">View All Projects <ArrowUpRight size={21} /></Link></div>
    </section>

    <Connect id="connect" lead={<>From creative collaborations to new opportunities,<br />let’s make something meaningful happen.</>}>
      <div className="contact-alternatives" data-reveal><a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
    </Connect>

    <ArtViewer items={graphics} index={viewing} onChange={setViewing} />
  </div>;
}
