'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { IOffer } from '../../../../../types';
import EchoInvolved, { type Opportunity } from './EchoInvolved';
import EchoLab from './EchoLab';
import EchoProgramme, { type ProgrammeEvent } from './EchoProgramme';

const defaultChapters = [
  ['Les histoires qu’on raconte', 'The stories we tell', 'Quelles voix entend-on ? Quelles histoires restent à raconter ?', 'Whose voices do we hear? Which stories remain untold?'],
  ['La façon dont on regarde', 'The way we look', 'D’autres rythmes, d’autres temporalités, d’autres façons de filmer.', 'Different rhythms, temporalities and ways of filming.'],
  ['La manière dont on fait des films', 'The way we make films', 'Réutiliser, expérimenter, fabriquer à la main, produire avec moins.', 'Reuse, experiment, craft by hand and produce with less.'],
  ['Les futurs qu’on imagine', 'The futures we imagine', 'Des alternatives et des futurs désirables encore à inventer.', 'Alternatives and desirable futures yet to be imagined.'],
  ['Les liens qu’on crée', 'The connections we create', 'On pousse les tables, on installe un écran et on invite les voisins.', 'We move the tables, set up a screen and invite our neighbours.'],
];


const festivalPath = '/offers/festival-international-de-cinema-ec-h-o';

function Apply({ offer, path, label, closed }: { offer: IOffer | null; path: string; label: string; closed: string }) {
  if (offer && offer.PlacesAvailable - offer.placesOccupied <= 0) return <span className="echo-ticket">{closed}</span>;
  return <Link className="echo-ticket" href={offer?.googleFormLink || (offer ? `${path}/form` : path)}>{label} ↗</Link>;
}

type FestivalContent = {
  [key: string]: unknown;
  involvedOpportunities?: Opportunity[];
  chapters?: { titleFr?: string; titleEn?: string; textFr?: string; textEn?: string }[];
  people?: { _key: string; name: string; group: string; roleFr?: string; roleEn?: string; photo?: string; bioFr?: string; bioEn?: string }[];
  venuePhotos?: string[];
  labPhoto?: string;
  labGallery?: string[];
  labTechniques?: { _key: string; titleFr?: string; titleEn?: string; textFr?: string; textEn?: string; image?: string; video?: string }[];
  labCreations?: { _key: string; title: string; image?: string; video?: string; year?: number }[];
  programmeFile?: string;
  partnerLogos?: { name: string; logo?: string; website?: string }[];
  instagram?: string;
  heroBackground?: string;
  practicalHeroPhoto?: string;
  heroCustomLogo?: string;
  heroLogoVersion?: string;
  heroTextColor?: string;
  heroOverlay?: number;
  homeScreeningsPhoto?: string;
  homeEncountersPhoto?: string;
  homeWorkshopsPhoto?: string;
  homeLabPhoto?: string;
  homeTerritoryPhoto?: string;
};

export default function EchoContent({ festival, homePhotos, content, programmeEvents = [], page = 'home' }: { festival: IOffer | null; homePhotos: string[]; content: FestivalContent | null; programmeEvents?: ProgrammeEvent[]; page?: string }) {
  const [fr, setFr] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { setMenuOpen(false); }, [page]);
  useEffect(() => { setFr(localStorage.getItem('Lang') === 'Fr'); }, []);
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
  const backgroundScale = useTransform(heroProgress, [0, 1], [1, 1.12]);
  const backgroundY = useTransform(heroProgress, [0, 1], [0, 100]);
  const story = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: story, offset: ['start start', 'end end'] });
  const film = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', value => setActive(Math.min(4, Math.max(0, Math.round(value * 4)))));
  const heroColors: Record<string, string> = { yellow: '#f7eb78', green: '#283225', cream: '#f1e8d5' };
  const heroLogo = content?.heroCustomLogo || (content?.heroLogoVersion === 'green' ? '/echo/logo-green.webp' : '/echo/logo-yellow.webp');
  const pageNavColors: Record<string, [string, string]> = { about: ["#f7eb78", "#283225"], people: ["#283225", "#f7eb78"], lab: ["#aa6028", "#f1e8d5"], visit: ["#283225", "#f7eb78"] };
  const [navBackground, navForeground] = pageNavColors[page] || ["#283225", "#f7eb78"];
  const practicalPhoto = content?.practicalHeroPhoto || content?.homeTerritoryPhoto || content?.venuePhotos?.[0] || content?.heroBackground;
  const transparentNav = Boolean(overHero && ((page === 'home' && content?.heroBackground) || (page === 'visit' && practicalPhoto)));
  const transparentText = page === 'visit' ? 'yellow' : (content?.heroTextColor || 'yellow');
  const practicalNav = page === 'visit' && Boolean(practicalPhoto);
  const openMenuLabel = fr ? 'Ouvrir le menu' : 'Open menu';
  const closeMenuLabel = fr ? 'Fermer le menu' : 'Close menu';
  const closed = fr ? 'Candidatures closes' : 'Applications closed';
  return (
    <main className="echo-world echo-paper w-full bg-[#283225] text-[#f7eb78]">
      <nav ref={nav} aria-label="Ec(h)o" style={{ backgroundColor: transparentNav && !menuOpen ? "transparent" : navBackground, color: transparentNav && !menuOpen ? heroColors[transparentText] : navForeground, borderColor: transparentNav && !menuOpen ? "transparent" : undefined }} className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-current px-5 py-3 transition-colors duration-300 md:px-10">
        <Link href="/" className="hidden text-xs xl:block">← Rakonto</Link>
        <Link href="/festivals/echo" className="relative block h-10 w-24"><Image src={(transparentNav && !menuOpen ? transparentText === "green" : navForeground === "#283225") ? "/echo/logo-green.webp" : "/echo/logo-yellow.webp"} alt="Ec(h)o Film Festival" fill sizes="96px" className="object-contain" /></Link>
        <div className="hidden flex-wrap gap-4 text-sm xl:flex">{[['about',fr ? 'Le festival' : 'About'],['people',fr ? 'Équipe & jury' : 'Team & jury'],['programme','Programme'],['lab','The Lab'],['get-involved',fr ? 'Participer' : 'Get involved'],['visit',fr ? 'Infos pratiques' : 'Visit']].map(([slug,label]) => <Link key={slug} href={`/festivals/echo/${slug}`} aria-current={page === slug ? 'page' : undefined} className={page === slug ? 'underline underline-offset-4' : undefined}>{label}</Link>)}</div>
        <div role="group" aria-label={fr ? 'Langue' : 'Language'} className="ml-auto flex shrink-0 items-center gap-2 text-sm xl:ml-0">
          <button type="button" lang="fr" aria-pressed={fr} onClick={() => { localStorage.setItem('Lang', 'Fr'); setFr(true); }} className={fr ? 'font-bold underline underline-offset-4' : 'opacity-70 hover:opacity-100'}>FR</button>
          <span aria-hidden="true" className="opacity-50">/</span>
          <button type="button" lang="en" aria-pressed={!fr} onClick={() => { localStorage.setItem('Lang', 'En'); setFr(false); }} className={!fr ? 'font-bold underline underline-offset-4' : 'opacity-70 hover:opacity-100'}>EN</button>
        </div>
        <div className="hidden xl:block"><Apply offer={festival} path={festivalPath} label={copy('submit', 'Soumettre un film', 'Submit a film')} closed={closed} /></div>
        <button type="button" aria-label={menuOpen ? closeMenuLabel : openMenuLabel} aria-expanded={menuOpen} aria-controls="echo-mobile-menu" onClick={() => setMenuOpen(value => !value)} className="flex h-11 w-11 shrink-0 items-center justify-center xl:hidden"><svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true"><path d={menuOpen ? 'M5 3L23 21M23 3L5 21' : 'M2 8H26M2 16H26'} stroke="currentColor" strokeWidth="2"/></svg></button>
        {menuOpen && <div id="echo-mobile-menu" className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-current bg-[#283225] px-5 pb-8 pt-4 text-[#f7eb78] xl:hidden">
          <Link href="/festivals/echo" onClick={() => setMenuOpen(false)} className="block border-b border-[#f7eb78]/30 py-4 echo-serif text-3xl">{fr ? 'Accueil' : 'Home'}</Link>
          {[['about',fr ? 'Le festival' : 'About'],['people',fr ? 'Jury & sélection' : 'Jury & selection'],['programme','Programme'],['lab','The Lab'],['get-involved',fr ? 'Participer' : 'Get involved'],['visit',fr ? 'Infos pratiques' : 'Visit']].map(([slug,label]) => <Link key={slug} href={`/festivals/echo/${slug}`} aria-current={page === slug ? 'page' : undefined} onClick={() => setMenuOpen(false)} className={`block border-b border-[#f7eb78]/30 py-4 echo-serif text-3xl ${page === slug ? "underline underline-offset-4" : ""}`}>{label}</Link>)}
          <div className="mt-6"><Apply offer={festival} path={festivalPath} label={copy('submit', 'Soumettre un film', 'Submit a film')} closed={closed}/></div>
          <Link href="/" className="mt-6 block text-sm" onClick={() => setMenuOpen(false)}>← Rakonto</Link>
        </div>}
      </nav>
      {page !== 'home' && page !== 'visit' && <section ref={hero} />}
      {page !== 'about' && <section ref={story} />}
      {page !== 'programme' && <section ref={film} />}
      {page === 'home' && <>
      <section ref={hero} id="echo-top" style={{ color: heroColors[content?.heroTextColor || "yellow"], marginTop: -navHeight, paddingTop: navHeight + 48 }} className="relative isolate flex min-h-[85vh] flex-col justify-between overflow-hidden px-6 py-12 md:px-16">
        {content?.heroBackground && <motion.div style={{ scale: reduced ? 1 : backgroundScale, y: reduced ? 0 : backgroundY }} className="pointer-events-none absolute inset-0 -z-10"><Image src={content.heroBackground} alt="" fill priority sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-black" style={{ opacity: (content.heroOverlay ?? 0) / 100 }} /></motion.div>}
        <div className="flex justify-between text-sm uppercase tracking-widest"><span>{copy('edition', 'Première édition', 'First edition')}</span><span>{copy('location', 'Laroin · France', 'Laroin · France')}</span></div>
        <motion.div style={{ scale: reduced ? 1 : logoScale, y: reduced ? 0 : logoY }} className="relative z-10 my-12">
          <div className="relative isolate mx-auto h-[min(48vw,460px)] min-h-[180px] w-full max-w-6xl">
            <motion.h1 initial={reduced ? false : { opacity: 1, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduced ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 h-full w-full"><Image src={heroLogo} alt="Ec(h)o Film Festival" fill priority sizes="90vw" className="object-contain" /></motion.h1>
          </div>
        </motion.div>
        <div className="relative flex flex-wrap items-end justify-between gap-6"><div><p className="text-3xl md:text-6xl">{copy('dates', '03 — 07.03.2027', '03 — 07.03.2027')}</p><p className="mt-3">{copy('tagline', 'Entrée gratuite · Laroin, près de Pau', 'Free entry · Laroin, near Pau')}</p></div><Apply offer={festival} path={festivalPath} label={copy('submit', 'Soumettre un film', 'Submit a film')} closed={closed} /></div>
      </section>
      <section id="echo-manifesto" className="echo-paper relative bg-[#f7eb78] px-6 pb-24 pt-32 text-[#283225] md:px-16">
        <motion.h2 initial={reduced ? false : { opacity: 1, y: 85 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }} className="echo-serif max-w-6xl text-4xl leading-[1.05] md:text-[clamp(2.75rem,5vw,4.75rem)]">{copy('manifestoTitle', 'Un festival d’écocinéma, au-delà de ce qu’on raconte à l’écran.', 'An ecocinema festival that goes beyond what we tell on screen.')}</motion.h2>
        <motion.p initial={reduced ? false : { opacity: 1, y: 65 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.85, delay: 0.2 }} className="ml-auto mt-12 max-w-3xl whitespace-pre-line text-lg leading-relaxed md:text-xl md:leading-relaxed">{copy('manifestoText', 'L’écocinéma interroge les histoires, les formes, les pratiques de création, les futurs imaginés et les liens que le cinéma tisse.', 'Ecocinema questions stories, forms, creative practices, imagined futures and the connections cinema creates.')}</motion.p>
      </section>
<div className="bg-[#f7eb78] px-6 pb-16 text-[#283225] md:px-16"><Link href="/festivals/echo/about" className="echo-ticket">{fr ? 'Découvrir notre vision' : 'Discover our vision'} ↗</Link></div>
      <section className="echo-paper px-6 py-24 md:px-16 md:py-20">
        <p className="text-sm uppercase tracking-widest">02 / {fr ? 'Édition 2027' : '2027 edition'}</p>
        <motion.h2 initial={reduced ? false : { opacity: 1, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="echo-serif my-12 max-w-6xl text-4xl leading-none md:text-[clamp(2.75rem,5vw,4.75rem)]">{copy('homeProgrammeTitle','Cinq jours d’écocinéma.','Five days of ecocinema.')}</motion.h2>
        <div className="grid gap-10 md:grid-cols-3 md:gap-6">
          {[{key:'Screenings',label:copy('homeScreenings','Projections','Screenings'),src:content?.homeScreeningsPhoto},{key:'Encounters',label:copy('homeEncounters','Rencontres','Encounters'),src:content?.homeEncountersPhoto},{key:'Workshops',label:copy('homeWorkshops','Ateliers','Workshops'),src:content?.homeWorkshopsPhoto}].map((item,index) => <motion.div key={item.key} initial={reduced ? false : {opacity: 1,y:110,rotate:index % 2 ? 6 : -6}} whileInView={{opacity:1,y:0,rotate:0}} viewport={{once:true,amount:0.15}} transition={{duration:1,delay:index*0.18,ease:[0.22,1,0.36,1]}} className={index === 1 ? 'md:mt-24' : 'md:mt-0'}><Link href="/festivals/echo/programme" className="group block"><motion.div initial={false} className="echo-film relative aspect-[4/3] overflow-hidden border border-current">{item.src ? <Image src={item.src} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /> : <span className="absolute inset-0 flex items-center justify-center text-4xl opacity-50">0{index+1}</span>}</motion.div><div className="mt-4 flex justify-between text-2xl"><span>{item.label}</span><span>↗</span></div></Link></motion.div>)}
        </div>
        <motion.p initial={reduced ? false : { opacity: 1, y: 65 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.85, delay: 0.2 }} className="mt-12 max-w-xl text-xl">{copy('homeProgrammeText','Le programme complet sera dévoilé prochainement.','The full programme will be announced soon.')}</motion.p><Link href="/festivals/echo/programme" className="echo-ticket mt-8 inline-block">{copy('homeProgrammeLink','Découvrir le programme','Explore the programme')} ↗</Link>
      </section>
      <section className="echo-paper overflow-hidden bg-[#aa6028] px-6 py-24 text-[#f1e8d5] md:px-16 md:py-20">
        <p className="text-sm uppercase tracking-widest">03 / ECOCINEMA LAB</p>
        <div className="mt-12 grid items-center gap-12 md:grid-cols-2">
          <div><motion.h2 initial={reduced ? false : { opacity: 1, y: 85 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }} className="echo-serif text-4xl leading-none md:text-[clamp(2.75rem,5vw,4.75rem)]">{copy('homeLabTitle','Au-delà de l’écran.','Beyond the screen.')}</motion.h2><motion.p initial={reduced ? false : { opacity: 1, y: 65 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.85, delay: 0.2 }} className="my-8 max-w-prose whitespace-pre-line text-base leading-relaxed md:text-lg md:leading-relaxed">{copy('homeLabText','Un laboratoire international pour expérimenter d’autres manières de fabriquer des films.','An international laboratory exploring other ways of making films.')}</motion.p><Link href="/festivals/echo/lab" className="echo-ticket inline-block">{copy('homeLabLink','Découvrir le Lab','Discover the Lab')} ↗</Link></div>
          <motion.div initial={reduced ? false : {y:85}} whileInView={{y:0}} viewport={{once:true,amount:0.15}} transition={{duration:1,ease:[0.22,1,0.36,1]}} className="relative aspect-[4/5] overflow-hidden border border-current">{(content?.homeLabPhoto || content?.labPhoto) ? <Image src={content.homeLabPhoto || content.labPhoto || ''} alt="" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" /> : <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"><span className="text-6xl font-bold md:text-8xl">0% AI</span><span className="mt-6 text-3xl">100% creativity.</span></div>}</motion.div>
        </div>
      </section>
      <section className="echo-paper bg-[#f1e8d5] px-6 py-24 text-[#283225] md:px-16 md:py-20">
        <p className="text-sm uppercase tracking-widest">04 / LAROIN</p>
        <motion.h2 initial={reduced ? false : { opacity: 1, y: 85 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }} className="echo-serif my-12 max-w-5xl text-4xl leading-none md:text-[clamp(2.75rem,5vw,4.75rem)]">{copy('homeTerritoryTitle','Ancré dans un territoire.','Rooted in a territory.')}</motion.h2>
        <div className="grid items-end gap-10 md:grid-cols-5"><motion.div initial={reduced ? false : {opacity: 1,y:85}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.15}} transition={{duration:1,ease:[0.22,1,0.36,1]}} className="relative aspect-[16/10] md:col-span-3">{(content?.homeTerritoryPhoto || content?.venuePhotos?.[0] || homePhotos[0]) && <Image src={content?.homeTerritoryPhoto || content?.venuePhotos?.[0] || homePhotos[0]} alt="La Ferme Guilhembaqué" fill sizes="(min-width: 768px) 60vw, 90vw" className="object-cover" />}</motion.div><div className="md:col-span-2"><motion.p initial={reduced ? false : { opacity: 1, y: 65 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.85, delay: 0.2 }} className="mb-8 max-w-prose whitespace-pre-line text-base leading-relaxed md:text-lg md:leading-relaxed">{copy('homeTerritoryText','À Laroin, le festival prend racine à la Ferme Guilhembaqué, un lieu de transition écologique et d’expérimentation collective.','In Laroin, the festival takes root at La Ferme Guilhembaqué, a place for ecological transition and collective experimentation.')}</motion.p><Link href="/festivals/echo/about#echo-home" className="echo-ticket inline-block">{copy('homeTerritoryLink','Découvrir le lieu','Discover the place')} ↗</Link></div></div>
      </section>
      <section className="echo-paper bg-[#f7eb78] px-6 py-24 text-[#283225] md:px-16 md:py-20"><p className="text-sm uppercase tracking-widest">05 / {fr ? 'Participer' : 'Get involved'}</p><motion.h2 initial={reduced ? false : { opacity: 1, y: 85 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }} className="echo-serif my-12 max-w-6xl text-4xl leading-none md:text-[clamp(2.75rem,5vw,4.75rem)]">{copy('homeInvolvedTitle','Faire partie d’Ec(h)o.','Be part of Ec(h)o.')}</motion.h2><div className="flex flex-wrap gap-4"><Link href="/festivals/echo/get-involved" className="echo-ticket">{copy('homeInvolvedLink','Appels à candidatures · Bénévolat · Partenariats','Open calls · Volunteering · Partnerships')} ↗</Link></div></section>
      </>}
      {page === 'about' && <>
      <section id="echo-why" className="echo-paper bg-[#f7eb78] px-6 py-20 text-[#283225] md:px-16 md:py-20">
        <motion.h1 initial={reduced ? false : { opacity: 1, y: 65 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="echo-serif max-w-6xl text-4xl leading-none md:text-[clamp(2.75rem,5vw,4.75rem)]">{copy('whyTitle', 'Pourquoi Ec(h)o ?', 'Why Ec(h)o?')}</motion.h1>
        <motion.div initial={reduced ? false : { opacity: 1, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{duration:0.9}} className="mt-8 grid gap-10 md:grid-cols-5 md:gap-16">
          <p className="whitespace-pre-line text-2xl leading-snug md:col-span-2 md:text-3xl">{copy('whyLead', 'Un film peut-il être écologique si la manière dont il est réalisé ne l’est pas ? Le cinéma peut-il questionner notre rapport au vivant tout en reproduisant les systèmes qu’il critique ?', 'Can a film be ecological if the way it is made isn’t? Can cinema challenge our relationship with the living world while reproducing the very systems it criticises?')}</p>
          <div className="max-w-prose whitespace-pre-line text-lg leading-relaxed md:col-span-3 md:text-xl">{copy('whyBody', `À l’heure de la crise écosociale, la manière dont le cinéma est produit, consommé et partagé mérite d’être questionnée autant que les histoires qu’il raconte. Des productions gourmandes en ressources à la glorification de l’auteur individuel, en passant par une consommation de films de plus en plus individualisée, nombre des logiques du cinéma semblent en décalage avec les transformations dont notre société a besoin.

Et puis il y a les histoires elles-mêmes. Nous avons déjà beaucoup d’images de la fin du monde. Qu’en est-il des alternatives qui se construisent déjà, des pratiques de résistance et de soin, et des futurs que nous avons encore du mal à imaginer ?

Ec(h)o est né de ces questions. Nous voulons explorer collectivement ce que pourrait devenir le cinéma si nous l’abordions de manière écologique à chaque étape de son existence. Un cinéma moins gourmand en ressources, moins exclusif, plus collectif et plus attentif aux lieux et aux communautés dans lesquels il prend forme.`, `At a time of ecosocial crisis, the way cinema is produced, consumed and shared deserves to be questioned as much as the stories it tells. From resource-intensive productions and the glorification of individual authorship to the increasingly individualised consumption of films, many of the logics surrounding cinema seem at odds with the transformations we need as a society.

And then there are the stories themselves. We already have plenty of images of the end of the world. What about the alternatives that are already being built, the practices of resistance and care, and the futures we still struggle to imagine?

Ec(h)o was born out of these questions. We want to collectively explore what cinema could become if we approached it ecologically at every stage of its existence. A cinema that is less resource-intensive, less exclusive, more collective and more attentive to the places and communities in which it comes into being.`)}</div>
        </motion.div>
        <div className="mt-20 grid gap-8 border-t border-current pt-12 md:grid-cols-5 md:gap-16">
          <h2 className="echo-serif text-4xl leading-none md:col-span-2 md:text-6xl">{copy('whyEchoTitle', 'Éco et écho.', 'Eco and echo.')}</h2>
          <div className="max-w-prose whitespace-pre-line text-lg leading-relaxed md:col-span-3 md:text-xl">{copy('whyEchoText', `Le nom joue avec l’écologie, mais aussi avec la résonance et la réverbération : la manière dont une image ou une histoire peut se prolonger au-delà du moment où elle advient.

Le festival lui-même est conçu autour de ces échos : entre les films et les nouvelles créations, entre les participant·es internationaux et les habitant·es, entre le lac et le village, entre les crises écologiques et les futurs possibles, entre ce qui se passe à l’écran et ce que nous faisons ensuite.`, `The name plays with ecology, but also with resonance and reverberation: how an image or a story can continue beyond the moment in which it happens.

The festival itself is conceived around these echoes: between films and new creations, between international participants and local residents, between the lake and the village, between ecological crises and possible futures, and between what happens on the screen and what we do afterwards.`)}</div>
        </div>
      </section>
      <section ref={story} className={reduced ? 'relative' : 'relative md:h-[260vh]'}>
        <div className={reduced ? 'px-6 py-16' : 'px-6 py-16 md:sticky md:top-24 md:flex md:h-[calc(100vh-6rem)] md:flex-col md:justify-center'}>
          <div className="hidden md:block">
            <p className="text-center uppercase tracking-widest">{copy('definitionTitle', 'Notre définition de l’écocinéma', 'Our definition of ecocinema')}</p>
            <div className="relative mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center">
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between">
                <div className="relative h-[85%] w-[10%]"><Image src="/echo/echo-parenthesis-left.webp" alt="" fill sizes="10vw" className="object-contain" /></div>
                <div className="relative h-[85%] w-[10%]"><Image src="/echo/echo-parenthesis-right.webp" alt="" fill sizes="10vw" className="object-contain" /></div>
              </div>
              <motion.div key={`text-${active}`} initial={reduced ? false : { opacity: 1, y: 65, scale: 0.88 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="relative max-w-[65%] text-center"><p>0{active + 1} / 05</p><h3 className="echo-serif my-6 text-4xl md:text-5xl">{chapters[active][fr ? 0 : 1]}</h3><p className="text-xl">{chapters[active][fr ? 2 : 3]}</p></motion.div>
            </div>
            <div className="flex justify-center gap-3">{chapters.map((chapter, index) => <button key={chapter[1]} type="button" aria-label={chapter[fr ? 0 : 1]} aria-pressed={active === index} onClick={() => { setActive(index); if (!reduced && story.current) window.scrollTo({ top: story.current.getBoundingClientRect().top + window.scrollY + (story.current.offsetHeight - window.innerHeight) * index / 4 }); }} className={active === index ? 'h-4 w-4 rounded-full bg-[#f7eb78]' : 'h-4 w-4 rounded-full border border-current'} />)}</div>
          </div>
          <div className={reduced ? 'space-y-12 mt-12' : 'space-y-12 md:hidden'}>{chapters.map(chapter => <article key={chapter[1]}><h3 className="echo-serif text-4xl">{chapter[fr ? 0 : 1]}</h3><p className="mt-4 text-xl">{chapter[fr ? 2 : 3]}</p></article>)}</div>
        </div>
      </section>
      <section id="echo-home" className="echo-paper relative bg-[#f1e8d5] px-6 py-24 text-[#283225] md:px-16">
        <h2 className="echo-serif relative z-10 max-w-4xl text-4xl md:text-[clamp(2.75rem,5vw,4.75rem)]">{copy('venueTitle', 'Un lieu. Pas simplement un décor.', 'A place. Not just a backdrop.')}</h2>
        <div className="relative mt-12 grid items-center gap-8 md:grid-cols-2">
          {(content?.venuePhotos?.length ? content.venuePhotos : homePhotos).slice(0, 3).map((src, index) => <motion.div key={src} initial={reduced ? false : { y: 70, rotate: index % 2 ? 5 : -4 }} whileInView={{ y: 0, rotate: index % 2 ? 2 : -2 }} viewport={{ once: true }} className="relative aspect-[4/3] border-8 border-[#f1e8d5] shadow-lg"><Image src={src} alt="La Ferme Guilhembaqué" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" /></motion.div>)}
          <div className="max-w-xl text-xl"><h3 className="mb-5 text-3xl">{copy('venueName', 'La Ferme Guilhembaqué', 'La Ferme Guilhembaqué')}</h3><p>{copy('venueText', 'Une ancienne ferme réhabilitée autour de la transition écologique, un espace de vie et d’expérimentation collective. Le festival s’inscrit dans cette démarche : faire du cinéma autrement, dans un lieu qui expérimente d’autres manières d’habiter et de créer ensemble.', 'A former farm transformed around ecological transition, a space for collective life and experimentation. The festival extends this approach: making cinema differently in a place exploring other ways to live and create together.')}</p><Link href="/ourhistory#home" className="mt-6 inline-block underline">La Ferme ↗</Link></div>
        </div>
      </section>
</>}
      {page === 'programme' && <section ref={film}><EchoProgramme fr={fr} events={programmeEvents} photos={[content?.homeScreeningsPhoto, content?.homeEncountersPhoto, content?.homeWorkshopsPhoto, ...homePhotos].filter((photo): photo is string => Boolean(photo))} navHeight={navHeight} pdf={content?.programmeFile} /></section>}
      {page === 'lab' && <EchoLab fr={fr} copy={copy} photos={Array.from(new Set([content?.labPhoto, content?.homeLabPhoto, ...(content?.labGallery || []), ...homePhotos].filter((photo): photo is string => Boolean(photo))))} techniques={content?.labTechniques} creations={content?.labCreations} />}
      {page === 'get-involved' && <EchoInvolved fr={fr} opportunities={content?.involvedOpportunities} photos={{film:content?.homeScreeningsPhoto,lab:content?.labPhoto||content?.homeLabPhoto,volunteer:content?.homeWorkshopsPhoto,partner:content?.homeTerritoryPhoto}} title={copy('involvedTitle','Participer','Get involved')} intro={copy('involvedIntro','','')} />}
      {page === 'people' && <>
        <section className="echo-paper bg-[#283225] px-6 py-16 text-[#f7eb78] md:px-16 md:py-24">
          <p className="text-xs uppercase tracking-widest">Ec(h)o / 2027</p>
          <h1 className="echo-serif mt-6 text-5xl leading-none md:text-8xl">{fr?'Jury & sélection.':'Jury & selection.'}</h1>
          <p className="mt-8 max-w-2xl text-xl">{fr?'Découvrez les personnes qui sélectionnent les films et décernent les prix.':'Meet the people who select the films and award the prizes.'}</p>
        </section>
        {[
          {id:'selection',title:fr?'Le comité de sélection':'The selection committee',style:'bg-[#f7eb78] text-[#283225]'},
          {id:'jury',title:fr?'Le jury':'The jury',style:'bg-[#aa6028] text-[#f1e8d5]'}
        ].map(group=><section key={group.id} id={group.id} className={`echo-paper px-6 py-16 md:px-16 md:py-24 ${group.style}`}>
          <h2 className="echo-serif text-4xl md:text-6xl">{group.title}</h2>
          {!(content?.people || []).some(person=>person.group===group.id) && <p className="mt-8 border-t border-current pt-6">{fr?'Les membres seront présentés prochainement.':'Members will be announced soon.'}</p>}
          <div className="mt-10 grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {(content?.people || []).filter(person=>person.group===group.id).map(person=><article key={person._key}>
              {person.photo && <div className="relative aspect-[4/5] overflow-hidden"><Image src={person.photo} alt={person.name} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover transition-transform duration-700 hover:scale-105" /></div>}
              <h3 className="echo-serif mt-5 text-3xl">{person.name}</h3>
              <p className="mt-2 text-sm uppercase tracking-wider">{fr?person.roleFr:person.roleEn}</p>
              {(fr?person.bioFr:person.bioEn) && <details className="mt-4 border-t border-current pt-3"><summary className="cursor-pointer">{fr?'Biographie':'Biography'}</summary><p className="mt-4 whitespace-pre-line leading-relaxed">{fr?person.bioFr:person.bioEn}</p></details>}
            </article>)}
          </div>
        </section>)}
      </>}
      {page === 'visit' && <div className="relative isolate" style={practicalNav ? {marginTop: -navHeight} : undefined}>
        {practicalPhoto && <div aria-hidden="true" className="pointer-events-none sticky top-0 -z-10 h-[100svh] overflow-hidden" style={{marginBottom:'-100svh'}}><Image src={practicalPhoto} alt="" fill priority sizes="100vw" className="object-cover"/><div className="absolute inset-0 bg-[#182017]/50"/></div>}
        <section ref={hero} style={practicalNav ? {paddingTop: navHeight + 64} : undefined} className={`echo-paper relative flex min-h-[85svh] flex-col justify-end overflow-hidden px-6 pb-14 pt-16 md:min-h-[90vh] md:px-16 md:pb-20 ${practicalNav ? 'text-[#f7eb78]' : 'bg-[#f7eb78] text-[#283225]'}`}>
          <motion.h1 initial={reduced ? false : {y:24}} animate={{y:0}} transition={{duration:0.65}} className="echo-serif text-5xl leading-none md:text-[clamp(3rem,7vw,7rem)]">{copy('practicalTitle','Infos pratiques','Visit')}</motion.h1>
          <div className="mt-10 grid gap-6 border-y border-current py-7 md:grid-cols-3">
            <div><p className="text-xs uppercase tracking-widest">{fr?'Quand ?':'When?'}</p><p className="echo-serif mt-3 text-3xl">{copy('practicalDates',copy('dates','03 — 07.03.2027','03 — 07.03.2027'),copy('dates','03 — 07.03.2027','03 — 07.03.2027'))}</p></div>
            <div><p className="text-xs uppercase tracking-widest">{fr?'Où ?':'Where?'}</p><p className="echo-serif mt-3 text-3xl">Laroin · Pau</p></div>
            <div><p className="text-xs uppercase tracking-widest">{fr?'Combien ?':'How much?'}</p><p className="echo-serif mt-3 text-3xl">{fr?'Entrée gratuite':'Free entry'}</p></div>
          </div>
          <p className="mt-8 max-w-3xl whitespace-pre-line text-lg">{copy('practicalText', 'Préparez votre venue au festival. Les informations détaillées seront complétées à l’approche de l’événement.', 'Plan your visit to the festival. Further details will be added closer to the event.')}</p>
        </section>
        <section className={`relative border-t border-[#f7eb78]/40 px-6 py-14 text-[#f7eb78] md:px-16 md:py-20 ${practicalNav ? "bg-transparent" : "bg-[#283225]"}`}>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div><p className="text-xs uppercase tracking-widest">01 / {fr?'Les lieux':'Venues'}</p><h2 className="echo-serif mt-5 text-4xl md:text-5xl">{copy('venueName','La Ferme Guilhembaqué','La Ferme Guilhembaqué')}</h2><p className="mt-5 max-w-prose text-lg">{fr?'Le festival prend place à Laroin, près de Pau. Les lieux précis des projections et rencontres seront indiqués dans le programme.':'The festival takes place in Laroin, near Pau. Screening and event venues will be listed in the programme.'}</p><div className="mt-7 flex flex-wrap gap-4"><Link href="/festivals/echo/programme" className="echo-ticket">Programme ↗</Link><a href="https://www.google.com/maps/search/?api=1&query=La+Ferme+Guilhembaqu%C3%A9+Laroin+France" className="echo-ticket">{fr?'Voir sur la carte':'View map'} ↗</a></div></div>
            {(content?.venuePhotos?.[0] || content?.homeTerritoryPhoto) && <div className="relative aspect-[4/3]"><Image src={(content?.venuePhotos?.[0] || content?.homeTerritoryPhoto) as string} alt="" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" /></div>}
          </div>
        </section>
        <section className={`relative px-6 py-14 md:px-16 md:py-20 ${practicalNav ? "border-t border-[#f7eb78]/40 bg-transparent text-[#f7eb78]" : "bg-[#f7eb78] text-[#283225]"}`}>
          <h2 className="echo-serif mb-8 text-4xl md:text-5xl">{fr?'Préparer sa venue':'Plan your visit'}</h2>
          <div className="grid gap-x-10 md:grid-cols-2">
            {[
              [fr?'Venir au festival':'Getting here',copy('practicalTransport','Les informations sur les transports en commun, le vélo et le stationnement seront précisées prochainement.','Public transport, cycling and parking information will be added soon.')],
              [fr?'Accessibilité':'Accessibility',copy('practicalAccessibility','Les conditions d’accès aux différents lieux seront précisées prochainement.','Venue accessibility details will be added soon.')],
              [fr?'Réservations':'Booking',copy('practicalBooking','L’entrée est gratuite. Les éventuelles modalités de réservation seront indiquées dans le programme.','Admission is free. Any booking requirements will be listed in the programme.')],
              [fr?'Sur place':'On site',copy('practicalFacilities','Les informations sur la restauration et les services sur place seront complétées prochainement.','Food and on-site facilities information will be added soon.')]
            ].map(([heading,body])=><div key={heading} className="border-t border-current py-6"><h3 className="echo-serif text-2xl">{heading}</h3><p className="mt-3 whitespace-pre-line leading-relaxed">{body}</p></div>)}
          </div>
          <div className="mt-8 border-t border-current pt-8"><h3 className="echo-serif text-3xl">{fr?'Une question ?':'Any questions?'}</h3><Link href="/contact" className="echo-ticket mt-5 inline-block">{fr?'Nous contacter':'Contact us'} ↗</Link></div>
        </section>
      </div>}
      {page === 'about' && <section id="echo-team" className="echo-paper bg-[#283225] px-6 py-16 text-[#f7eb78] md:px-16 md:py-24"><h2 className="echo-serif mb-12 text-5xl md:text-7xl">{fr?'Les équipes d’Ec(h)o':'The Ec(h)o teams'}</h2>
        {[
          {id:'team',title:fr?'L’équipe coordinatrice':'Festival coordination team'},
          {id:'lab',title:fr?'L’équipe du Lab':'The Lab team'},
          {id:'logistics',title:fr?'L’équipe logistique':'The logistics team'}
        ].map((group,index)=><div key={group.id} id={group.id} className="mb-12 last:mb-0 md:mb-16">
          <div className="flex items-center gap-4 border-t border-[#f7eb78]/50 pt-5"><span className="text-xs tracking-widest">0{index+1}</span><h3 className="echo-serif text-2xl md:text-3xl">{group.title}</h3><span aria-hidden="true" className="ml-auto text-3xl">( )</span></div>
          {!(content?.people || []).some(person=>person.group===group.id) && <p className="mt-8 border-t border-current pt-6">{fr?'Les membres seront présentés prochainement.':'Members will be announced soon.'}</p>}
          <div className="mt-10 grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {(content?.people || []).filter(person=>person.group===group.id).map(person=><article key={person._key}>
              {person.photo && <div className="relative aspect-[4/5] overflow-hidden"><Image src={person.photo} alt={person.name} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover transition-transform duration-700 hover:scale-105" /></div>}
              <h4 className="echo-serif mt-5 text-2xl">{person.name}</h4>
              <p className="mt-2 text-sm uppercase tracking-wider">{fr?person.roleFr:person.roleEn}</p>
              {(fr?person.bioFr:person.bioEn) && <details className="mt-4 border-t border-current pt-3"><summary className="cursor-pointer">{fr?'Biographie':'Biography'}</summary><p className="mt-4 whitespace-pre-line leading-relaxed">{fr?person.bioFr:person.bioEn}</p></details>}
            </article>)}
          </div>
        </div>)}
      </section>}
      {(page === 'home' || page === 'about') && <section id="echo-partners" className="echo-paper bg-[#f1e8d5] px-6 py-14 text-[#283225] md:px-16 md:py-20">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm uppercase tracking-widest">{copy('partnersTitle', 'Un festival porté par', 'A festival by')}</p>
          <h2 className="echo-serif my-5 text-5xl md:text-6xl">Rakonto</h2>
          <p className="mt-8 border-t border-[#283225]/20 pt-8 text-lg">{copy('partnersText', content?.partnerLogos?.length ? 'Avec le soutien de nos partenaires' : 'Partenaires — à venir', content?.partnerLogos?.length ? 'With the support of our partners' : 'Partners — coming soon')}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-8 md:gap-x-12">
            {content?.partnerLogos?.map(partner => {
              const logo = partner.logo ? <div className="relative h-28 w-full md:h-36"><Image src={partner.logo} alt={partner.name} fill sizes="(min-width: 768px) 240px, 140px" className="object-contain" /></div> : <span className="text-xl font-bold">{partner.name}</span>;
              return <div key={partner.name} className="flex w-[calc(50%-1rem)] max-w-[240px] items-center justify-center md:w-60">
                {partner.website ? <a href={partner.website} aria-label={partner.name} className="flex min-h-[112px] w-full items-center justify-center transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 motion-reduce:transform-none">{logo}</a> : <div className="flex min-h-[112px] w-full items-center justify-center">{logo}</div>}
              </div>;
            })}
          </div>
        </div>
      </section>}
      <footer className={`echo-paper border-t px-6 pb-6 pt-12 md:px-16 md:pt-16 ${page === 'visit' ? 'border-[#f7eb78]/30 bg-[#283225] text-[#f7eb78]' : 'border-[#283225]/20 bg-[#f7eb78] text-[#283225]'}`}>
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Link href="/festivals/echo" aria-label="Ec(h)o Film Festival" className="relative block h-24 w-48"><Image src={page === 'visit' ? "/echo/logo-yellow.webp" : "/echo/logo-green.webp"} alt="Ec(h)o Film Festival" fill sizes="192px" className="object-contain object-left" /></Link>
              <p className="mt-5 max-w-xs text-sm leading-relaxed">{copy('footerText', 'Festival international de cinéma écologique.', 'International ecological film festival.')}</p>
            </div>
            <div className="flex flex-col items-start gap-3 text-sm">
              <h2 className="mb-2 text-xs font-bold uppercase tracking-widest">{fr ? 'Le festival' : 'The festival'}</h2>
              <Link className="hover:underline" href="/festivals/echo/about">{fr ? 'À propos' : 'About'}</Link>
              <Link className="hover:underline" href="/festivals/echo/programme">{fr ? 'Programme' : 'Programme'}</Link>
              <Link className="hover:underline" href="/festivals/echo/lab">Ecocinema Lab</Link>
              <Link className="hover:underline" href="/festivals/echo/people">{fr ? 'Jury & sélection' : 'Jury & selection'}</Link>
              <Link className="hover:underline" href="/festivals/echo/about#echo-partners">{fr ? 'Partenaires' : 'Partners'}</Link>
            </div>
            <div className="flex flex-col items-start gap-3 text-sm">
              <h2 className="mb-2 text-xs font-bold uppercase tracking-widest">{fr ? 'Nous rejoindre' : 'Join us'}</h2>
              <Link className="hover:underline" href="/festivals/echo/get-involved">{fr ? 'Participer' : 'Get involved'}</Link>
              <Link className="hover:underline" href="/festivals/echo/visit">{fr ? 'Infos pratiques' : 'Visit'}</Link>
              <a className="hover:underline" href={content?.instagram || 'https://www.instagram.com/echofilmfestival/'}>Instagram ↗</a>
              <Link className="hover:underline" href="/contact">Contact ↗</Link>
            </div>
            <div className="text-sm">
              <h2 className="mb-5 text-xs font-bold uppercase tracking-widest">{fr ? 'Rendez-vous' : 'See you there'}</h2>
              <p className="echo-serif text-2xl">{copy('dates', '03 — 07.03.2027', '03 — 07.03.2027')}</p>
              <p className="mt-3">{copy('tagline', 'Entrée gratuite · Laroin, près de Pau', 'Free entry · Laroin, near Pau')}</p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-current/30 pt-5 text-xs">
            <p>© {new Date().getFullYear()} Ec(h)o · {fr ? 'Un festival porté par Rakonto' : 'A festival by Rakonto'}</p>
            <Link href="/legalNotices" className="hover:underline">{fr ? 'Mentions légales' : 'Legal notices'}</Link>
            <Link href="/" className="hover:underline">← {fr ? 'Retour à Rakonto' : 'Back to Rakonto'}</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
