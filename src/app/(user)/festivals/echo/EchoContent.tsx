'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { IOffer } from '../../../../../types';

const defaultChapters = [
  ['Les histoires qu’on raconte', 'The stories we tell', 'Quelles voix entend-on ? Quelles histoires restent à raconter ?', 'Whose voices do we hear? Which stories remain untold?'],
  ['La façon dont on regarde', 'The way we look', 'D’autres rythmes, d’autres temporalités, d’autres façons de filmer.', 'Different rhythms, temporalities and ways of filming.'],
  ['La manière dont on fait des films', 'The way we make films', 'Réutiliser, expérimenter, fabriquer à la main, produire avec moins.', 'Reuse, experiment, craft by hand and produce with less.'],
  ['Les futurs qu’on imagine', 'The futures we imagine', 'Des alternatives et des futurs désirables encore à inventer.', 'Alternatives and desirable futures yet to be imagined.'],
  ['Les liens qu’on crée', 'The connections we create', 'On pousse les tables, on installe un écran et on invite les voisins.', 'We move the tables, set up a screen and invite our neighbours.'],
];


const festivalPath = '/offers/festival-international-de-cinema-ec-h-o';
const labPath = '/offers/france-ecocinema-lab';

function Apply({ offer, path, label, closed }: { offer: IOffer | null; path: string; label: string; closed: string }) {
  if (offer && offer.PlacesAvailable - offer.placesOccupied <= 0) return <span className="echo-ticket">{closed}</span>;
  return <Link className="echo-ticket" href={offer?.googleFormLink || (offer ? `${path}/form` : path)}>{label} ↗</Link>;
}

type FestivalContent = {
  [key: string]: unknown;
  chapters?: { titleFr?: string; titleEn?: string; textFr?: string; textEn?: string }[];
  venuePhotos?: string[];
  labPhoto?: string;
  programmeFile?: string;
  partnerLogos?: { name: string; logo?: string; website?: string }[];
  instagram?: string;
  heroBackground?: string;
  heroCustomLogo?: string;
  heroLogoVersion?: string;
  heroTextColor?: string;
  heroOverlay?: number;
};

export default function EchoContent({ festival, homePhotos, content }: { festival: IOffer | null; homePhotos: string[]; content: FestivalContent | null }) {
  const [fr, setFr] = useState(true);
  const copy = (key: string, french: string, english: string): string => {
    const value = content?.[`${key}${fr ? 'Fr' : 'En'}`];
    if (typeof value === 'string' && value.trim()) return value;
    return fr ? french : english;
  };
  const chapters = defaultChapters.map((chapter, index) => {
    const item = content?.chapters?.[index];
    return [item?.titleFr || chapter[0], item?.titleEn || chapter[1], item?.textFr || chapter[2], item?.textEn || chapter[3]];
  });
  const reduced = useReducedMotion();
  const hero = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [navHeight, setNavHeight] = useState(0);
  const [overHero, setOverHero] = useState(true);
  const { scrollY } = useScroll();
  useEffect(() => {
    const element = nav.current;
    if (!element) return undefined;
    const measure = () => {
      setNavHeight(element.offsetHeight);
      setOverHero((hero.current?.getBoundingClientRect().bottom ?? 0) > element.getBoundingClientRect().bottom);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useMotionValueEvent(scrollY, 'change', () => {
    if (hero.current && nav.current) setOverHero(hero.current.getBoundingClientRect().bottom > nav.current.getBoundingClientRect().bottom);
  });
  const { scrollYProgress: heroProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const logoScale = useTransform(heroProgress, [0, 1], [1, 1.45]);
  const logoY = useTransform(heroProgress, [0, 1], [0, 120]);
  const story = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: story, offset: ['start start', 'end end'] });
  const film = useRef<HTMLElement>(null);
  const { scrollYProgress: filmProgress } = useScroll({ target: film, offset: ['start start', 'end end'] });
  const filmX = useTransform(filmProgress, [0, 1], ['0%', '-55%']);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', value => setActive(Math.min(4, Math.max(0, Math.round(value * 4)))));
  const heroColors: Record<string, string> = { yellow: '#f7eb78', green: '#283225', cream: '#f1e8d5' };
  const heroLogo = content?.heroCustomLogo || (content?.heroLogoVersion === 'green' ? '/echo/logo-green.webp' : '/echo/logo-yellow.webp');
  const transparentNav = Boolean(content?.heroBackground && overHero);
  const closed = fr ? 'Candidatures closes' : 'Applications closed';
  return (
    <main className="echo-world echo-paper w-full bg-[#283225] text-[#f7eb78]">
      <nav ref={nav} aria-label="Ec(h)o" style={{ backgroundColor: transparentNav ? "transparent" : "#283225", color: transparentNav ? heroColors[content?.heroTextColor || "yellow"] : "#f7eb78", borderColor: transparentNav ? "transparent" : undefined }} className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-current px-5 py-3 transition-colors duration-300 md:px-10">
        <Link href="/" className="text-xs">← Rakonto</Link>
        <a href="#echo-top" className="relative block h-10 w-24"><Image src={transparentNav && content?.heroTextColor === "green" ? "/echo/logo-green.webp" : "/echo/logo-yellow.webp"} alt="Ec(h)o Film Festival" fill sizes="96px" className="object-contain" /></a>
        <div className="flex flex-wrap gap-4 text-sm"><a href="#echo-manifesto">{fr ? 'Écocinéma' : 'Ecocinema'}</a><a href="#echo-home">{fr ? 'Le lieu' : 'The place'}</a><a href="#echo-programme">Programme</a><Link href={labPath}>Lab ↗</Link><Link href={festivalPath}>Infos ↗</Link></div>
        <button type="button" onClick={() => setFr(!fr)} className="border-b border-current text-sm">{fr ? 'EN' : 'FR'}</button>
        <Apply offer={festival} path={festivalPath} label={copy('submit', 'Soumettre un film', 'Submit a film')} closed={closed} />
      </nav>
      <section ref={hero} id="echo-top" style={{ color: heroColors[content?.heroTextColor || "yellow"], marginTop: -navHeight, paddingTop: navHeight + 48 }} className="relative isolate flex min-h-[85vh] flex-col justify-between overflow-hidden px-6 py-12 md:px-16">
        {content?.heroBackground && <div className="pointer-events-none absolute inset-0 -z-10"><Image src={content.heroBackground} alt="" fill priority sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-black" style={{ opacity: (content.heroOverlay ?? 0) / 100 }} /></div>}
        <div className="flex justify-between text-sm uppercase tracking-widest"><span>{copy('edition', 'Première édition', 'First edition')}</span><span>{copy('location', 'Laroin · France', 'Laroin · France')}</span></div>
        <motion.div style={{ scale: reduced ? 1 : logoScale, y: reduced ? 0 : logoY }} className="relative my-12">
          <h1 className="relative mx-auto h-[min(48vw,460px)] min-h-[180px] w-full max-w-6xl"><Image src={heroLogo} alt="Ec(h)o Film Festival" fill priority sizes="90vw" className="object-contain" /></h1>
        </motion.div>
        <div className="relative flex flex-wrap items-end justify-between gap-6"><div><p className="text-3xl md:text-6xl">{copy('dates', '03 — 07.03.2027', '03 — 07.03.2027')}</p><p className="mt-3">{copy('tagline', 'Entrée gratuite · Laroin, près de Pau', 'Free entry · Laroin, near Pau')}</p></div><Apply offer={festival} path={festivalPath} label={copy('submit', 'Soumettre un film', 'Submit a film')} closed={closed} /></div>
      </section>
      <section id="echo-manifesto" className="echo-paper relative bg-[#f7eb78] px-6 pb-24 pt-32 text-[#283225] md:px-16">
        <h2 className="echo-serif max-w-6xl text-5xl leading-[1.05] md:text-[8vw]">{copy('manifestoTitle', 'Un festival d’écocinéma, au-delà de ce qu’on raconte à l’écran.', 'An ecocinema festival that goes beyond what we tell on screen.')}</h2>
        <p className="ml-auto mt-12 max-w-2xl text-xl md:text-3xl">{copy('manifestoText', 'L’écocinéma interroge les histoires, les formes, les pratiques de création, les futurs imaginés et les liens que le cinéma tisse.', 'Ecocinema questions stories, forms, creative practices, imagined futures and the connections cinema creates.')}</p>
      </section>
      <section ref={story} className={reduced ? 'relative' : 'relative md:h-[350vh]'}>
        <div className={reduced ? 'px-6 py-16' : 'px-6 py-16 md:sticky md:top-24 md:flex md:h-[calc(100vh-6rem)] md:flex-col md:justify-center'}>
          <div className="hidden md:block">
            <p className="text-center uppercase tracking-widest">{copy('definitionTitle', 'Notre définition de l’écocinéma', 'Our definition of ecocinema')}</p>
            <div className="relative mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center">
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between">
                <svg viewBox="0 0 90 360" className="h-[85%] w-[9%] text-[#aa6028]" fill="none"><path d="M76 8 C 4 95, 4 265, 76 352 M86 8 C 14 95, 14 265, 86 352" stroke="currentColor" strokeWidth="5" /></svg>
                <svg viewBox="0 0 90 360" className="h-[85%] w-[9%] text-[#aa6028]" fill="none"><path d="M14 8 C 86 95, 86 265, 14 352 M4 8 C 76 95, 76 265, 4 352" stroke="currentColor" strokeWidth="5" /></svg>
              </div>
              <motion.div key={`text-${active}`} initial={reduced ? false : { opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-[65%] text-center"><p>0{active + 1} / 05</p><h3 className="echo-serif my-6 text-5xl md:text-7xl">{chapters[active][fr ? 0 : 1]}</h3><p className="text-xl">{chapters[active][fr ? 2 : 3]}</p></motion.div>
            </div>
            <div className="flex justify-center gap-3">{chapters.map((chapter, index) => <button key={chapter[1]} type="button" aria-label={chapter[fr ? 0 : 1]} aria-pressed={active === index} onClick={() => { setActive(index); if (!reduced && story.current) window.scrollTo({ top: story.current.getBoundingClientRect().top + window.scrollY + (story.current.offsetHeight - window.innerHeight) * index / 4 }); }} className={active === index ? 'h-4 w-4 rounded-full bg-[#f7eb78]' : 'h-4 w-4 rounded-full border border-current'} />)}</div>
          </div>
          <div className={reduced ? 'space-y-12 mt-12' : 'space-y-12 md:hidden'}>{chapters.map(chapter => <article key={chapter[1]}><h3 className="echo-serif text-4xl">{chapter[fr ? 0 : 1]}</h3><p className="mt-4 text-xl">{chapter[fr ? 2 : 3]}</p></article>)}</div>
        </div>
      </section>
      <section id="echo-home" className="echo-paper relative bg-[#f1e8d5] px-6 py-24 text-[#283225] md:px-16">
        <h2 className="echo-serif relative z-10 max-w-4xl text-5xl md:text-[8vw]">{copy('venueTitle', 'Un lieu. Pas simplement un décor.', 'A place. Not just a backdrop.')}</h2>
        <div className="relative mt-12 grid items-center gap-8 md:grid-cols-2">
          {(content?.venuePhotos?.length ? content.venuePhotos : homePhotos).slice(0, 3).map((src, index) => <motion.div key={src} initial={reduced ? false : { y: 70, rotate: index % 2 ? 5 : -4 }} whileInView={{ y: 0, rotate: index % 2 ? 2 : -2 }} viewport={{ once: true }} className="relative aspect-[4/3] border-8 border-[#f1e8d5] shadow-lg"><Image src={src} alt="La Ferme Guilhembaqué" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" /></motion.div>)}
          <div className="max-w-xl text-xl"><h3 className="mb-5 text-3xl">{copy('venueName', 'La Ferme Guilhembaqué', 'La Ferme Guilhembaqué')}</h3><p>{copy('venueText', 'Une ancienne ferme réhabilitée autour de la transition écologique, un espace de vie et d’expérimentation collective. Le festival s’inscrit dans cette démarche : faire du cinéma autrement, dans un lieu qui expérimente d’autres manières d’habiter et de créer ensemble.', 'A former farm transformed around ecological transition, a space for collective life and experimentation. The festival extends this approach: making cinema differently in a place exploring other ways to live and create together.')}</p><Link href="/ourhistory#home" className="mt-6 inline-block underline">La Ferme ↗</Link></div>
        </div>
      </section>
      <section ref={film} id="echo-programme" className={reduced ? 'relative py-20' : 'relative md:h-[200vh]'}>
        <div className={reduced ? 'px-6' : 'overflow-hidden px-6 py-20 md:sticky md:top-24 md:h-[calc(100vh-6rem)]'}>
          <h2 className="echo-serif text-5xl md:text-8xl">{copy('programmeTitle', 'En cours de montage.', 'In the editing room.')}</h2><p className="mt-6 text-xl">{copy('programmeText', 'Le programme du festival est à venir.', 'The festival programme is coming soon.')}</p>
          {content?.programmeFile && <a className="echo-ticket mt-6" href={content.programmeFile}>{fr ? 'Télécharger le programme' : 'Download programme'} ↗</a>}
          <motion.div style={{ x: reduced ? '0%' : filmX }} className="echo-film mt-12 hidden w-[180%] gap-5 md:flex">{['01','02','03','04','05'].map(frame => <div key={frame} className="flex aspect-video flex-1 items-center justify-center border border-current text-4xl opacity-70">{frame}</div>)}</motion.div>
          <div className="echo-film mt-10 flex aspect-video items-center justify-center border border-current md:hidden">COMING SOON</div>
        </div>
      </section>
      <section id="echo-partners" className="px-6 py-24 text-center"><p className="uppercase tracking-widest">{copy('partnersTitle', 'Un festival porté par', 'A festival by')}</p><h2 className="echo-serif my-8 text-6xl">Rakonto</h2><p>{copy('partnersText', 'Partenaires — à venir', 'Partners — coming soon')}</p><div className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-8">{content?.partnerLogos?.map(partner => <div key={partner.name} className="w-40">{partner.logo && <div className="relative h-24"><Image src={partner.logo} alt={partner.name} fill sizes="160px" className="object-contain" /></div>}{partner.website ? <a href={partner.website}>{partner.name}</a> : <p>{partner.name}</p>}</div>)}</div></section>
      <footer className="echo-paper flex flex-wrap items-end justify-between gap-8 bg-[#f7eb78] px-6 py-12 text-[#283225] md:px-16"><div className="relative h-28 w-56"><Image src="/echo/logo-green.webp" alt="Ec(h)o Film Festival" fill sizes="224px" className="object-contain" /></div><p>{copy('footerText', '', '')}</p><a href={content?.instagram || "https://www.instagram.com/echofilmfestival/"}>Instagram ↗</a><Link href="/">← Rakonto</Link></footer>
    </main>
  );
}
