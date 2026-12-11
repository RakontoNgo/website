import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { Dispatch, SetStateAction, useState } from 'react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { INavLinks, ISocialMedia } from '../../../types';
import SocialMedia from '../global/SocialMedia';
import LangButton from '../global/buttons/LangButton';

interface IProps {
  isOverlayOpen: boolean;
  setIsOverlayOpen: Dispatch<SetStateAction<boolean>>;
  navLinks: INavLinks[];
  socialMedia: ISocialMedia[];
}

function NavOverlay({
  isOverlayOpen,
  setIsOverlayOpen,
  navLinks,
  socialMedia,
}: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const pathname = usePathname();
  const fr = selectedLanguage === 'Fr';
  const journalLabel = fr ? 'Le journal' : 'Journal';
  const [storyOpen, setStoryOpen] = useState(false);
  const [artworksOpen, setArtworksOpen] = useState(false);
  const [festivalsOpen, setFestivalsOpen] = useState(false);
  const close = () => setIsOverlayOpen(false);
  const mainClass = 'rakonto-overlay-link font-francoisOne text-[clamp(1.7rem,7vw,2.7rem)] leading-tight';
  const chapters = [['vision','Our vision','Notre vision'],['approach','Our approach','Notre démarche'],['history','Our history','Notre histoire'],['impact','Our impact','Notre impact'],['team','Our team','Notre équipe'],['home','Our home','Notre maison']];
  const isCurrent = (link: string) => {
    const path = link.split(/[?#]/)[0].replace(/\/$/, '') || '/';
    return pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));
  };

  return (
    <>
      <div
        className={`fixed  top-0 z-50 bg-primary text-background overflow-y-auto p-4 md:p-10 h-full flex flex-col justify-between  right-0 w-full md:w-6/12 transform ${
          isOverlayOpen ? 'translate-x-0' : 'translate-x-full invisible'
        } ease-in-out duration-700`}
      >
        <div>
          <div className="w-full flex justify-end">
            <button type="button" aria-label={fr ? 'Fermer le menu' : 'Close menu'} onClick={close} className="flex h-11 w-11 items-center justify-center"><svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true"><path d="M5 3L23 21M23 3L5 21" stroke="currentColor" strokeWidth="2" /></svg></button>
          </div>
          <nav aria-label={fr ? 'Navigation principale' : 'Main navigation'} className="mt-6 flex flex-col">
            {navLinks.filter(item => item.nameEn !== 'Explore' && item.link !== '/community' && !/^(our values|nos valeurs)$/i.test(item.nameEn.trim())).map(item => {
              const story = /ourhistory/i.test(item.link);
              const label = fr ? item.nameFr : item.nameEn;
              if(item.link === '/gallery') return <div key={item.link} className="border-b border-background/30 py-3"><button type="button" aria-expanded={artworksOpen} onClick={()=>setArtworksOpen(!artworksOpen)} className="flex w-full items-center justify-between gap-3 text-left font-francoisOne text-[clamp(1.7rem,7vw,2.7rem)] leading-tight"><span className="rakonto-overlay-link text-left">{label}</span><span className="flex h-11 w-11 items-center justify-center text-3xl">{artworksOpen?'−':'+'}</span></button>{artworksOpen&&<div className="flex flex-col gap-3 py-4 pl-4 font-josefin text-lg"><Link href="/gallery" onClick={close}>{fr?'Œuvres sélectionnées':'Selected artworks'}</Link><Link href="/exhibitions" onClick={close}>{fr?'Expositions en ligne':'Online exhibitions'}</Link></div>}</div>;
              return <div key={item.link} className="border-b border-background/30 py-3">
                <div className="flex items-center justify-between gap-3">
                  <Link href={item.link} onClick={close} aria-current={isCurrent(item.link) ? 'page' : undefined} className={mainClass}>{/^\/articles\/?$/.test(item.link) ? journalLabel : label}</Link>
                  {story && <button type="button" aria-label={fr ? 'Rubriques de notre histoire' : 'Our story chapters'} aria-expanded={storyOpen} onClick={() => setStoryOpen(!storyOpen)} className="h-11 w-11 shrink-0 text-3xl">{storyOpen ? '−' : '+'}</button>}
                </div>
                {story && storyOpen && <div className="flex flex-col gap-3 py-4 pl-4 font-josefin text-lg">{chapters.map(chapter => <Link key={chapter[0]} href={`/ourhistory#${chapter[0]}`} onClick={close}>{fr ? chapter[2] : chapter[1]}</Link>)}</div>}
              </div>;
            })}
            <div className="border-b border-background/30 py-3">
              <button type="button" aria-expanded={festivalsOpen} onClick={() => setFestivalsOpen(!festivalsOpen)} className="flex w-full items-center justify-between gap-3 text-left font-francoisOne text-[clamp(1.7rem,7vw,2.7rem)] leading-tight"><span className="rakonto-overlay-link text-left">Festivals</span><span className="flex h-11 w-11 items-center justify-center text-3xl">{festivalsOpen ? '−' : '+'}</span></button>
              {festivalsOpen && <div className="flex flex-col gap-3 py-4 pl-4 font-josefin text-lg"><Link href="/festivals/echo" onClick={close}>Ec(h)o Film Festival</Link><Link href="/festivals/our-little-secret" onClick={close}>{fr ? 'Notre petit secret' : 'Our little secret'}</Link></div>}
            </div>
            {!navLinks.some(item => /^\/articles\/?$/.test(item.link)) && <Link href="/articles" onClick={close} className={`${mainClass} border-b border-background/30 py-3`}>{journalLabel}</Link>}
            <Link href="/community" onClick={close} className="mt-6 bg-background px-4 py-4 text-center font-josefin text-lg font-bold text-primary">{fr ? 'Rejoindre la communauté' : 'Join the community'}</Link>
          </nav>
        </div>

        <div className="mt-8 text-background flex flex-row items-center justify-between w-full">
          <LangButton />
          <SocialMedia socialMedia={socialMedia} isFooter={false} />
        </div>
      </div>

      {isOverlayOpen && (
        // eslint-disable-next-line jsx-a11y/control-has-associated-label
        <button
          type="button"
          onClick={() => setIsOverlayOpen(false)}
          className="h-screen w-full fixed z-10 left-0 top-0 opacity-[20%] bg-black  animate-backgroundOverlay"
        />
      )}
    </>
  );
}

export default NavOverlay;
