'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

const chapters = [
  ['Les histoires qu’on raconte', 'The stories we tell', 'Quelles voix entend-on ? Quelles histoires restent à raconter ?', 'Whose voices do we hear? Which stories remain untold?'],
  ['La façon dont on regarde', 'The way we look', 'D’autres rythmes, d’autres temporalités, d’autres façons de filmer.', 'Different rhythms, temporalities and ways of filming.'],
  ['La manière dont on fait des films', 'The way we make films', 'Réutiliser, expérimenter, fabriquer à la main, produire avec moins.', 'Reuse, experiment, craft by hand and produce with less.'],
  ['Les futurs qu’on imagine', 'The futures we imagine', 'Des alternatives et des futurs désirables encore à inventer.', 'Alternatives and desirable futures yet to be imagined.'],
  ['Les liens qu’on crée', 'The connections we create', 'On pousse les tables, on installe un écran et on invite les voisins.', 'We move the tables, set up a screen and invite our neighbours.'],
];

export default function EchoFestivalPage() {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduced = useReducedMotion();
  const reveal = { initial: reduced ? false as const : { opacity: 0, y: 35 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: reduced ? 0 : 0.8 } };
  return (
    <main className="echo-world w-full bg-[#283225] text-[#f7eb78]">
      <nav aria-label={fr ? 'Navigation du festival' : 'Festival navigation'} className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4 border-b border-current bg-[#283225] px-5 py-4 md:px-12">
        <Link href="/" className="text-sm">← Rakonto</Link>
        <a href="#echo-top" className="relative block h-12 w-28"><Image src="/echo/logo-yellow.webp" alt="Ec(h)o Film Festival" fill className="object-contain" sizes="112px" /></a>
        <div className="flex flex-wrap gap-4 text-sm"><a href="#echo-manifesto">{fr ? 'Le festival' : 'The festival'}</a><a href="#echo-programme">Programme</a><a href="#echo-lab">Lab</a><a href="#echo-visit">Infos</a></div>
      </nav>
      <section id="echo-top" className="echo-grain relative flex min-h-[85vh] flex-col justify-between overflow-hidden px-6 py-12 md:px-16">
        <div className="flex justify-between text-sm uppercase tracking-widest"><span>{fr ? 'Première édition' : 'First edition'}</span><span>Laroin · France</span></div>
        <motion.div initial={reduced ? false : { opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : 1.1 }} className="relative my-12">
          <h1 className="relative mx-auto h-[min(48vw,460px)] min-h-[180px] w-full max-w-6xl"><Image src="/echo/logo-yellow.webp" alt="Ec(h)o Film Festival" fill priority sizes="90vw" className="object-contain" /></h1>
        </motion.div>
        <div className="flex flex-wrap items-end justify-between gap-6"><p className="text-3xl md:text-6xl">03 — 07.03.2027</p><p className="echo-frame px-8 py-5 uppercase">{fr ? 'Entrée gratuite' : 'Free entry'}</p></div>
      </section>
      <section id="echo-manifesto" className="echo-grain echo-yellow bg-[#f7eb78] px-6 py-24 text-[#283225] md:px-16 md:py-36">
        <motion.div initial={reduced ? false : { scaleX: 0.5 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} className="relative mb-8 h-24 w-36"><Image src="/echo/parentheses-green.webp" alt="" fill sizes="144px" className="object-contain" /></motion.div>
        <motion.h2 initial={reveal.initial} whileInView={reveal.whileInView} viewport={reveal.viewport} transition={reveal.transition} className="max-w-6xl text-4xl leading-tight tracking-tight md:text-8xl">{fr ? 'Un festival d’écocinéma, au-delà de ce qu’on raconte à l’écran.' : 'An ecocinema festival that goes beyond what we tell on screen.'}</motion.h2>
        <p className="ml-auto mt-16 max-w-2xl text-xl md:text-3xl">{fr ? 'L’écocinéma ne se limite pas aux documentaires sur la nature ou aux films qui dénoncent la crise écologique. C’est aussi une façon de penser le cinéma dans son ensemble.' : 'Ecocinema is not limited to nature documentaries or films that denounce the ecological crisis. It is also a way of rethinking cinema as a whole.'}</p>
      </section>
      <section className="echo-grain px-6 py-20 md:px-16">
        <p className="mb-12 uppercase tracking-widest">{fr ? 'Voici ce que nous questionnons' : 'This is what we question'}</p>
        {chapters.map((chapter, index) => <motion.article key={chapter[1]} initial={reveal.initial} whileInView={reveal.whileInView} viewport={reveal.viewport} transition={reveal.transition} className="grid min-h-[35vh] items-center gap-6 border-t border-[#f7eb78]/40 py-12 md:grid-cols-[1fr_3fr_2fr]"><div className="flex items-center gap-4"><span className="text-4xl">0{index + 1}</span><motion.div initial={reduced ? false : { scaleX: 0.45 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.9 }} className="relative h-20 w-20"><Image src="/echo/parentheses-yellow.webp" alt="" fill sizes="80px" className="object-contain" /></motion.div></div><h2 className="text-4xl font-bold uppercase tracking-tight md:text-6xl">{chapter[fr ? 0 : 1]}</h2><p className="text-xl">{chapter[fr ? 2 : 3]}</p></motion.article>)}
      </section>
      <section id="echo-programme" className="echo-grain echo-ochre bg-[#aa6028] px-6 py-24 text-[#f7eb78] md:px-16">
        <h2 className="text-5xl font-bold uppercase md:text-8xl">{fr ? 'Au programme' : 'What’s on?'}</h2>
        <p className="mt-8 max-w-3xl text-2xl">{fr ? 'Des courts-métrages venus d’ici et d’ailleurs, des projections, des rencontres avec des cinéastes, des ateliers et des moments à partager autour du cinéma.' : 'Short films from near and far, screenings, conversations with filmmakers, workshops and moments to share around cinema.'}</p>
        <div className="relative mt-8 h-12 w-24"><Image src="/echo/arrow-yellow.webp" alt="" fill sizes="96px" className="object-contain" /></div><p className="mt-10 border-t border-current pt-6 text-xl">{fr ? 'Programme détaillé à venir.' : 'Full programme coming soon.'}</p>
      </section>
      <section id="echo-lab" className="echo-paper bg-[#f1e8d5] px-6 py-24 text-[#283225] md:px-16">
        <p className="uppercase tracking-widest">27.02 — 09.03.2027</p><h2 className="my-8 text-5xl font-bold md:text-8xl">ECOCINEMA LAB</h2>
        <p className="max-w-3xl text-2xl">{fr ? '9 jours d’expérimentation autour du cinéma fait main et de la création collective, gratuit.' : '9 days of experimentation with handmade cinema and collective creation, for free.'}</p>
        <p className="my-12 text-4xl font-bold md:text-7xl">{fr ? '0 % IA. 100 % CRÉATIVITÉ.' : '0% AI. 100% CREATIVITY.'}</p>
        <Link href="/offers" className="inline-block border border-current px-6 py-4">{fr ? 'Découvrir les opportunités' : 'Explore opportunities'} ↗</Link>
      </section>
      <section id="echo-visit" className="echo-grain px-6 py-24 md:px-16"><h2 className="text-5xl font-bold md:text-8xl">LAROIN.</h2><p className="mt-8 max-w-3xl text-2xl">{fr ? 'À La Ferme Guilhembaqué et dans des espaces communaux, à quelques kilomètres de Pau. Tout le monde est bienvenu et toutes les activités sont gratuites.' : 'At La Ferme Guilhembaqué and community spaces, a few kilometres from Pau. Everyone is welcome and all activities are free.'}</p></section>
      <footer className="echo-grain echo-yellow flex flex-wrap items-end justify-between gap-8 border-t border-current bg-[#f7eb78] px-6 py-12 text-[#283225] md:px-16"><div><div className="relative h-28 w-56"><Image src="/echo/logo-green.webp" alt="Ec(h)o Film Festival" fill sizes="224px" className="object-contain" /></div><p>2027</p></div><a href="https://www.instagram.com/echofilmfestival/">Instagram ↗</a><Link href="/">← Rakonto</Link></footer>
    </main>
  );
}
