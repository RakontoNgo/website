'use client';

import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import type { IOffer } from '../../../../../types';
import urlForImage from '../../../../../sanity/lib/image';

const chapters = [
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

function OfferDetails({ offer, fr, path }: { offer: IOffer | null; fr: boolean; path: string }) {
  if (!offer) return <Link className="underline" href={path}>{fr ? 'Toutes les informations' : 'Full information'} ↗</Link>;
  return <div className="echo-copy"><p>{fr ? offer.descriptionFR : offer.descriptionEN}</p><p>{offer.location}</p><PortableText value={fr ? offer.bodyFr : offer.bodyEn} />{offer.files?.map(file => <p key={file.manuscriptURL}><a href={file.manuscriptURL}>{fr ? file.title : file.titleEn} ↗</a></p>)}</div>;
}

export default function EchoContent({ festival, lab, homePhotos }: { festival: IOffer | null; lab: IOffer | null; homePhotos: string[] }) {
  const [fr, setFr] = useState(true);
  const reduced = useReducedMotion();
  const hero = useRef<HTMLElement>(null);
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
  const closed = fr ? 'Candidatures closes' : 'Applications closed';
  return (
    <main className="echo-world echo-paper w-full bg-[#283225] text-[#f7eb78]">
      <nav aria-label="Ec(h)o" className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-current bg-[#283225] px-5 py-3 md:px-10">
        <Link href="/" className="text-xs">← Rakonto</Link>
        <a href="#echo-top" className="relative block h-10 w-24"><Image src="/echo/logo-yellow.webp" alt="Ec(h)o Film Festival" fill sizes="96px" className="object-contain" /></a>
        <div className="flex flex-wrap gap-4 text-sm"><a href="#echo-manifesto">{fr ? 'Écocinéma' : 'Ecocinema'}</a><a href="#echo-home">{fr ? 'Le lieu' : 'The place'}</a><a href="#echo-programme">Programme</a><a href="#echo-lab">Lab</a><a href="#echo-visit">Infos</a></div>
        <button type="button" onClick={() => setFr(!fr)} className="border-b border-current text-sm">{fr ? 'EN' : 'FR'}</button>
        <Apply offer={festival} path={festivalPath} label={fr ? 'Soumettre un film' : 'Submit a film'} closed={closed} />
      </nav>
      <section ref={hero} id="echo-top" className="relative flex min-h-[85vh] flex-col justify-between overflow-hidden px-6 py-12 md:px-16">
        <div className="flex justify-between text-sm uppercase tracking-widest"><span>{fr ? 'Première édition' : 'First edition'}</span><span>Laroin · France</span></div>
        <motion.div style={{ scale: reduced ? 1 : logoScale, y: reduced ? 0 : logoY }} className="relative my-12">
          <h1 className="relative mx-auto h-[min(48vw,460px)] min-h-[180px] w-full max-w-6xl"><Image src="/echo/logo-yellow.webp" alt="Ec(h)o Film Festival" fill priority sizes="90vw" className="object-contain" /></h1>
        </motion.div>
        <div className="relative flex flex-wrap items-end justify-between gap-6"><div><p className="text-3xl md:text-6xl">03 — 07.03.2027</p><p className="mt-3">{fr ? 'Entrée gratuite · Laroin, près de Pau' : 'Free entry · Laroin, near Pau'}</p></div><Apply offer={festival} path={festivalPath} label={fr ? 'Soumettre un film' : 'Submit a film'} closed={closed} /></div>
      </section>
      <section id="echo-manifesto" className="echo-paper relative bg-[#f7eb78] px-6 pb-24 pt-32 text-[#283225] md:px-16">
        <motion.div initial={reduced ? false : { rotate: -12, scale: .7 }} whileInView={{ rotate: 0, scale: 1 }} viewport={{ once: true }} className="relative ml-auto h-24 w-40"><Image src="/echo/parentheses-green.webp" alt="" fill sizes="160px" className="object-contain" /></motion.div>
        <h2 className="echo-serif max-w-6xl text-5xl leading-[1.05] md:text-[8vw]">{fr ? 'Un festival d’écocinéma, au-delà de ce qu’on raconte à l’écran.' : 'An ecocinema festival that goes beyond what we tell on screen.'}</h2>
        <p className="ml-auto mt-12 max-w-2xl text-xl md:text-3xl">{fr ? 'L’écocinéma interroge les histoires, les formes, les pratiques de création, les futurs imaginés et les liens que le cinéma tisse.' : 'Ecocinema questions stories, forms, creative practices, imagined futures and the connections cinema creates.'}</p>
      </section>
      <section ref={story} className={reduced ? 'relative' : 'relative md:h-[350vh]'}>
        <div className={reduced ? 'px-6 py-16' : 'px-6 py-16 md:sticky md:top-24 md:flex md:h-[calc(100vh-6rem)] md:flex-col md:justify-center'}>
          <div className="hidden md:block">
            <p className="text-center uppercase tracking-widest">{fr ? 'Notre définition de l’écocinéma' : 'Our definition of ecocinema'}</p>
            <div className="relative mx-auto flex min-h-[50vh] max-w-5xl items-center justify-center">
              <motion.div key={active} initial={reduced ? false : { opacity: 0, scaleX: .65 }} animate={{ opacity: 1, scaleX: 1 }} className="pointer-events-none absolute inset-0"><Image src="/echo/parentheses-yellow.webp" alt="" fill sizes="80vw" className="object-contain opacity-40" /></motion.div>
              <motion.div key={`text-${active}`} initial={reduced ? false : { opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-[65%] text-center"><p>0{active + 1} / 05</p><h3 className="echo-serif my-6 text-5xl md:text-7xl">{chapters[active][fr ? 0 : 1]}</h3><p className="text-xl">{chapters[active][fr ? 2 : 3]}</p></motion.div>
            </div>
            <div className="flex justify-center gap-3">{chapters.map((chapter, index) => <button key={chapter[1]} type="button" aria-label={chapter[fr ? 0 : 1]} aria-pressed={active === index} onClick={() => { setActive(index); if (!reduced && story.current) window.scrollTo({ top: story.current.getBoundingClientRect().top + window.scrollY + (story.current.offsetHeight - window.innerHeight) * index / 4 }); }} className={active === index ? 'h-4 w-4 rounded-full bg-[#f7eb78]' : 'h-4 w-4 rounded-full border border-current'} />)}</div>
          </div>
          <div className={reduced ? 'space-y-12 mt-12' : 'space-y-12 md:hidden'}>{chapters.map(chapter => <article key={chapter[1]}><h3 className="echo-serif text-4xl">{chapter[fr ? 0 : 1]}</h3><p className="mt-4 text-xl">{chapter[fr ? 2 : 3]}</p></article>)}</div>
        </div>
      </section>
      <section id="echo-home" className="echo-paper relative bg-[#f1e8d5] px-6 py-24 text-[#283225] md:px-16">
        <h2 className="echo-serif relative z-10 max-w-4xl text-5xl md:text-[8vw]">{fr ? 'Un lieu. Pas simplement un décor.' : 'A place. Not just a backdrop.'}</h2>
        <div className="relative mt-12 grid items-center gap-8 md:grid-cols-2">
          {homePhotos.slice(0, 3).map((src, index) => <motion.div key={src} initial={reduced ? false : { y: 70, rotate: index % 2 ? 5 : -4 }} whileInView={{ y: 0, rotate: index % 2 ? 2 : -2 }} viewport={{ once: true }} className="relative aspect-[4/3] border-8 border-[#f1e8d5] shadow-lg"><Image src={src} alt="La Ferme Guilhembaqué" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" /></motion.div>)}
          <div className="max-w-xl text-xl"><h3 className="mb-5 text-3xl">La Ferme Guilhembaqué</h3><p>{fr ? 'Une ancienne ferme réhabilitée autour de la transition écologique, un espace de vie et d’expérimentation collective. Le festival s’inscrit dans cette démarche : faire du cinéma autrement, dans un lieu qui expérimente d’autres manières d’habiter et de créer ensemble.' : 'A former farm transformed around ecological transition, a space for collective life and experimentation. The festival extends this approach: making cinema differently in a place exploring other ways to live and create together.'}</p><Link href="/ourhistory#home" className="mt-6 inline-block underline">La Ferme ↗</Link></div>
        </div>
      </section>
      <section ref={film} id="echo-programme" className={reduced ? 'relative py-20' : 'relative md:h-[200vh]'}>
        <div className={reduced ? 'px-6' : 'overflow-hidden px-6 py-20 md:sticky md:top-24 md:h-[calc(100vh-6rem)]'}>
          <h2 className="echo-serif text-5xl md:text-8xl">{fr ? 'En cours de montage.' : 'In the editing room.'}</h2><p className="mt-6 text-xl">{fr ? 'Le programme du festival est à venir.' : 'The festival programme is coming soon.'}</p>
          <motion.div style={{ x: reduced ? '0%' : filmX }} className="echo-film mt-12 hidden w-[180%] gap-5 md:flex">{['01','02','03','04','05'].map(frame => <div key={frame} className="flex aspect-video flex-1 items-center justify-center border border-current text-4xl opacity-70">{frame}</div>)}</motion.div>
          <div className="echo-film mt-10 flex aspect-video items-center justify-center border border-current md:hidden">COMING SOON</div>
        </div>
      </section>
      <section id="echo-lab" className="echo-paper relative bg-[#aa6028] px-6 py-24 md:px-16">
        <p>27.02 — 09.03.2027</p><h2 className="echo-serif my-8 text-6xl md:text-[10vw]">ECOCINEMA LAB.</h2>
        <div className="grid items-start gap-10 md:grid-cols-2">{lab?.mainImage?.asset && <motion.div initial={reduced ? false : { rotate: -8, y: 60 }} whileInView={{ rotate: -2, y: 0 }} viewport={{ once: true }} className="relative aspect-[4/5] border-8 border-[#f1e8d5]"><Image src={urlForImage(lab.mainImage.asset).width(1000).url()} alt={lab.mainImage.alt || 'Ecocinema Lab'} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-contain" /></motion.div>}<div><p className="mb-8 text-4xl font-bold">{fr ? '0 % IA. 100 % CRÉATIVITÉ.' : '0% AI. 100% CREATIVITY.'}</p><OfferDetails offer={lab} fr={fr} path={labPath} /><div className="mt-8"><Apply offer={lab} path={labPath} label={fr ? 'Postuler au Lab' : 'Apply to the Lab'} closed={closed} /></div></div></div>
      </section>
      <section id="echo-visit" className="echo-paper bg-[#f7eb78] px-6 py-24 text-[#283225] md:px-16"><div className="mx-auto max-w-5xl border-y-2 border-dashed border-current py-12"><p>03 — 07.03.2027 / LAROIN</p><h2 className="echo-serif my-8 text-5xl md:text-8xl">{fr ? 'Infos pratiques' : 'Practical information'}</h2><OfferDetails offer={festival} fr={fr} path={festivalPath} /><div className="mt-8"><Apply offer={festival} path={festivalPath} label={fr ? 'Soumettre un film' : 'Submit a film'} closed={closed} /></div></div></section>
      <section id="echo-partners" className="px-6 py-24 text-center"><p className="uppercase tracking-widest">{fr ? 'Un festival porté par' : 'A festival by'}</p><h2 className="echo-serif my-8 text-6xl">Rakonto</h2><p>{fr ? 'Partenaires — à venir' : 'Partners — coming soon'}</p></section>
      <footer className="echo-paper flex flex-wrap items-end justify-between gap-8 bg-[#f7eb78] px-6 py-12 text-[#283225] md:px-16"><div className="relative h-28 w-56"><Image src="/echo/logo-green.webp" alt="Ec(h)o Film Festival" fill sizes="224px" className="object-contain" /></div><a href="https://www.instagram.com/echofilmfestival/">Instagram ↗</a><Link href="/">← Rakonto</Link></footer>
    </main>
  );
}
