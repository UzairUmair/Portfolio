"use client";
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {ArrowUpRight,X} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {projects,graphics} from '@/data/projects';
gsap.registerPlugin(ScrollTrigger);
const filters=['Poster & Visual Design','Branding & Print','Studio & Identity','Web Development','All Projects'];
export default function ProjectGallery(){
 const [filter,setFilter]=useState(filters[0]),[selected,setSelected]=useState<(typeof graphics)[number]|null>(null);
 const root=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{const ctx=gsap.context(()=>{gsap.from('.projects-title',{y:55,opacity:0,duration:1.2,ease:'power3.out'});gsap.utils.toArray<HTMLElement>('.projects-hero .floating-folder').forEach((el,i)=>{gsap.to(el,{y:-(65+i*25),rotation:(i%2?1:-1)*30,scrollTrigger:{trigger:'.projects-hero',start:'top top',end:'bottom top',scrub:1}})});},root);return()=>ctx.revert()});return()=>mm.revert()},[]);
 const visibleGraphics=filter==='All Projects'?graphics:graphics.filter(art=>art.category===filter);
 useEffect(()=>{ScrollTrigger.refresh()},[filter]);
 return <div className="projects-page" ref={root}><section className="projects-hero"><h1 className="projects-title">Projects</h1>{[0,1,2,3].map(i=><div key={i} className={`floating-folder projects-folder-${i}`} aria-hidden="true"><i/><b/></div>)}</section><section className="gallery-section" aria-label="Selected projects"><div className="gallery-filters" role="tablist" aria-label="Project categories">{filters.map((f,i)=><button key={f} id={`gallery-tab-${i}`} aria-controls="gallery-panel" role="tab" aria-selected={filter===f} tabIndex={filter===f?0:-1} onClick={()=>setFilter(f)} onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:filters.length-1))%filters.length;setFilter(filters[n]);document.getElementById(`gallery-tab-${n}`)?.focus()}}}>{f}</button>)}</div><div id="gallery-panel" role="tabpanel" aria-labelledby={`gallery-tab-${filters.indexOf(filter)}`} className={`masonry-gallery ${filter==='Web Development'?'web-gallery':''}`}>{visibleGraphics.map(art=><button key={art.file} className="masonry-art" onClick={()=>{setSelected(art);dialog.current?.showModal()}} aria-label={`View ${art.title}`}><img src={art.file} alt={art.title} width={art.width} height={art.height} loading="lazy"/><span>{art.title}<ArrowUpRight size={20}/></span></button>)}{(filter==='Web Development'||filter==='All Projects')&&projects.map(p=><Link className="masonry-art web-art" key={p.slug} href={`/work/${p.slug}`}><img src={p.cover} alt={`${p.title} interface`} width="1440" height="900"/><span>{p.title}<ArrowUpRight size={20}/></span></Link>)}</div><p className="gallery-caption">A collection of personal projects and visual explorations.</p></section><dialog ref={dialog} className="portfolio-dialog" aria-label={selected?.title??'Artwork preview'} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><button autoFocus className="dialog-close" aria-label="Close artwork" onClick={()=>dialog.current?.close()}><X/></button>{selected&&<><img src={selected.file} alt={selected.title}/><p>{selected.title}</p></>}</dialog></div>
}
