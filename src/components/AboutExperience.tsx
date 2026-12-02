"use client";
import {useEffect, useRef} from 'react';
import {ArrowDown, ArrowUpRight} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {site} from '@/data/site';
import {DESKTOP, MOTION_OK, entranceDelay, motion} from '@/lib/motion';
import Connect from '@/components/Connect';

gsap.registerPlugin(ScrollTrigger);

const practiceRows = [
  [['photoshop', 'Photoshop'], ['illustrator', 'Illustrator'], ['react', 'React'], ['javascript', 'JavaScript'], ['html5', 'HTML5'], ['css3', 'CSS3']],
  [['firebase', 'Firebase'], ['git', 'Git'], ['github', 'GitHub'], ['vscode', 'VS Code'], ['nodejs', 'Node.js · Learning'], ['mongodb', 'MongoDB · Learning']],
];

function PracticeMarquee() {
  return <section className="practice-section" aria-labelledby="practice-heading" data-pause-offscreen>
    <h2 id="practice-heading">Learned with Purpose,<br />Built with <span>Practice<svg viewBox="0 0 270 110" aria-hidden="true"><path pathLength="1" d="M176 15C117-4 20 12 10 52C-4 99 111 107 190 96C260 87 282 49 242 27C210 10 143 4 87 17" /></svg></span></h2>
    <div className="practice-marquees">
      {practiceRows.map((row, index) => <div className={`practice-row practice-row-${index}`} key={index}>
        <div className="practice-track">
          {[0, 1, 2, 3].map(copy => <div className="practice-group" aria-hidden={copy > 0 ? true : undefined} key={copy}>
            {row.map(([icon, label]) => <div className={`practice-tile practice-${icon}`} key={icon}><img src={`/icons/${icon}.svg`} width="100" height="100" alt={copy === 0 ? label : ''} loading="lazy" /></div>)}
          </div>)}
        </div>
      </div>)}
    </div>
  </section>;
}

export default function AboutExperience() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const ctx = gsap.context(() => {
        gsap.from('.about-tag', {scale: 0.6, opacity: 0, duration: motion.duration.base, ease: motion.ease.strong, delay: entranceDelay() + 0.55});
        gsap.to('.about-opening', {backgroundColor: '#ebebeb', ease: 'none', scrollTrigger: {trigger: '.about-opening', start: 'top top', end: 'bottom 20%', scrub: true}});
        gsap.to('.about-name', {yPercent: 22, ease: 'none', scrollTrigger: {trigger: '.about-opening', start: 'top top', end: 'bottom top', scrub: true}});
        gsap.from('.practice-section path', {strokeDashoffset: 1, duration: 1.6, ease: 'power2.out', scrollTrigger: {trigger: '.practice-section', start: 'top 65%', toggleActions: 'play none none reverse'}});
        // The journey line draws itself as the four stages are read.
        gsap.from('.journey-line', {scaleY: 0, ease: 'none', scrollTrigger: {trigger: '.journey-steps', start: 'top 78%', end: 'bottom 62%', scrub: 0.4}});
        gsap.utils.toArray<HTMLElement>('.journey-steps li').forEach(el => gsap.from(el, {opacity: 0.25, x: 14, duration: motion.duration.base, ease: motion.ease.out, scrollTrigger: {trigger: el, start: 'top 80%', toggleActions: 'play none none reverse'}}));
      }, root);
      return () => ctx.revert();
    });
    mm.add(DESKTOP, () => {
      const ctx = gsap.context(() => {
        gsap.from('.about-center-image', {y: 110, scale: 0.92, ease: 'none', scrollTrigger: {trigger: '.about-story', start: 'top 95%', end: 'top 25%', scrub: 0.8}});
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return <div className="about-experience" ref={root}>
    <section className="about-opening">
      <div className="about-name-wrap">
        <a href="#my-story" className="about-tag">About Me<ArrowDown /></a>
        <h1 className="about-name" data-split="chars">Uzair</h1>
      </div>
    </section>
    <section className="about-story" id="my-story">
      <div className="about-watermark" aria-hidden="true">Uzair</div>
      <div className="story-grid">
        <aside className="story-left">
          <div className="story-block story-hello" data-reveal><h2><small>Hello, I’m</small>Uzair Umair</h2><p>I design with purpose.<br />And bring it to life with code.</p></div>
          <div className="story-block journey-card" data-reveal>
            <span className="story-eyebrow">MY JOURNEY</span>
            <h3>Always learning.<br />Always creating.</h3>
            <div className="journey-steps"><i className="journey-line" aria-hidden="true" /><ol>{site.journey.map(item => <li key={item.title}><h4>{item.title}</h4><p>{item.text}</p></li>)}</ol></div>
          </div>
          <div className="story-block" data-reveal><h3>Based in<br />Karachi.</h3><p>A creative front-end and React developer, building thoughtful experiences for the web.</p><a href={site.github} className="story-link" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={17} /></a></div>
        </aside>
        <div className="about-center"><img className="about-center-image" src="/images/uzair-about-1122.webp" srcSet="/images/uzair-about-640.webp 640w, /images/uzair-about-1122.webp 1122w" sizes="(max-width: 600px) 80vw, 36vw" alt="AI-created portrait of Uzair Umair surrounded by sunflowers" width="1122" height="1402" /></div>
        <aside className="story-right">
          <div className="story-block" data-reveal><h2><small>My Approach</small>Design.</h2><p>Good design starts with a clear idea. I care about typography, composition, and the small details that help an interface feel natural.</p></div>
          <div className="story-block" data-reveal><h3>Refined<br />Through Code.</h3><p>I turn visual ideas into responsive websites and React interfaces, with reusable components and thoughtful interactions.</p></div>
          <div className="story-block" data-reveal><h3>Beyond<br />The Visual.</h3><p>Making something look good is only the beginning. I want the experience to feel clear, useful, and easy to explore.</p><p>I’m also learning Node.js, Express.js, and MongoDB to connect my front-end practice with the wider MERN stack.</p></div>
        </aside>
      </div>
    </section>
    <section className="about-skills">
      <span className="story-eyebrow">WHAT I BRING TO THE TABLE</span>
      <h2 data-split>A creative eye.<br />A practical toolkit.</h2>
      <div data-stagger>{site.skills.map(skill => <article key={skill.title}><h3>{skill.title}</h3><p>{skill.note}</p><ul>{skill.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
    </section>
    <PracticeMarquee />
    <Connect lead={<>Have an idea in mind?<br />Let’s bring it to life.</>} />
  </div>;
}
