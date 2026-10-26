import ProjectGallery from '@/components/ProjectGallery';
import {metadata as meta,pageSchema} from '@/lib/seo';
import {JsonLd} from '@/components/ui/Elements';
export const metadata=meta('Projects | Uzair Umair — Creative Developer','Explore CineVerse, FreelancerFlow and graphic design studies by Uzair Umair.','/work');
export default function Page(){return <><JsonLd data={pageSchema('/work','Selected work')}/><ProjectGallery/></>}
