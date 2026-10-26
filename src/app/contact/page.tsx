import {ArrowUpRight} from 'lucide-react';
import {site} from '@/data/site';
import {metadata as meta,pageSchema} from '@/lib/seo';
import {JsonLd} from '@/components/ui/Elements';
export const metadata=meta('Contact Uzair Umair | Let’s create together','Get in touch with Uzair Umair in Karachi for front-end development, React interfaces and creative web projects.','/contact');
export default function Page(){return <div className="dedicated-contact"><JsonLd data={pageSchema('/contact','Contact Uzair Umair')}/><section className="connect-section"><h1>Great Things<br/>Begin Together.</h1><p>From creative collaborations to new opportunities,<br/>let’s make something meaningful happen.</p><a className="round-link" href={`mailto:${site.email}`}>Let’s Connect <ArrowUpRight size={20}/></a><a className="contact-address" href={`mailto:${site.email}`}>{site.email}</a><div className="contact-alternatives"><a href={site.whatsapp}>WhatsApp ↗</a><a href={site.linkedin}>LinkedIn ↗</a><a href={site.github}>GitHub ↗</a></div><p className="contact-location">Karachi, Pakistan</p></section></div>}
