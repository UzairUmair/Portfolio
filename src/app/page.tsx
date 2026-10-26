import Portfolio from '@/components/Portfolio';
import {JsonLd} from '@/components/ui/Elements';
import {metadata as meta,origin,person} from '@/lib/seo';
import {site} from '@/data/site';
export const metadata=meta('Uzair Umair | Creative Developer & Designer',site.description,'/');
export default function Home(){return <><JsonLd data={{'@context':'https://schema.org','@graph':[person,{'@type':'WebSite',name:'Uzair Umair — Creative Portfolio',...(origin?{url:origin}:{}),author:{'@id':person['@id']}}]}}/><Portfolio/></>}
