import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft, ArrowUpRight} from 'lucide-react';
import {projects} from '@/data/projects';
import {metadata as meta, origin, person} from '@/lib/seo';
import {JsonLd} from '@/components/ui/Elements';

type Params = {params: Promise<{slug: string}>};

export function generateStaticParams() { return projects.map(p => ({slug: p.slug})); }

export async function generateMetadata({params}: Params) {
  const {slug} = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) return {};
  return {...meta(project.title + ' | Uzair Umair', project.summary + ' ' + project.description, '/work/' + slug), ...(project.status === 'Concept' ? {robots: {index: false, follow: true}} : {})};
}

export default async function Page({params}: Params) {
  const {slug} = await params;
  const p = projects.find(project => project.slug === slug);
  if (!p) notFound();
  const index = projects.indexOf(p), next = projects[(index + 1) % projects.length];
  const url = origin ? origin + '/work/' + p.slug : undefined;
  const schema = {'@context': 'https://schema.org', '@graph': [
    person,
    {'@type': 'CreativeWork', name: p.title, description: p.description, creator: {'@id': person['@id']}, ...(url ? {url} : {})},
    ...(origin ? [{'@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: origin}, {'@type': 'ListItem', position: 2, name: 'Work', item: origin + '/work'}, {'@type': 'ListItem', position: 3, name: p.title, item: url}]}] : []),
  ]};

  return <article className="case-study">
    <JsonLd data={schema} />
    <header className="case-hero">
      <div className="case-topline" data-reveal><Link className="case-back" href="/work?category=web-development"><ArrowLeft size={15} /> ALL WORK</Link><span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span></div>
      <h1 data-split="chars">{p.title}<em>.</em></h1>
      <p className="case-summary" data-split>{p.summary}</p>
      <dl className="case-meta" data-stagger>
        <div><dt>Category</dt><dd>{p.category}</dd></div>
        <div><dt>Status</dt><dd>{p.status}</dd></div>
        <div><dt>Stack</dt><dd>{p.technologies.join(' · ')}</dd></div>
        {p.live && <div><dt>Live</dt><dd><a href={p.live} target="_blank" rel="noreferrer">{new URL(p.live).hostname} ↗</a></dd></div>}
      </dl>
    </header>

    <div className="case-cover" data-reveal="clip"><Image src={p.cover} width={1600} height={1100} alt={`${p.title} project presentation`} sizes="(max-width: 700px) 94vw, 92vw" priority /></div>

    <section className="case-section case-overview">
      <h2 data-split>The idea.</h2>
      <div>
        <p className="lead" data-reveal>{p.description}</p>
        <ul className="tech-list" data-stagger aria-label="Technologies">{p.technologies.map(t => <li key={t}>{t}</li>)}</ul>
        <div className="button-row" data-reveal>
          {p.live && <a className="case-button magnetic" href={p.live} target="_blank" rel="noreferrer">Visit live project <ArrowUpRight size={17} /></a>}
          {p.github && <a className="case-button secondary magnetic" href={p.github} target="_blank" rel="noreferrer">View source <ArrowUpRight size={17} /></a>}
        </div>
      </div>
    </section>

    <section className="case-section case-approach">
      <h2 data-split>Behind the interface.</h2>
      <ol data-stagger>{p.approach.map((a, i) => <li key={a.title}><span>0{i + 1}</span><h3>{a.title}</h3><p>{a.text}</p></li>)}</ol>
    </section>

    {p.gallery !== p.cover && <div className="case-detail" data-reveal="clip"><Image src={p.gallery} width={1600} height={1100} alt={`${p.title} alternate interface detail composition`} sizes="(max-width: 700px) 94vw, 86vw" /></div>}

    <nav className="case-next" aria-label="Next project">
      <p className="case-eyebrow" data-reveal>KEEP EXPLORING / NEXT PROJECT</p>
      <Link href={'/work/' + next.slug} data-cursor="View">
        <span className="case-next-title" data-split>{next.title}</span>
        <span className="case-next-thumb" aria-hidden="true"><Image src={next.cover} width={1600} height={1100} alt="" sizes="(max-width: 700px) 60vw, 24vw" /></span>
        <ArrowUpRight className="case-next-arrow" aria-hidden="true" />
      </Link>
    </nav>
  </article>;
}
