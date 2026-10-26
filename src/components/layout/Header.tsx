"use client";
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {ArrowUpRight} from 'lucide-react';
export default function Header(){const path=usePathname();return <header className="folio-header"><nav aria-label="Main navigation"><Link href="/" aria-current={path==='/'?'page':undefined}>Home</Link><Link href="/work" aria-current={path==='/work'?'page':undefined}>Projects</Link><Link href="/about" aria-current={path==='/about'?'page':undefined}>About Me</Link><Link className="connect-pill" href={path==='/'?'#connect':'/contact'}>Let’s Connect <ArrowUpRight size={17}/></Link></nav></header>}
