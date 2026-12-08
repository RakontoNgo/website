'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IContactInfos, ISocialMedia } from '../../../types';
import SocialMedia from './SocialMedia';

interface IProps {
  contactInfos: IContactInfos;
  socialMedia: ISocialMedia[];
}

const explore = [
  ['/ourhistory', 'Our story', 'Notre histoire'],
  ['/projects', 'Projects', 'Projets'],
  ['/festivals/echo', 'Ec(h)o Film Festival', 'Festival Ec(h)o'],
  ['/festivals/our-little-secret', 'Shhhh', 'Shhhh'],
  ['/offers', 'Opportunities', 'Opportunités'],
];
const involved = [
  ['/community', 'Community', 'Communauté'],
  ['/services', 'Collaborate', 'Collaborer'],
  ['/contact', 'Contact', 'Contact'],
];

export default function Footer({ contactInfos, socialMedia }: IProps) {
  const pathname = usePathname();
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const continuous = pathname === '/community' || pathname === '/festivals/our-little-secret' || pathname === '/services';
  return (
    <footer className={`w-full bg-primary text-background font-josefin ${continuous ? 'border-t border-background/25' : ''}`}>
      <div className="mx-auto max-w-content px-5 md:px-10 xl:px-12 pt-12 md:pt-20 pb-6">
        <p className="mb-5 text-xs uppercase tracking-widest text-[#febe10]">{fr ? 'Art · Éducation · Imaginaires' : 'Art · Education · Imagination'}</p>
        <h2 className="font-francoisOne uppercase text-[clamp(2.4rem,6.8vw,7rem)] leading-[0.95] tracking-tight max-w-5xl">
          {fr ? 'Et si les choses pouvaient être différentes' : 'What if things could be different'}<span className="text-[#febe10]">?</span>
        </h2>
        <p className="mt-5 text-lg md:text-xl">{fr ? 'Prenez part à quelque chose qui a du sens.' : 'Be part of something that matters.'}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/community" className="bg-[#febe10] text-[#184f39] px-5 py-3 font-bold transition-colors hover:bg-background">{fr ? 'Rejoindre la communauté' : 'Join the community'} ↗</Link>
          <Link href="/contact" className="border border-background px-5 py-3 font-bold transition-colors hover:bg-background hover:text-primary">{fr ? 'Nous contacter' : 'Get in touch'} ↗</Link>
        </div>
        <div className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-3 gap-8 border-t border-background/30 pt-8">
          {[{title:fr?'Explorer':'Explore',links:explore},{title:fr?'Participer':'Get involved',links:involved}].map(group => (
            <div key={group.title}>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#febe10]">{group.title}</h3>
              <ul className="space-y-2">{group.links.map(([href,en,french]) => <li key={href}><Link href={href} className="hover:text-[#febe10] transition-colors">{fr?french:en}</Link></li>)}</ul>
            </div>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#febe10]">{fr?'Nous trouver':'Find us'}</h3>
            <p>La Ferme Guilhembaqué</p><p>Laroin, France</p>
            <div className="mt-3 flex flex-col items-start gap-1">
              {contactInfos.email && <a className="break-all hover:text-[#febe10]" href={`mailto:${contactInfos.email}`}>{contactInfos.email}</a>}
              {contactInfos.phoneNumber && <a className="hover:text-[#febe10]" href={`tel:${contactInfos.phoneNumber}`}>{contactInfos.phoneNumber}</a>}
            </div>
            <div className="mt-5"><SocialMedia socialMedia={socialMedia} isFooter={false}/></div>
          </div>
        </div>
        <div className="mt-12 md:mt-16 mb-6">
          <Link href="/" aria-label="Rakonto — Home"><Image src="/logo/logo.svg" alt="RAKONTO" width={1200} height={240} sizes="100vw" className="block w-full h-auto brightness-0 invert"/></Link>
        </div>
        <div className="border-t border-background/30 pt-5 flex flex-wrap justify-between items-center gap-4 text-xs">
          <span>© {new Date().getFullYear()} Rakonto</span>
          <Link href="/legalNotices" className="hover:text-[#febe10]">{fr?'Mentions légales':'Legal notices'}</Link>
          <button type="button" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})} className="hover:text-[#febe10]">{fr?'Retour en haut':'Back to top'} ↑</button>
        </div>
      </div>
    </footer>
  );
}
