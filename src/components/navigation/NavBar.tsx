'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import NavOverlay from './NavOverlay';
import { INavLinks, ISocialMedia } from '../../../types';
import LangButton from '../global/buttons/LangButton';
import LinkButton from '../global/buttons/LinkButton';

const storyChapters = [
  { id: 'vision', en: 'Our vision', fr: 'Notre vision' },
  { id: 'approach', en: 'Our approach', fr: 'Notre démarche' },
  { id: 'history', en: 'Our history', fr: 'Notre histoire' },
  { id: 'impact', en: 'Our impact', fr: 'Notre impact' },
  { id: 'team', en: 'Our team', fr: 'Notre équipe' },
  { id: 'home', en: 'Our home', fr: 'Notre maison' },
];

interface IProps {
  navLinks: INavLinks[];
  socialMedia: ISocialMedia[];
  desktopNavLinks: INavLinks[];
}

function NavBar({ navLinks, desktopNavLinks, socialMedia }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const pathname = usePathname();
  const galleryDark = pathname === '/gallery' || pathname.startsWith('/gallery/') || pathname === '/exhibitions' || pathname.startsWith('/exhibitions/');
  const previousGallery = useRef(galleryDark);
  const [lightTransition, setLightTransition] = useState(0);
  useEffect(() => {
    if (previousGallery.current === galleryDark) return;
    previousGallery.current = galleryDark;
    setLightTransition(value => value + 1);
  }, [galleryDark]);
  const isCurrent = (link: string) => {
    const path = link.split(/[?#]/)[0].replace(/\/$/, '') || '/';
    return pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));
  };
  const [overHero, setOverHero] = useState(false);
  useEffect(() => {
    const update = () => {
      let heroId = 'rakonto-home-hero';
      if (pathname === '/ourhistory') heroId = 'vision';
      if (pathname === '/services') heroId = 'rakonto-services-hero';
      const hero = document.getElementById(heroId);
      setOverHero(pathname === '/festivals/our-little-secret' || (pathname === '/community' || pathname === '/articles' || pathname.startsWith('/articles/')) || ((pathname === '/' || pathname === '/ourhistory' || pathname === '/services') && Boolean(hero && hero.getBoundingClientRect().bottom > 64)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const observer = new MutationObserver(update);
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-hero-preview'] });
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); observer.disconnect(); };
  }, [pathname]);
  const [festivalsOpen, setFestivalsOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [artworksOpen, setArtworksOpen] = useState(false);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);

  return (
    <div className={`rakonto-main-nav h-16 z-50 fixed top-0 w-full px-4 md:px-10 flex justify-between items-center transition-colors duration-300 ${overHero ? 'rakonto-nav-over-hero' : 'bg-background'} ${galleryDark ? 'rakonto-gallery-nav' : ''} ${((pathname === '/community' || pathname === '/articles' || pathname.startsWith('/articles/')) || pathname === '/festivals/our-little-secret' || (pathname === '/services' && overHero)) ? 'rakonto-community-nav' : ''} ${overHero && (pathname === '/services' || pathname === '/ourhistory' || (pathname === '/community' || pathname === '/articles' || pathname.startsWith('/articles/')) || pathname === '/festivals/our-little-secret') ? 'rakonto-nav-over-story' : ''}`}>
      {lightTransition > 0 && <div key={lightTransition} aria-hidden="true" className={galleryDark ? 'rakonto-lights-off' : 'rakonto-lights-on'} />}
      {/* LOGO */}
      <Link href="/">
        <Image
          src="/logo/logo2.svg"
          width={150}
          height={200}
          alt="RAKONTO"
          priority
        />
      </Link>

      {/* DESKTOP NAVBAR */}
      <div className="font-josefin  items-center  space-x-4 hidden xl:flex">

        {desktopNavLinks.map((item) => {
          const isStory = /ourhistory/i.test(item.link) || /^(our story|our history|about us)$/i.test(item.nameEn.trim());
          return (
          <div className="flex items-center gap-4" key={item.nameEn}>
            {item.nameEn === 'Explore' && <div className="relative" onMouseEnter={() => setFestivalsOpen(true)} onMouseLeave={() => setFestivalsOpen(false)}>
          <button type="button" aria-expanded={festivalsOpen} onClick={() => setFestivalsOpen(!festivalsOpen)} className="rakonto-nav-link">Festivals <span aria-hidden="true" className="ml-1 text-xs font-normal">{festivalsOpen ? '−' : '+'}</span></button>
          {festivalsOpen && <div className="absolute z-[100] top-full right-0 pt-1 min-w-[240px]"><div className="bg-background border border-primary/20 shadow-lg py-2">
            <Link href="/festivals/echo" onClick={() => setFestivalsOpen(false)} className="block px-4 py-3 text-primary hover:bg-apple-light">Ec(h)o Film Festival</Link>
            <Link href="/festivals/our-little-secret" onClick={() => setFestivalsOpen(false)} className="block px-4 py-3 text-primary hover:bg-apple-light">{selectedLanguage === 'Fr' ? 'Notre petit secret' : 'Our little secret'}</Link>
          </div></div>}
        </div>}
            {item.nameEn === 'Explore' && !desktopNavLinks.some(link => /^\/articles\/?$/.test(link.link)) && (
              <Link href="/articles" aria-current={isCurrent('/articles') ? 'page' : undefined} className="rakonto-nav-link">{selectedLanguage === 'Fr' ? 'Le journal' : 'Journal'}</Link>
            )}
            {item.nameEn !== 'Explore' && isStory && (
              <div className="relative group overflow-visible" onMouseEnter={() => setStoryOpen(true)} onMouseLeave={() => setStoryOpen(false)}>
                <div className="flex items-center gap-1">
                  <Link href="/ourhistory" aria-current={isCurrent('/ourhistory') ? 'page' : undefined} className="rakonto-nav-link" onClick={() => setStoryOpen(false)}>{selectedLanguage === 'Fr' ? item.nameFr : item.nameEn}</Link>
                  <button type="button" aria-label={selectedLanguage === 'Fr' ? 'Rubriques de notre histoire' : 'Our story chapters'} aria-expanded={storyOpen} onKeyDown={event => { if (event.key === 'Escape') setStoryOpen(false); }} onClick={() => setStoryOpen(!storyOpen)} className="text-primary px-1 py-2"><span aria-hidden="true" className="text-xs font-normal">{storyOpen ? '−' : '+'}</span></button>
                </div>
                {storyOpen && <div className="absolute z-[100] top-full left-0 pt-1 min-w-[220px]"><div className="bg-background border border-primary/20 shadow-lg py-2">{storyChapters.map((chapter, index) => <Link key={chapter.id} href={`/ourhistory#${chapter.id}`} onClick={() => setStoryOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-primary hover:bg-apple-light focus-visible:bg-apple-light"><span className="text-xs">0{index + 1}</span>{selectedLanguage === 'Fr' ? chapter.fr : chapter.en}</Link>)}</div></div>}
              </div>
            )}
            {item.link === '/gallery' && <div className="relative" onMouseEnter={() => setArtworksOpen(true)} onMouseLeave={() => setArtworksOpen(false)}>
              <button type="button" aria-expanded={artworksOpen} onClick={() => setArtworksOpen(!artworksOpen)} onKeyDown={event => { if (event.key === 'Escape') setArtworksOpen(false); }} className="rakonto-nav-link">{selectedLanguage === 'Fr' ? 'Œuvres' : 'Artworks'} <span className="text-xs">{artworksOpen ? '−' : '+'}</span></button>
              {artworksOpen && <div className="absolute z-[100] top-full left-0 pt-1 min-w-[230px]"><div className="bg-background border border-primary/20 shadow-lg py-2"><Link href="/gallery" onClick={() => setArtworksOpen(false)} className="block px-4 py-3 text-primary hover:bg-apple-light">{selectedLanguage === 'Fr' ? 'Œuvres sélectionnées' : 'Selected artworks'}</Link><Link href="/exhibitions" onClick={() => setArtworksOpen(false)} className="block px-4 py-3 text-primary hover:bg-apple-light">{selectedLanguage === 'Fr' ? 'Expositions en ligne' : 'Online exhibitions'}</Link></div></div>}
            </div>}
            {item.nameEn !== 'Explore' && !isStory && item.link !== '/gallery' && (
              <Link href={item.link} aria-current={isCurrent(item.link) ? 'page' : undefined} className="rakonto-nav-link">
                {selectedLanguage === 'Fr' ? (/^\/articles\/?$/.test(item.link) && 'Le journal' || item.nameFr) : (/^\/articles\/?$/.test(item.link) && 'Journal' || item.nameEn)}
              </Link>
            )}
          </div>
          );
        })}
        <LinkButton
          link="/community"
          textEn="Join the community"
          textFr="Rejoindre la communauté"
        />
        <LangButton />
      </div>

      {/* MOBILE BUTTON*/}
      <div className="flex xl:hidden items-center gap-3 text-primary">
        <div className="text-sm flex items-center">
          <LangButton />
        </div>
        <button
          onClick={() => setIsOverlayOpen(true)}
          aria-expanded={isOverlayOpen}
          aria-label={selectedLanguage === 'Fr' ? 'Ouvrir le menu' : 'Open menu'}
          className="rakonto-nav-link flex h-11 w-11 items-center justify-center"
          type="button"
        >
          <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true"><path d="M2 8H26M2 16H26" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
      </div>

      {/* OVERLAY MENU*/}
      <NavOverlay
        socialMedia={socialMedia}
        navLinks={desktopNavLinks.length ? desktopNavLinks : navLinks}
        isOverlayOpen={isOverlayOpen}
        setIsOverlayOpen={setIsOverlayOpen}
      />
    </div>
  );
}

export default NavBar;
