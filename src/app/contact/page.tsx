import {site} from '@/data/site';
import {metadata as meta, pageSchema} from '@/lib/seo';
import {JsonLd} from '@/components/ui/Elements';
import Connect from '@/components/Connect';

export const metadata = meta('Contact Uzair Umair | Let’s create together', 'Get in touch with Uzair Umair in Karachi for front-end development, React interfaces and creative web projects.', '/contact');

export default function Page() {
  return <div className="dedicated-contact">
    <JsonLd data={pageSchema('/contact', 'Contact Uzair Umair')} />
    <Connect heading="h1" lead={<>From creative collaborations to new opportunities,<br />let’s make something meaningful happen.</>}>
      <div data-reveal>
        <a className="contact-address" href={`mailto:${site.email}`}>{site.email}</a>
        <div className="contact-alternatives"><a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a></div>
        <p className="contact-location">Karachi, Pakistan</p>
      </div>
    </Connect>
  </div>;
}
