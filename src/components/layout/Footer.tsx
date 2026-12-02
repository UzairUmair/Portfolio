import Link from 'next/link';
import {site} from '@/data/site';

export default function Footer() {
  return <footer className="folio-footer">
    <div className="footer-columns" data-stagger>
      <p>Creative Mindset.<br />Digital Skillset.<br />Developer’s Vision.</p>
      <div><span>Quick Links</span><Link href="/">Home</Link><Link href="/work">Projects</Link><Link href="/about">About Me</Link></div>
      <div><span>Connect With Me</span><a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={`mailto:${site.email}`}>Email ↗</a></div>
    </div>
    <a href="#top" className="footer-name" aria-label="Back to top"><span data-split="chars" aria-hidden="true">Uzair</span></a>
    <div className="footer-bottom"><span>Crafted in Karachi, Pakistan</span><span>©{new Date().getFullYear()} Uzair Umair</span><span>All Rights Reserved</span></div>
  </footer>;
}
