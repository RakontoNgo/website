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
  homeScreeningsPhoto?: string;
  homeEncountersPhoto?: string;
  homeWorkshopsPhoto?: string;
  homeLabPhoto?: string;
  homeTerritoryPhoto?: string;
};

export default function EchoContent({ festival, homePhotos, content, page = 'home' }: { festival: IOffer | null; homePhotos: string[]; content: FestivalContent | null; page?: string }) {
  const [fr, setFr] = useState(true);
  useEffect(() => { setFr(sessionStorage.getItem('echo-language') !== 'en'); }, []);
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
  const { scrollYProgress: filmProgress } = useScroll({ target: film, offset: ['start start', 'end end'] });
  const filmX = useTransform(filmProgress, [0, 1], ['0%', '-55%']);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', value => setActive(Math.min(4, Math.max(0, Math.round(value * 4)))));
  const heroColors: Record<string, string> = { yellow: '#f7eb78', green: '#283225', cream: '#f1e8d5' };
  const heroLogo = content?.heroCustomLogo || (content?.heroLogoVersion === 'green' ? '/echo/logo-green.webp' : '/echo/logo-yellow.webp');
  const transparentNav = Boolean(page === 'home' && content?.heroBackground && overHero);
  const closed = fr ? 'Candidatures closes' : 'Applications closed';
  return (
    <main className="echo-world echo-paper w-full bg-[#283225] text-[#f7eb78]">
      <nav ref={nav} aria-label="Ec(h)o" style={{ backgroundColor: transparentNav ? "transparent" : "#283225", color: transparentNav ? heroColors[content?.heroTextColor || "yellow"] : "#f7eb78", borderColor: transparentNav ? "transparent" : undefined }} className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-current px-5 py-3 transition-colors duration-300 md:px-10">
        <Link href="/" className="text-xs">← Rakonto</Link>
        <Link href="/festivals/echo" className="relative block h-10 w-24"><Image src={transparentNav && content?.heroTextColor === "green" ? "/echo/logo-green.webp" : "/echo/logo-yellow.webp"} alt="Ec(h)o Film Festival" fill sizes="96px" className="object-contain" /></Link>
        <div className="flex flex-wrap gap-4 text-sm">{[['about',fr ? 'Le festival' : 'About'],['programme','Programme'],['lab','The Lab'],['get-involved',fr ? 'Participer' : 'Get involved'],['visit',fr ? 'Infos pratiques' : 'Visit']].map(([slug,label]) => <Link key={slug} href={`/festivals/echo/${slug}`} aria-current={page === slug ? 'page' : undefined} className={page === slug ? 'underline underline-offset-4' : undefined}>{label}</Link>)}</div>
        <div role="group" aria-label={fr ? 'Langue' : 'Language'} className="flex shrink-0 items-center gap-2 text-sm">
          <button type="button" lang="fr" aria-pressed={fr} onClick={() => { sessionStorage.setItem('echo-language', 'fr'); setFr(true); }} className={fr ? 'font-bold underline underline-offset-4' : 'opacity-70 hover:opacity-100'}>FR</button>
          <span aria-hidden="true" className="opacity-50">/</span>
          <button type="button" lang="en" aria-pressed={!fr} onClick={() => { sessionStorage.setItem('echo-language', 'en'); setFr(false); }} className={!fr ? 'font-bold underline underline-offset-4' : 'opacity-70 hover:opacity-100'}>EN</button>
        </div>
        <Apply offer={festival} path={festivalPath} label={copy('submit', 'Soumettre un film', 'Submit a film')} closed={closed} />
      </nav>
      {page !== 'home' && <section ref={hero} />}
      {page !== 'about' && <section ref={story} />}
      {page !== 'programme' && <section ref={film} />}
      {page === 'home' && <>
      <section ref={hero} id="echo-top" style={{ color: heroColors[content?.heroTextColor || "yellow"], marginTop: -navHeight, paddingTop: navHeight + 48 }} className="relative isolate flex min-h-[85vh] flex-col justify-between overflow-hidden px-6 py-12 md:px-16">
        {!reduced && <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
          <svg className="absolute h-0 w-0" aria-hidden="true"><defs><filter id="echo-shock-distortion" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.035" numOctaves="1" seed="8" result="noise" /><feDisplacementMap in="SourceGraphic" in2="noise" scale="38" xChannelSelector="R" yChannelSelector="G" /></filter></defs></svg>
          {[0.507, 0.747].map(delay => <motion.div key={delay} initial={{ opacity: 0, scale: 0.04 }} animate={{ opacity: [0, 1, 0.85, 0], scale: [0.04, 0.22, 0.9, 1.65] }} transition={{ delay, duration: 0.95, times: [0, 0.1, 0.65, 1], ease: 'easeOut' }} className="absolute left-1/2 top-1/2 h-[145vmax] w-[145vmax] rounded-full" style={{ x: '-50%', y: '-50%', backdropFilter: 'url(#echo-shock-distortion)', WebkitBackdropFilter: 'url(#echo-shock-distortion)', maskImage: 'radial-gradient(circle, transparent 56%, black 63%, black 66%, transparent 71%)', WebkitMaskImage: 'radial-gradient(circle, transparent 56%, black 63%, black 66%, transparent 71%)' }} />)}
        </div>}
        {content?.heroBackground && <motion.div style={{ scale: reduced ? 1 : backgroundScale, y: reduced ? 0 : backgroundY }} className="pointer-events-none absolute inset-0 -z-10"><Image src={content.heroBackground} alt="" fill priority sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-black" style={{ opacity: (content.heroOverlay ?? 0) / 100 }} /></motion.div>}
        <div className="flex justify-between text-sm uppercase tracking-widest"><span>{copy('edition', 'Première édition', 'First edition')}</span><span>{copy('location', 'Laroin · France', 'Laroin · France')}</span></div>
        <motion.div style={{ scale: reduced ? 1 : logoScale, y: reduced ? 0 : logoY }} className="relative z-10 my-12">
          <div className="relative isolate mx-auto h-[min(48vw,460px)] min-h-[180px] w-full max-w-6xl">
            <motion.h1 initial={reduced ? false : { opacity: 0, scale: 2.6, y: -90 }} animate={reduced ? { opacity: 1, scale: 1, y: 0 } : { opacity: [0, 1, 1, 1, 1], scale: [2.6, 1.95, 1, 0.94, 1], y: [-90, -55, 0, 7, 0] }} transition={reduced ? { duration: 0 } : { duration: 0.78, times: [0, 0.24, 0.65, 0.76, 1], ease: [[0.4, 0, 1, 1], [0.55, 0, 1, 1], 'easeOut', 'easeOut'] }} className="relative z-10 h-full w-full"><Image src={heroLogo} alt="Ec(h)o Film Festival" fill priority sizes="90vw" className="object-contain" /></motion.h1>
          </div>
        </motion.div>
        <div className="relative flex flex-wrap items-end justify-between gap-6"><div><p className="text-3xl md:text-6xl">{copy('dates', '03 — 07.03.2027', '03 — 07.03.2027')}</p><p className="mt-3">{copy('tagline', 'Entrée gratuite · Laroin, près de Pau', 'Free entry · Laroin, near Pau')}</p></div><Apply offer={festival} path={festivalPath} label={copy('submit', 'Soumettre un film', 'Submit a film')} closed={closed} /></div>
      </section>
      <section id="echo-manifesto" className="echo-paper relative bg-[#f7eb78] px-6 pb-24 pt-32 text-[#283225] md:px-16">
        <motion.h2 initial={reduced ? false : { opacity: 0, y: 55, clipPath: 'inset(0 0 18% 0)' }} whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="echo-serif max-w-6xl text-5xl leading-[1.05] md:text-[8vw]">{copy('manifestoTitle', 'Un festival d’écocinéma, au-delà de ce qu’on raconte à l’écran.', 'An ecocinema festival that goes beyond what we tell on screen.')}</motion.h2>
        <motion.p initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: 0.12 }} className="ml-auto mt-12 max-w-3xl whitespace-pre-line text-lg leading-relaxed md:text-xl md:leading-relaxed">{copy('manifestoText', 'L’écocinéma interroge les histoires, les formes, les pratiques de création, les futurs imaginés et les liens que le cinéma tisse.', 'Ecocinema questions stories, forms, creative practices, imagined futures and the connections cinema creates.')}</motion.p>
      </section>
<div className="bg-[#f7eb78] px-6 pb-16 text-[#283225] md:px-16"><Link href="/festivals/echo/about" className="echo-ticket">{fr ? 'Découvrir notre vision' : 'Discover our vision'} ↗</Link></div>
      <section className="echo-paper px-6 py-24 md:px-16 md:py-36">
        <p className="text-sm uppercase tracking-widest">02 / {fr ? 'Édition 2027' : '2027 edition'}</p>
        <motion.h2 initial={reduced ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="echo-serif my-12 max-w-6xl text-5xl leading-none md:text-[8vw]">{copy('homeProgrammeTitle','Cinq jours d’écocinéma.','Five days of ecocinema.')}</motion.h2>
        <div className="grid gap-10 md:grid-cols-3 md:gap-6">
          {[{key:'Screenings',label:copy('homeScreenings','Projections','Screenings'),src:content?.homeScreeningsPhoto},{key:'Encounters',label:copy('homeEncounters','Rencontres','Encounters'),src:content?.homeEncountersPhoto},{key:'Workshops',label:copy('homeWorkshops','Ateliers','Workshops'),src:content?.homeWorkshopsPhoto}].map((item,index) => <motion.div key={item.key} initial={reduced ? false : {opacity:0,y:70}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.15}} transition={{duration:0.85,delay:index*0.12,ease:[0.22,1,0.36,1]}} className={index === 1 ? 'md:mt-24' : 'md:mt-0'}><Link href="/festivals/echo/programme" className="group block"><motion.div initial={false} className="echo-film relative aspect-[4/3] overflow-hidden border border-current">{item.src ? <Image src={item.src} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /> : <span className="absolute inset-0 flex items-center justify-center text-5xl opacity-50">0{index+1}</span>}</motion.div><div className="mt-4 flex justify-between text-2xl"><span>{item.label}</span><span>↗</span></div></Link></motion.div>)}
        </div>
        <motion.p initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: 0.12 }} className="mt-12 max-w-xl text-xl">{copy('homeProgrammeText','Le programme complet sera dévoilé prochainement.','The full programme will be announced soon.')}</motion.p><Link href="/festivals/echo/programme" className="echo-ticket mt-8 inline-block">{copy('homeProgrammeLink','Découvrir le programme','Explore the programme')} ↗</Link>
      </section>
      <section className="echo-paper overflow-hidden bg-[#aa6028] px-6 py-24 text-[#f1e8d5] md:px-16 md:py-32">
        <p className="text-sm uppercase tracking-widest">03 / ECOCINEMA LAB</p>
        <div className="mt-12 grid items-center gap-12 md:grid-cols-2">
          <div><motion.h2 initial={reduced ? false : { opacity: 0, y: 55, clipPath: 'inset(0 0 18% 0)' }} whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="echo-serif text-5xl leading-none md:text-[7vw]">{copy('homeLabTitle','Au-delà de l’écran.','Beyond the screen.')}</motion.h2><motion.p initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: 0.12 }} className="my-8 max-w-prose whitespace-pre-line text-base leading-relaxed md:text-lg md:leading-relaxed">{copy('homeLabText','Un laboratoire international pour expérimenter d’autres manières de fabriquer des films.','An international laboratory exploring other ways of making films.')}</motion.p><Link href="/festivals/echo/lab" className="echo-ticket inline-block">{copy('homeLabLink','Découvrir le Lab','Discover the Lab')} ↗</Link></div>
          <motion.div initial={reduced ? false : {y:60,clipPath:"inset(12% 0 12% 0)"}} whileInView={{y:0,clipPath:"inset(0% 0 0% 0)"}} viewport={{once:true,amount:0.15}} transition={{duration:1,ease:[0.22,1,0.36,1]}} className="relative aspect-[4/5] overflow-hidden border border-current">{(content?.homeLabPhoto || content?.labPhoto) ? <Image src={content.homeLabPhoto || content.labPhoto || ''} alt="" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" /> : <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"><span className="text-6xl font-bold md:text-8xl">0% AI</span><span className="mt-6 text-3xl">100% creativity.</span></div>}</motion.div>
        </div>
      </section>
      <section className="echo-paper bg-[#f1e8d5] px-6 py-24 text-[#283225] md:px-16 md:py-32">
        <p className="text-sm uppercase tracking-widest">04 / LAROIN</p>
        <motion.h2 initial={reduced ? false : { opacity: 0, y: 55, clipPath: 'inset(0 0 18% 0)' }} whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="echo-serif my-12 max-w-5xl text-5xl leading-none md:text-[8vw]">{copy('homeTerritoryTitle','Ancré dans un territoire.','Rooted in a territory.')}</motion.h2>
        <div className="grid items-end gap-10 md:grid-cols-5"><motion.div initial={reduced ? false : {opacity:0,y:50,clipPath:"inset(0 0 20% 0)"}} whileInView={{opacity:1,y:0,clipPath:"inset(0 0 0% 0)"}} viewport={{once:true,amount:0.15}} transition={{duration:1,ease:[0.22,1,0.36,1]}} className="relative aspect-[16/10] md:col-span-3">{(content?.homeTerritoryPhoto || content?.venuePhotos?.[0] || homePhotos[0]) && <Image src={content?.homeTerritoryPhoto || content?.venuePhotos?.[0] || homePhotos[0]} alt="La Ferme Guilhembaqué" fill sizes="(min-width: 768px) 60vw, 90vw" className="object-cover" />}</motion.div><div className="md:col-span-2"><motion.p initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: 0.12 }} className="mb-8 max-w-prose whitespace-pre-line text-base leading-relaxed md:text-lg md:leading-relaxed">{copy('homeTerritoryText','À Laroin, le festival prend racine à la Ferme Guilhembaqué, un lieu de transition écologique et d’expérimentation collective.','In Laroin, the festival takes root at La Ferme Guilhembaqué, a place for ecological transition and collective experimentation.')}</motion.p><Link href="/festivals/echo/about#echo-home" className="echo-ticket inline-block">{copy('homeTerritoryLink','Découvrir le lieu','Discover the place')} ↗</Link></div></div>
      </section>
      <section className="echo-paper bg-[#f7eb78] px-6 py-24 text-[#283225] md:px-16 md:py-32"><p className="text-sm uppercase tracking-widest">05 / {fr ? 'Participer' : 'Get involved'}</p><motion.h2 initial={reduced ? false : { opacity: 0, y: 55, clipPath: 'inset(0 0 18% 0)' }} whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="echo-serif my-12 max-w-6xl text-5xl leading-none md:text-[8vw]">{copy('homeInvolvedTitle','Faire partie d’Ec(h)o.','Be part of Ec(h)o.')}</motion.h2><div className="flex flex-wrap gap-4"><Link href="/festivals/echo/get-involved" className="echo-ticket">{copy('homeInvolvedLink','Appels à candidatures · Bénévolat · Partenariats','Open calls · Volunteering · Partnerships')} ↗</Link></div></section>
      </>}
      {page === 'about' && <>
      <section id="echo-why" className="echo-paper bg-[#f7eb78] px-6 py-20 text-[#283225] md:px-16 md:py-32">
        <h1 className="echo-serif max-w-6xl text-5xl leading-none md:text-[9vw]">{copy('whyTitle', 'Pourquoi Ec(h)o ?', 'Why Ec(h)o?')}</h1>
        <div className="mt-12 grid gap-10 md:grid-cols-5 md:gap-16">
          <p className="whitespace-pre-line text-2xl leading-snug md:col-span-2 md:text-3xl">{copy('whyLead', 'Un film peut-il être écologique si la manière dont il est réalisé ne l’est pas ? Le cinéma peut-il questionner notre rapport au vivant tout en reproduisant les systèmes qu’il critique ?', 'Can a film be ecological if the way it is made isn’t? Can cinema challenge our relationship with the living world while reproducing the very systems it criticises?')}</p>
          <div className="max-w-prose whitespace-pre-line text-lg leading-relaxed md:col-span-3 md:text-xl">{copy('whyBody', `À l’heure de la crise écosociale, la manière dont le cinéma est produit, consommé et partagé mérite d’être questionnée autant que les histoires qu’il raconte. Des productions gourmandes en ressources à la glorification de l’auteur individuel, en passant par une consommation de films de plus en plus individualisée, nombre des logiques du cinéma semblent en décalage avec les transformations dont notre société a besoin.

Et puis il y a les histoires elles-mêmes. Nous avons déjà beaucoup d’images de la fin du monde. Qu’en est-il des alternatives qui se construisent déjà, des pratiques de résistance et de soin, et des futurs que nous avons encore du mal à imaginer ?

Ec(h)o est né de ces questions. Nous voulons explorer collectivement ce que pourrait devenir le cinéma si nous l’abordions de manière écologique à chaque étape de son existence. Un cinéma moins gourmand en ressources, moins exclusif, plus collectif et plus attentif aux lieux et aux communautés dans lesquels il prend forme.`, `At a time of ecosocial crisis, the way cinema is produced, consumed and shared deserves to be questioned as much as the stories it tells. From resource-intensive productions and the glorification of individual authorship to the increasingly individualised consumption of films, many of the logics surrounding cinema seem at odds with the transformations we need as a society.

And then there are the stories themselves. We already have plenty of images of the end of the world. What about the alternatives that are already being built, the practices of resistance and care, and the futures we still struggle to imagine?

Ec(h)o was born out of these questions. We want to collectively explore what cinema could become if we approached it ecologically at every stage of its existence. A cinema that is less resource-intensive, less exclusive, more collective and more attentive to the places and communities in which it comes into being.`)}</div>
        </div>
        <div className="mt-20 grid gap-8 border-t border-current pt-12 md:grid-cols-5 md:gap-16">
          <h2 className="echo-serif text-4xl leading-none md:col-span-2 md:text-6xl">{copy('whyEchoTitle', 'Éco et écho.', 'Eco and echo.')}</h2>
          <div className="max-w-prose whitespace-pre-line text-lg leading-relaxed md:col-span-3 md:text-xl">{copy('whyEchoText', `Le nom joue avec l’écologie, mais aussi avec la résonance et la réverbération : la manière dont une image ou une histoire peut se prolonger au-delà du moment où elle advient.

Le festival lui-même est conçu autour de ces échos : entre les films et les nouvelles créations, entre les participant·es internationaux et les habitant·es, entre le lac et le village, entre les crises écologiques et les futurs possibles, entre ce qui se passe à l’écran et ce que nous faisons ensuite.`, `The name plays with ecology, but also with resonance and reverberation: how an image or a story can continue beyond the moment in which it happens.

The festival itself is conceived around these echoes: between films and new creations, between international participants and local residents, between the lake and the village, between ecological crises and possible futures, and between what happens on the screen and what we do afterwards.`)}</div>
        </div>
      </section>
      <section ref={story} className={reduced ? 'relative' : 'relative md:h-[350vh]'}>
        <div className={reduced ? 'px-6 py-16' : 'px-6 py-16 md:sticky md:top-24 md:flex md:h-[calc(100vh-6rem)] md:flex-col md:justify-center'}>
          <div className="hidden md:block">
            <p className="text-center uppercase tracking-widest">{copy('definitionTitle', 'Notre définition de l’écocinéma', 'Our definition of ecocinema')}</p>
            <div className="relative mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center">
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between">
                <div className="relative h-[85%] w-[10%]"><Image src="/echo/echo-parenthesis-left.webp" alt="" fill sizes="10vw" className="object-contain" /></div>
                <div className="relative h-[85%] w-[10%]"><Image src="/echo/echo-parenthesis-right.webp" alt="" fill sizes="10vw" className="object-contain" /></div>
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
</>}
      {page === 'programme' && <>      <section ref={film} id="echo-programme" className={reduced ? 'relative py-20' : 'relative md:h-[200vh]'}>
        <div className={reduced ? 'px-6' : 'overflow-hidden px-6 py-20 md:sticky md:top-24 md:h-[calc(100vh-6rem)]'}>
          <h2 className="echo-serif text-5xl md:text-8xl">{copy('programmeTitle', 'En cours de montage.', 'In the editing room.')}</h2><p className="mt-6 text-xl">{copy('programmeText', 'Le programme du festival est à venir.', 'The festival programme is coming soon.')}</p>
          {content?.programmeFile && <a className="echo-ticket mt-6" href={content.programmeFile}>{fr ? 'Télécharger le programme' : 'Download programme'} ↗</a>}
          <motion.div style={{ x: reduced ? '0%' : filmX }} className="echo-film mt-12 hidden w-[180%] gap-5 md:flex">{['01','02','03','04','05'].map(frame => <div key={frame} className="flex aspect-video flex-1 items-center justify-center border border-current text-4xl opacity-70">{frame}</div>)}</motion.div>
          <div className="echo-film mt-10 flex aspect-video items-center justify-center border border-current md:hidden">COMING SOON</div>
        </div>
      </section>
</>}
      {page === 'lab' && <section className="px-6 py-24 md:px-16"><p>27.02 — 09.03.2027</p><h1 className="echo-serif my-8 text-6xl">Ecocinema Lab</h1><p className="mb-8 text-2xl">0% AI — 100% creativity.</p>{content?.labPhoto && <div className="relative mb-8 aspect-video max-w-4xl"><Image src={content.labPhoto} alt="Ecocinema Lab" fill sizes="90vw" className="object-cover" /></div>}<p className="mb-8 max-w-2xl text-xl">{copy('labTagline','Un laboratoire international de création collective et d’animation artisanale.','An international laboratory for collective creation and handmade animation.')}</p><Link href={labPath} className="echo-ticket">{fr ? 'Découvrir la résidence et candidater' : 'Discover the residency and apply'} ↗</Link></section>}
      {page === 'get-involved' && <section className="px-6 py-24 md:px-16"><h1 className="echo-serif mb-12 text-6xl">{fr ? 'Participer' : 'Get involved'}</h1><div className="flex flex-wrap gap-8"><Apply offer={festival} path={festivalPath} label={copy('submit','Soumettre un film','Submit a film')} closed={closed} /><Link href="/festivals/echo/lab" className="echo-ticket">Ecocinema Lab ↗</Link><Link href="/contact" className="echo-ticket">{fr ? 'Bénévolat et partenariats' : 'Volunteering and partnerships'} ↗</Link></div></section>}
      {page === 'visit' && <section className="px-6 py-24 md:px-16"><h1 className="echo-serif mb-12 text-6xl">{fr ? 'Infos pratiques' : 'Visit'}</h1><p className="text-3xl">{copy('dates','03 — 07.03.2027','03 — 07.03.2027')}</p><p className="my-6 text-xl">Laroin · Pau · France</p><p className="mb-8">{fr ? 'Entrée gratuite. Les informations détaillées seront disponibles prochainement.' : 'Free entry. Further practical information will be available soon.'}</p><Link href={festivalPath} className="echo-ticket">{fr ? 'Informations du festival' : 'Festival information'} ↗</Link></section>}
      <section id="echo-partners" className="px-6 py-24 text-center"><p className="uppercase tracking-widest">{copy('partnersTitle', 'Un festival porté par', 'A festival by')}</p><h2 className="echo-serif my-8 text-6xl">Rakonto</h2><p>{copy('partnersText', 'Partenaires — à venir', 'Partners — coming soon')}</p><div className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-8">{content?.partnerLogos?.map(partner => <div key={partner.name} className="w-40">{partner.logo && <div className="relative h-24"><Image src={partner.logo} alt={partner.name} fill sizes="160px" className="object-contain" /></div>}{partner.website ? <a href={partner.website}>{partner.name}</a> : <p>{partner.name}</p>}</div>)}</div></section>
      <footer className="echo-paper flex flex-wrap items-end justify-between gap-8 bg-[#f7eb78] px-6 py-12 text-[#283225] md:px-16"><div className="relative h-28 w-56"><Image src="/echo/logo-green.webp" alt="Ec(h)o Film Festival" fill sizes="224px" className="object-contain" /></div><p>{copy('footerText', '', '')}</p><a href={content?.instagram || "https://www.instagram.com/echofilmfestival/"}>Instagram ↗</a><Link href="/">← Rakonto</Link></footer>
    </main>
  );
}
