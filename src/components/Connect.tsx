import {ArrowUpRight} from 'lucide-react';
import {site} from '@/data/site';

/** Shared closing call to action. `heading` picks the level so each page keeps a single h1. */
export default function Connect({heading: Heading = 'h2', id, lead, children}: {heading?: 'h1' | 'h2'; id?: string; lead: React.ReactNode; children?: React.ReactNode}) {
  return <section className="connect-section" id={id}>
    <Heading data-split>Great Things<br />Begin Together.</Heading>
    <p data-reveal>{lead}</p>
    <div data-reveal><a className="round-link magnetic" href={`mailto:${site.email}`}>Let’s Connect <ArrowUpRight size={20} /></a></div>
    {children}
  </section>;
}
