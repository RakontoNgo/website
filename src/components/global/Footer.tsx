'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IContactInfos, ISocialMedia } from '../../../types';
import SocialMedia from './SocialMedia';

interface FooterSettings {
  exploreEn?: string; exploreFr?: string; involvedEn?: string; involvedFr?: string;
  findEn?: string; findFr?: string; addressEn?: string; addressFr?: string;
  copyright?: string; legalEn?: string; legalFr?: string; topEn?: string; topFr?: string;
  exploreLinks?: { href: string; en: string; fr: string }[];
  involvedLinks?: { href: string; en: string; fr: string }[];
}

interface IProps {
  settings?: FooterSettings;
  contactInfos: IContactInfos;
  socialMedia: ISocialMedia[];
}

const explore = [
  ['/ourhistory', 'Our story', 'Notre histoire'],
  ['/projects', 'Projects', 'Projets'],
  ['/gallery', 'Selected artworks', 'Œuvres sélectionnées'],
  ['/exhibitions', 'Online exhibitions', 'Expositions en ligne'],
  ['/festivals/echo', 'Ec(h)o Film Festival', 'Festival Ec(h)o'],
  ['/festivals/our-little-secret', 'Shhhh', 'Shhhh'],
  ['/offers', 'Opportunities', 'Opportunités'],
  ['/articles', 'Journal', 'Le journal'],
];
const involved = [
  ['/community', 'Community', 'Communauté'],
  ['/services', 'Collaborate', 'Collaborer'],
  ['https://www.helloasso.com/associations/rakonto/adhesions/2026-rakonto-s-membership', 'Become a member', 'Devenir adhérent'],
  ['/make-a-donation', 'Make a donation', 'Faire un don'],
  ['/contact', 'Contact', 'Contact'],
];

function completeLinks(configured: FooterSettings['exploreLinks'], defaults: string[][]) {
  if (!configured?.length) return defaults;
  const items = configured.map(item => [item.href === '/become-member' ? 'https://www.helloasso.com/associations/rakonto/adhesions/2026-rakonto-s-membership' : item.href, item.en, item.fr]);
  return [...items, ...defaults.filter(([href]) => !items.some(([existing]) => existing === href))];
}

function socialRank(item: ISocialMedia) {
  const identity = `${item.name} ${item.link}`.toLowerCase();
  const index = ['instagram', 'linkedin', 'youtube', 'facebook'].findIndex(platform => identity.includes(platform));
  return index === -1 ? 4 : index;
}

export default function Footer({ contactInfos, socialMedia, settings }: IProps) {
  const pathname = usePathname();
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const exploreItems = completeLinks(settings?.exploreLinks, explore);
  const involvedItems = completeLinks(settings?.involvedLinks, involved);
  const galleryDark = pathname === '/gallery' || pathname.startsWith('/gallery/') || pathname === '/exhibitions' || pathname.startsWith('/exhibitions/');
  const continuous = pathname === '/articles' || pathname.startsWith('/articles/') || pathname === '/community' || pathname === '/festivals/our-little-secret' || pathname === '/services';
  return (
    <footer className={`w-full font-josefin ${galleryDark ? 'bg-[#111111] text-[#f4f1e8] border-t border-white/20' : 'bg-primary text-background'} ${continuous ? 'border-t border-background/25' : ''} ${pathname === '/' ? 'border-t-[6px] border-white' : ''}`}>
      <div className="mx-auto max-w-content px-5 md:px-10 xl:px-12 pt-8 md:pt-12 pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-2 lg:col-span-1"><Link href="/" aria-label={fr ? "Accueil Rakonto" : "Rakonto home"}><Image src="/logo/logo.svg" alt="Rakonto" width={160} height={40} className="w-36 md:w-40 h-auto brightness-0 invert" /></Link></div>
          {[{title:fr?(settings?.exploreFr ?? 'Explorer'):(settings?.exploreEn ?? 'Explore'),links:exploreItems},{title:fr?(settings?.involvedFr ?? 'Participer'):(settings?.involvedEn ?? 'Get involved'),links:involvedItems}].map(group => (
            <div key={group.title}>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#febe10]">{group.title}</h3>
              <ul className="space-y-2">{group.links.map(([href,en,french]) => <li key={href}><Link href={href} className="hover:text-[#febe10] transition-colors">{fr?french:en}</Link></li>)}</ul>
            </div>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#febe10]">{fr?(settings?.findFr ?? 'Nous trouver'):(settings?.findEn ?? 'Find us')}</h3>
            <p className="whitespace-pre-line">{(fr ? settings?.addressFr : settings?.addressEn) ?? 'La Ferme Guilhembaqué\nLaroin, France'}</p>
            <div className="mt-3 flex flex-col items-start gap-1">
              {contactInfos.email && <a className="break-all hover:text-[#febe10]" href={`mailto:${contactInfos.email}`}>{contactInfos.email}</a>}
              {contactInfos.phoneNumber && <a className="hover:text-[#febe10]" href={`tel:${contactInfos.phoneNumber}`}>{contactInfos.phoneNumber}</a>}
            </div>
            <div className="mt-5"><SocialMedia socialMedia={[...socialMedia].sort((a, b) => socialRank(a) - socialRank(b))} isFooter={false}/></div>
          </div>
        </div>
        <div className="mt-8 border-t border-background/30 pt-5 flex flex-wrap justify-between items-center gap-4 text-xs">
          <span>© {new Date().getFullYear()} {settings?.copyright ?? 'Rakonto'}</span>
          <Link href="/legalNotices" className="hover:text-[#febe10]">{fr?(settings?.legalFr ?? 'Mentions légales'):(settings?.legalEn ?? 'Legal notices')}</Link>
          <button type="button" onClick={() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }} className="hover:text-[#febe10]">{fr?(settings?.topFr ?? 'Retour en haut'):(settings?.topEn ?? 'Back to top')} ↑</button>
        </div>
      </div>
    </footer>
  );
}
