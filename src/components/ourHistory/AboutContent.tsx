'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { animate, motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { Block, ITeam, IOurHistoryTextSection, SanityImage } from '../../../types';
import urlForImage from '../../../sanity/lib/image';
import Body from '../articles/Body';

interface Milestone {
  _key: string;
  date: string;
  titleEn: string;
  titleFr: string;
  textEn: string;
  textFr: string;
  image?: SanityImage;
}

interface Props {
  banner: { introImage: SanityImage };
  sections: IOurHistoryTextSection[];
  roots: IOurHistoryTextSection;
  mission: { TextEn: Block[]; textFr: Block[]; TextEn2: Block[]; textFr2: Block[] };
  history: { Dates?: Milestone[] };
  team: ITeam[];
}

const categories = [
  { id: 'coordination', en: 'Coordination', fr: 'Coordination' },
  { id: 'board', en: 'Executive board', fr: 'Bureau associatif' },
  { id: 'operational', en: 'Volunteers & interns', fr: 'Volontaires et stagiaires' },
  { id: 'other', en: 'Other members', fr: 'Autres membres' },
];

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
  return <motion.span onViewportEnter={() => setVisible(true)} viewport={{ once: true }}>{fr ? formatted.replace('.', ',') : formatted}{percent && (fr ? ' %' : '%')}</motion.span>;
}

function HomePhoto({ image, className, caption }: { image?: SanityImage; className: string; caption: string }) {
  const reduced = useReducedMotion();
  if (!image?.asset) return null;
  return <motion.figure className={className} initial={reduced ? false : { opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.85, ease: 'easeOut' }}><Photo image={image} className="aspect-[4/3] md:aspect-[var(--home-ratio,4/3)]" /><figcaption className="mt-2 text-xs tracking-wide text-primary">{caption}</figcaption></motion.figure>;
}

function Photo({ image, className }: { image?: SanityImage; className: string }) {
  if (!image?.asset) return null;
  return <div className={`relative overflow-hidden ${className}`}><Image src={urlForImage(image.asset).width(1600).url()} alt={image.alt || ''} fill className="object-cover" sizes="(max-width: 768px) 100vw, 60vw" /></div>;
}

export default function AboutContent({ banner, sections, roots, mission, history, team }: Props) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduced = useReducedMotion();
  const [dateIndex, setDateIndex] = useState(0);
  const [category, setCategory] = useState('all');
  const dates = history.Dates || [];
  const date = dates[dateIndex];
  const heading = 'font-francoisOne text-3xl md:text-5xl leading-tight';
  const label = 'font-josefin uppercase tracking-widest text-sm mb-4';
  const inner = 'max-w-content mx-auto px-5 md:px-10 xl:px-12';
  const group = (member: ITeam) => member.teamGroup || 'other';
  return (
    <main className="w-full pt-28 font-josefin">
      <section className={`${inner} pb-12 md:pb-20`}>
        <div className="border-t border-secondary pt-10">
          <p className={`${label} text-primary`}>06 / {fr ? 'Notre maison' : 'Our home'} — Laroin, France</p>
          <div className="flex items-center justify-between gap-6 mb-10">
            <h2 className="font-francoisOne text-primary text-5xl md:text-7xl xl:text-8xl leading-tight">{fr ? 'Un lieu où' : 'A place to'}<br /><span className="bg-[#febe10] px-2">{fr ? 'prendre racine.' : 'call home.'}</span></h2>
            <svg viewBox="0 0 100 100" className="w-20 md:w-36 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <ellipse cx="50" cy="50" rx="18" ry="46" /><ellipse cx="50" cy="50" rx="18" ry="46" transform="rotate(45 50 50)" /><ellipse cx="50" cy="50" rx="18" ry="46" transform="rotate(90 50 50)" /><ellipse cx="50" cy="50" rx="18" ry="46" transform="rotate(135 50 50)" />
            </svg>
          </div>
          <div className="relative">
            <HomePhoto image={roots.image} className={`relative [--home-ratio:16/9] ${roots.homePhotos?.[0]?.asset ? 'md:w-4/5' : 'w-full'}`} caption="01 — La Ferme Guilhembaqué · Laroin, France" />
            {roots.homePhotos?.[0]?.asset && <HomePhoto image={roots.homePhotos[0]} className="relative z-10 w-4/5 ml-auto -mt-6 md:w-1/3 md:-mt-40 bg-background p-2 md:p-3 [--home-ratio:3/4]" caption={fr ? '02 — Les matières' : '02 — Materials'} />}
          </div>
          <div className="max-w-3xl md:ml-[8%] py-10 md:py-16 space-y-5 text-lg">
            <h3 className="font-francoisOne text-3xl md:text-5xl text-primary">La Ferme Guilhembaqué</h3>
            <p>{fr ? 'Depuis nos premiers projets à Laroin, nous avons vu la Ferme Guilhembaqué prendre forme, se transformer et devenir un lieu de vie et d’expérimentation.' : 'Since our first projects in Laroin, we have watched La Ferme Guilhembaqué take shape, transform and become a place for living and experimenting together.'}</p>
            <p>{fr ? 'En 2027, nous y installons nos bureaux, avec une immense fierté de pouvoir habiter et contribuer à faire vivre un lieu qui incarne notre vision des futurs désirables.' : 'In 2027, we are moving our offices here, immensely proud to make our home in a place that embodies our vision of desirable futures and to contribute to its collective life.'}</p>
          </div>
          <div className="grid md:grid-cols-12 gap-5 md:gap-8 items-start">
            <HomePhoto image={roots.homePhotos?.[1]} className="md:col-span-5 md:mt-16 [--home-ratio:3/4]" caption={fr ? '03 — Le vivant' : '03 — Living things'} />
            <HomePhoto image={roots.homePhotos?.[2]} className="md:col-span-7 [--home-ratio:16/10]" caption={fr ? '04 — Faire ensemble' : '04 — Doing things together'} />
            <motion.div initial={reduced ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative md:col-start-5 md:col-span-8 bg-primary text-background brand-lens-texture p-8 md:p-12">
              <h3 className="font-francoisOne text-3xl md:text-5xl leading-tight">{fr ? 'Là où les ' : 'Where '}<span className="text-[#febe10]">{fr ? 'futurs désirables' : 'desirable futures'}</span>{fr ? ' prennent forme.' : ' take shape.'}</h3>
            </motion.div>
          </div>
          <div className="max-w-3xl mx-auto py-10 md:py-16 text-lg"><p>{fr ? 'Un lieu où la culture, l’écologie et le lien social ne sont pas des mondes séparés, mais les dimensions d’une même aventure collective. Un espace où l’on peut expérimenter d’autres manières de vivre, de créer et de faire ensemble. Où l’on peut se permettre d’imaginer, mais aussi commencer à construire, un avenir en harmonie avec les autres et notre planète.' : 'A place where culture, ecology and social connection are not separate worlds, but dimensions of the same collective adventure. A space to experiment with other ways of living, creating and doing things together. Where we can allow ourselves to imagine, and begin to build, a future in harmony with one another and our planet.'}</p></div>
          <div className="grid md:grid-cols-12 gap-5 md:gap-8 items-start">
            <HomePhoto image={roots.homePhotos?.[3]} className="md:col-span-7 md:mt-10 [--home-ratio:16/10]" caption={fr ? '05 — Habiter autrement' : '05 — Living differently'} />
            <HomePhoto image={roots.homePhotos?.[4]} className="md:col-span-5 [--home-ratio:4/3]" caption={fr ? '06 — Expérimenter' : '06 — Experimenting'} />
          </div>
        </div>
      </section>
      <section className="bg-apple-light py-12 md:py-20"><div className={inner}><h2 className={`${heading} text-primary mb-6`}>{fr ? 'Faites partie de l’histoire.' : 'Be part of the story.'}</h2><Link href="/community" className="rakonto-button rakonto-button-primary">{fr ? 'Rejoindre la communauté' : 'Join the community'} →</Link></div></section>
    </main>
  );
}
