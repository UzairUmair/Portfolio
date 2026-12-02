import type {Metadata, Viewport} from 'next';
import localFont from 'next/font/local';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Motion from '@/components/animations/Motion';
import RouteTransition from '@/components/animations/RouteTransition';
import Cursor from '@/components/animations/Cursor';
import '@/styles/global.css';
import '@/styles/portfolio.css';
import '@/styles/v2.css';

const sans = localFont({src: '../../fonts/manrope.woff2', variable: '--font-sans', display: 'swap'});
const serif = localFont({src: '../../fonts/serif.woff2', variable: '--font-serif', display: 'swap', preload: false});

export const metadata: Metadata = {
  verification: {google: process.env.GOOGLE_SITE_VERIFICATION || undefined, other: process.env.BING_SITE_VERIFICATION ? {'msvalidate.01': process.env.BING_SITE_VERIFICATION} : undefined},
  icons: {icon: '/icon.svg'},
};
export const viewport: Viewport = {width: 'device-width', initialScale: 1, viewportFit: 'cover'};

// Runs before first paint: the branded intro plays once per session, later loads get a short curtain.
const introScript = `(function(){try{var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var seen=sessionStorage.getItem('uu-intro');sessionStorage.setItem('uu-intro','1');var c=seen?'intro-quick':'intro-playing';d.classList.add(c);setTimeout(function(){d.classList.remove(c)},seen?1100:2100)}catch(e){}})()`;

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
    <body id="top">
      <script dangerouslySetInnerHTML={{__html: introScript}} />
      <div className="site-intro" aria-hidden="true"><p><span>Uzair</span> <span>Umair</span></p><i /></div>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <RouteTransition />
      <Motion />
      <Cursor />
    </body>
  </html>;
}
