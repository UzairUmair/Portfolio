import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';

export default function NotFound() {
  return <section className="not-found">
    <p className="case-eyebrow">404 / A SMALL DETOUR</p>
    <h1>Nothing here.<br /><em>Plenty to explore.</em></h1>
    <Link className="case-button" href="/work">Back to the work <ArrowUpRight size={17} /></Link>
  </section>;
}
