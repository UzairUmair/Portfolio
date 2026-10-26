"use client";

import {useEffect,useRef,useState, type CSSProperties} from 'react';
import Link from 'next/link';
import {ArrowUpRight, X, ArrowDown} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {site} from '@/data/site';
import {projects,graphics,archiveGraphics} from '@/data/projects';

gsap.registerPlugin(ScrollTrigger);
const services=[
 {title:'Branding & Visual Design',shape:'circle',colors:['#00cff6','#123ac8'],items:['Adobe Photoshop','Adobe Illustrator','Graphic design','Visual composition']},
 {title:'Web Design & Development',shape:'square',colors:['#00bf77','#00acd1'],items:['HTML5','CSS3','JavaScript','Responsive web design']},
 {title:'React & UI Engineering',shape:'triangle',colors:['#ff27ae','#ff6a28'],items:['React.js','Component architecture','Material UI','UI development']},
 {title:'Exploring the Full Stack',shape:'diamond',colors:['#ffed00','#ff6408'],items:['Currently learning','Node.js','Express.js','MongoDB']},
];
const toolkit=[
 ['react','React','#071c26'],['javascript','JavaScript','#f7df1e'],['firebase','Firebase','#fff3d6'],['html5','HTML5','#fff3eb'],['css3','CSS3','#e9f4ff'],['photoshop','Photoshop','#001e36'],['illustrator','Illustrator','#330000'],['nodejs','Node.js','#eef9e7'],['mongodb','MongoDB','#eff7ee'],['git','Git','#fff1e9'],['github','GitHub','#eee'],['vscode','VS Code','#edf7ff'],
];
function Orb({index}:{index:number}){return <svg className="service-orb" viewBox="0 0 300 300" aria-hidden="true"><defs><linearGradient id={`orb-${index}`} x1="0" y1="1" x2="1" y2="0"><stop stopColor={services[index].colors[0]}/><stop offset="1" stopColor={services[index].colors[1]}/></linearGradient><clipPath id={`clip-${index}`}><circle cx="150" cy="150" r="130"/></clipPath></defs><circle cx="150" cy="150" r="130" fill={`url(#orb-${index})`}/><g clipPath={`url(#clip-${index})`} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.3">{Array.from({length:13},(_,i)=><ellipse key={i} cx="150" cy="150" rx={22+i*9} ry="130" transform={`rotate(${i*12} 150 150)`}/>)}</g>{index===0?<circle cx="150" cy="150" r="36"/>:index===1?<rect x="114" y="114" width="72" height="72"/>:index===2?<path d="M150 107 192 181 108 181Z"/>:<path d="m150 100 41 50-41 50-41-50Z"/>}</svg>}
function Folder({className=''}:{className?:string}){return <div className={`floating-folder ${className}`} aria-hidden="true"><i/><b/></div>}

export default function Portfolio(){
 const root=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null);
 const [selected,setSelected]=useState<(typeof graphics)[number]|null>(null);
 const [filter,setFilter]=useState('Web Development');
 const [expanded,setExpanded]=useState<number|null>(null);
 const openArt=(art:(typeof graphics)[number])=>{setSelected(art);dialog.current?.showModal()};
 useEffect(()=>{
  const mm=gsap.matchMedia();let refreshFrame=0;
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const lenis=new Lenis({duration:1.45,wheelMultiplier:.75,smoothWheel:true,anchors:true,prevent:el=>Boolean(el.closest('dialog'))});
   const tick=(time:number)=>lenis.raf(time*1000);gsap.ticker.add(tick);lenis.on('scroll',ScrollTrigger.update);
   const ctx=gsap.context(()=>{
    gsap.from('.hero-word',{y:65,opacity:0,duration:1.3,ease:'power3.out'});
    gsap.from('.hero-person',{y:100,opacity:0,duration:1.5,ease:'power3.out',delay:.15});
    gsap.from('.hero-greeting',{y:25,opacity:0,duration:1,delay:.5});
    gsap.from('.flower',{opacity:0,duration:1.1,stagger:.08,ease:'power3.out'});
    gsap.to('.hero-word',{y:120,ease:'none',scrollTrigger:{trigger:'.portrait-hero',start:'top top',end:'bottom top',scrub:1}});
    // Three brisk turns through the hero, reversing naturally when scrolling back.
    // Keep rotation separate from the opacity entrance so the tweens never compete.
    gsap.utils.toArray<HTMLElement>('.flower').forEach((el,i)=>{
     const start=[-17,13,-12,20][i];
     gsap.fromTo(el,{rotation:start,y:0},{y:-(70+i*28),rotation:start+(i%2?1:-1)*(540+i*60),transformOrigin:'50% 50%',ease:'none',scrollTrigger:{trigger:'.portrait-hero',start:'top top',end:'bottom top',scrub:.65,invalidateOnRefresh:true}});
    });
    gsap.from('.intro-copy p',{opacity:.25,y:35,scrollTrigger:{trigger:'.intro-copy',start:'top 85%',end:'top 40%',scrub:1}});

    gsap.utils.toArray<HTMLElement>('.archive-art').forEach((el,i)=>gsap.fromTo(el,{y:80+i%2*90},{y:-110-i%3*65,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1+i*.1}}));
    gsap.utils.toArray<HTMLElement>('.floating-folder').forEach((el,i)=>gsap.to(el,{y:-180,rotation:i%2?-24:30,ease:'none',scrollTrigger:{trigger:'.visual-archive',start:'top bottom',end:'bottom top',scrub:1.5}}));
    gsap.utils.toArray<HTMLElement>('.tool-card').forEach((el,i)=>gsap.fromTo(el,{y:150+i%3*50,rotation:(i%2?1:-1)*35},{y:-80-i%3*55,rotation:(i%2?-1:1)*(8+i*2),ease:'none',scrollTrigger:{trigger:'.toolkit',start:'top bottom',end:'bottom top',scrub:1.1}}));
    gsap.fromTo('.beyond-heading',{xPercent:35},{xPercent:-18,ease:'none',scrollTrigger:{trigger:'.project-showcase',start:'top bottom',end:'top top',scrub:1}});
    gsap.from('.connect-section h2',{y:60,opacity:0,duration:1,scrollTrigger:{trigger:'.connect-section',start:'top 75%'}});
   },root);
   return()=>{ctx.revert();gsap.ticker.remove(tick);lenis.destroy()};
  });
  const refresh=()=>{cancelAnimationFrame(refreshFrame);refreshFrame=requestAnimationFrame(()=>ScrollTrigger.refresh())};
  document.fonts.ready.then(refresh);window.addEventListener('load',refresh);
  const imgs=Array.from(root.current?.querySelectorAll('img')??[]);imgs.forEach(img=>img.addEventListener('load',refresh));
  return()=>{mm.revert();cancelAnimationFrame(refreshFrame);window.removeEventListener('load',refresh);imgs.forEach(img=>img.removeEventListener('load',refresh))};
 },[]);
 useEffect(()=>{ScrollTrigger.refresh()},[filter,expanded]);
 return <div ref={root} className="new-portfolio">
  <section className="portrait-hero" aria-labelledby="hero-title">
   <h1 id="hero-title" className="hero-word">Uzair</h1>
   <div className="hero-greeting"><span>Hello I’m</span><strong>Uzair Umair</strong><p>I design with purpose.<br/>And bring it to life with code.</p></div>
   <img className="flower flower-one" src="/images/sunflower.png" alt="" width="400" height="400"/>
   <img className="flower flower-two" src="/images/sunflower.png" alt="" width="400" height="400"/>
   <div className="hero-person"><img src="/images/uzair-cutout.png" alt="Uzair Umair, creative front-end developer" width="1122" height="1402" fetchPriority="high"/></div>
   <img className="flower flower-three" src="/images/sunflower.png" alt="" width="400" height="400"/>
   <img className="flower flower-four" src="/images/sunflower.png" alt="" width="400" height="400"/>
   <span className="hero-location">CREATIVE DEVELOPER<br/>KARACHI, PAKISTAN</span>
   <a className="hero-scroll" href="#intro" aria-label="Scroll to introduction"><ArrowDown size={18}/></a>
  </section>
  <section id="intro" className="intro-copy"><p>I combine a designer’s eye with a developer’s mindset to build thoughtful digital experiences. From expressive visuals to responsive React interfaces, my work brings clarity, creativity, and a little personality to the web.</p><Link href="/about" className="round-link brown">More About Me <ArrowUpRight size={18}/></Link></section>
  <section className="services-section" id="expertise"><h2>What I can<br/>Help you with?</h2><div className="service-deck">{services.map((s,i)=><button key={s.title} className={`service-card service-${i} ${expanded===i?'expanded':''}`} style={{'--angle':`${[8,-8,8,-8][i]}deg`,'--color-a':s.colors[0],'--color-b':s.colors[1]} as CSSProperties} onClick={()=>setExpanded(expanded===i?null:i)} aria-expanded={expanded===i}><div className="service-face"><Orb index={i}/><div className="service-details">{s.items.map(x=><span key={x}>{x}</span>)}</div></div><h3>{s.title}</h3><span className="service-hint">{expanded===i?'Close skills −':'Explore skills +'}</span></button>)}</div></section>
  <section className="visual-archive" aria-labelledby="archive-title"><div className="archive-title-wrap"><h2 id="archive-title">Visual<br/>Archive</h2></div><div className="archive-collage">{archiveGraphics.map((art,i)=><button key={art.file} className={`archive-art art-${i}`} onClick={()=>openArt(art)} aria-label={`View ${art.title}`}><img src={art.file} alt={art.title} width={art.width} height={art.height} loading="lazy"/><span>{art.title}<ArrowUpRight size={19}/></span></button>)}<Folder className="folder-one"/><Folder className="folder-two"/><Folder className="folder-three"/></div></section>
  <section className="toolkit" aria-labelledby="toolkit-title"><h2 id="toolkit-title">My Creative<br/>Toolkit.</h2><p className="toolkit-caption">The tools behind the ideas.<br/>Design. Develop. Keep exploring.</p><div className="tool-cloud">{toolkit.map(([id,label,color],i)=><div className={`tool-card tool-${i}`} key={id} style={{'--tool-bg':color} as CSSProperties}><div><img src={`/icons/${id}.svg`} alt="" width="130" height="130" loading="lazy"/></div><span>{label}{['nodejs','mongodb'].includes(id)?' · Learning':''}</span></div>)}</div></section>
  <section className="project-showcase" id="projects"><h2 className="beyond-heading">Beyond the Visuals.</h2><div className="project-tabs" role="tablist" aria-label="Project categories">{['Web Development','Graphic Design','All Projects'].map(label=><button role="tab" aria-selected={filter===label} aria-controls="project-panel" id={`tab-${label.replaceAll(' ','-')}`} key={label} onClick={()=>setFilter(label)} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const labels=['Web Development','Graphic Design','All Projects'];const next=labels[(labels.indexOf(filter)+(e.key==='ArrowRight'?1:2))%3];setFilter(next);document.getElementById(`tab-${next.replaceAll(' ','-')}`)?.focus()}}} tabIndex={filter===label?0:-1}>{label}</button>)}</div><div id="project-panel" role="tabpanel" aria-labelledby={`tab-${filter.replaceAll(' ','-')}`} className="featured-grid">{filter!=='Graphic Design'&&projects.map(p=><Link className="featured-project" key={p.slug} href={`/work/${p.slug}`}><div><img src={p.cover} alt={`${p.title} interface`} width="1440" height="900" loading="lazy"/><span className="project-open"><ArrowUpRight/></span></div><span className="featured-label"><strong>{p.title}</strong><small>{p.category}</small></span></Link>)}{filter!=='Web Development'&&archiveGraphics.slice(0,6).map(art=><button key={art.file} className="featured-project graphic-project" onClick={()=>openArt(art)}><div><img src={art.file} alt={art.title} width={art.width} height={art.height} loading="lazy"/><span className="project-open"><ArrowUpRight/></span></div><span className="featured-label"><strong>{art.title.split(' — ')[0]}</strong><small>{art.type}</small></span></button>)}</div><Link href="/work" className="all-projects">View All Projects <ArrowUpRight size={21}/></Link></section>
  <section className="connect-section" id="connect"><h2>Great Things<br/>Begin Together.</h2><p>From creative collaborations to new opportunities,<br/>let’s make something meaningful happen.</p><a href={`mailto:${site.email}`} className="round-link">Let’s Connect <ArrowUpRight size={20}/></a><div className="contact-alternatives"><a href={site.whatsapp}>WhatsApp ↗</a><a href={site.linkedin}>LinkedIn ↗</a></div></section>
  <dialog ref={dialog} className="portfolio-dialog" aria-label={selected?.title??'Artwork preview'} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><button autoFocus className="dialog-close" onClick={()=>dialog.current?.close()} aria-label="Close artwork"><X/></button>{selected&&<><img src={selected.file} alt={selected.title}/><p>{selected.title}</p></>}</dialog>
 </div>
}
