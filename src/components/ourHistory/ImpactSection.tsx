'use client';

import { useEffect, useState } from 'react';
import { animate, motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

function ImpactNumber({ value, fr = false, percent = false }: { value: number; fr?: boolean; percent?: boolean }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [number, setNumber] = useState(value);
  useEffect(() => {
    if (!visible || reduced) return undefined;
    const controls = animate(0, value, { duration: 1.5, ease: 'easeOut', onUpdate: setNumber });
    return () => controls.stop();
  }, [visible, reduced, value]);
  const formatted = (reduced || !visible ? value : number).toFixed(percent ? 1 : 0);
  return <motion.span onViewportEnter={() => setVisible(true)} viewport={{ once: true }}>{fr ? formatted.replace('.', ',') : formatted}{percent && ((fr ? ' %' : '%'))}</motion.span>;
}


export default function ImpactSection({ editorial, numbered = false }: { editorial?: Record<string, string | number>; numbered?: boolean }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduced = useReducedMotion();
  const copy = (key: string, french: boolean, en: string, frenchText: string) => String(editorial?.[`${key}${french ? 'Fr' : 'En'}`] ?? (french ? frenchText : en));
  const metric = (key: string, fallback: number) => Number(editorial?.[key] ?? fallback);
  const heading = numbered ? 'font-francoisOne text-3xl md:text-5xl leading-tight' : 'font-francoisOne text-4xl md:text-5xl xl:text-6xl leading-tight';
  const label = 'font-josefin uppercase tracking-widest text-sm mb-4';
  const inner = 'max-w-content mx-auto px-5 md:px-10 xl:px-12';
  return (
      <section id="impact" className="scroll-mt-28 bg-primary text-background brand-lens-texture py-12 md:py-20">
        <div className={inner}>
          <p className={label}>{numbered && '04 / '}{copy('impact1', fr, "Our impact", "Notre impact")} — {copy('period', fr, '2025–2026', '2025–2026')}</p>
          <motion.h2 initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0, ease: 'easeOut' }} className={`${heading} mb-10`}>{copy('impact2', fr, "Small collective. ", "Un collectif. ")}<span className="text-[#febe10]">{copy('impact3', fr, "Big ambitions.", "De grandes ambitions.")}</span></motion.h2>
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 md:gap-5">
            <motion.div initial={reduced ? false : { opacity: 0, y: 35, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: reduced ? 0 : 0 }} whileHover={reduced ? undefined : { y: -4 }} className="relative overflow-hidden col-span-2 lg:col-span-7 bg-[#febe10] text-forest-dark p-6 md:p-10 min-h-[230px] flex flex-col justify-between">
              <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute right-0 bottom-0 w-1/2 h-full opacity-30" fill="none" stroke="currentColor" strokeWidth="2">
                <motion.circle cx="140" cy="110" r="90" initial={reduced ? false : { scale: 0.15, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: reduced ? 0 : 0 }} style={{ transformOrigin: '140px 110px' }} /><motion.circle cx="140" cy="110" r="70" initial={reduced ? false : { scale: 0.15, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: reduced ? 0 : 0.2 }} style={{ transformOrigin: '140px 110px' }} /><motion.circle cx="140" cy="110" r="50" initial={reduced ? false : { scale: 0.15, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: reduced ? 0 : 0.4 }} style={{ transformOrigin: '140px 110px' }} /><motion.circle cx="140" cy="110" r="30" initial={reduced ? false : { scale: 0.15, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: reduced ? 0 : 0.6 }} style={{ transformOrigin: '140px 110px' }} />
              </svg>
              <p className="relative font-francoisOne text-7xl md:text-9xl leading-none"><ImpactNumber value={metric('participations', 251)} /></p>
              <p className="relative text-xl md:text-2xl font-bold">{copy('impact4', fr, "In-person participations", "Participations physiques")}</p>
            </motion.div>
            <motion.div initial={reduced ? false : { opacity: 0, y: 35, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: reduced ? 0 : 0.12 }} whileHover={reduced ? undefined : { y: -4 }} className="col-span-2 lg:col-span-5 bg-forest-dark p-6 md:p-8 flex items-center gap-5">
              <svg viewBox="0 0 120 120" className="w-2/5 shrink-0" aria-hidden="true">
                <circle cx="60" cy="60" r="48" fill="none" stroke="#91c98c" strokeOpacity=".35" strokeWidth="12" />
                <motion.circle cx="60" cy="60" r="48" fill="none" stroke="#febe10" strokeWidth="12" initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: metric('inclusion', 60.6) / 100 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.6, ease: 'easeOut' }} transform="rotate(-90 60 60)" />
                <circle cx="60" cy="60" r="19" fill="#91c98c" />
              </svg>
              <div><p className="font-francoisOne text-4xl md:text-6xl text-[#febe10]"><ImpactNumber value={metric('inclusion', 60.6)} fr={fr} percent /></p><p className="mt-3">{copy('impact5', fr, "Participations by people with fewer opportunities", "Participations de personnes ayant moins d’opportunités")}</p></div>
            </motion.div>
            {[
              { value: String(metric('artworks', 94)), en: copy('impact7', false, "Artworks created", "Œuvres artistiques créées"), fr: copy('impact7', true, "Artworks created", "Œuvres artistiques créées"), style: 'bg-apple-light text-forest-dark' },
              { value: String(metric('projects', 22)), en: copy('impact8', false, "International projects", "Projets internationaux"), fr: copy('impact8', true, "International projects", "Projets internationaux"), style: 'bg-[#dd6d48] text-forest-dark' },
              { value: String(metric('countries', 10)), en: copy('impact9', false, "Countries hosting projects", "Pays accueillant des projets"), fr: copy('impact9', true, "Countries hosting projects", "Pays accueillant des projets"), style: 'bg-forest-dark text-background' },
              { value: String(metric('resources', 7)), en: copy('impact10', false, "Educational works created", "Ressources éducatives créées"), fr: copy('impact10', true, "Educational works created", "Ressources éducatives créées"), style: 'bg-background text-primary' },
            ].map((item, index) => <motion.div initial={reduced ? false : { opacity: 0, y: 35, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: reduced ? 0 : 0.22 + index * 0.1 }} whileHover={reduced ? undefined : { y: -4 }} key={item.en} className={`lg:col-span-3 p-5 md:p-7 min-h-[160px] flex flex-col justify-between ${item.style}`}><p className="font-francoisOne text-5xl md:text-7xl leading-none"><ImpactNumber value={Number(item.value)} /></p><p className="mt-4 font-bold">{fr ? item.fr : item.en}</p></motion.div>)}
          </div>
          <p className="mt-6 text-sm">{copy('impact6', fr, "Annual activity figures · September 2025 – August 2026", "Bilan de l’exercice associatif · Septembre 2025 – août 2026")}</p>
        </div>
      </section>
  );
}
