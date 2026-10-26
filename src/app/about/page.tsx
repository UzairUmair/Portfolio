import AboutExperience from '@/components/AboutExperience';
import {JsonLd} from '@/components/ui/Elements';
import {metadata as meta,pageSchema} from '@/lib/seo';
export const metadata=meta('About Uzair Umair | Creative Front-End Developer','Meet Uzair Umair, a creative front-end and React developer in Karachi. Explore his design approach, development skills and learning journey.','/about');
export default function Page(){return <><JsonLd data={pageSchema('/about','About Uzair Umair','ProfilePage')}/><AboutExperience/></>}
