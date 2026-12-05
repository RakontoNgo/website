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
          <p className={`${label} text-primary`}>06 / {fr ? 'Notre maison' : 'Our home'}</p>
          <h2 className={`${heading} text-primary mb-3`}>La Ferme Guilhembaqué</h2>
          <p className="font-francoisOne text-2xl text-primary mb-8">{fr ? 'Un lieu où nos imaginaires prennent racine.' : 'A place where our imagination takes root.'}</p>
          <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <Photo image={roots.image} className="aspect-[16/9] md:aspect-[21/9]" />
            <p className="mt-3 text-sm text-primary">La Ferme Guilhembaqué · Laroin, France</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8 md:gap-14 mt-10 items-start">
            <div className="space-y-5 text-lg">
              <p>{fr ? 'Depuis nos premiers projets à Laroin, nous avons vu la Ferme Guilhembaqué prendre forme, se transformer et devenir un lieu de vie et d’expérimentation.' : 'Since our first projects in Laroin, we have watched La Ferme Guilhembaqué take shape, transform and become a place for living and experimenting together.'}</p>
              <p>{fr ? 'En 2027, nous y installons nos bureaux, avec une immense fierté de pouvoir habiter et contribuer à faire vivre un lieu qui incarne notre vision des futurs désirables.' : 'In 2027, we are moving our offices here, immensely proud to make our home in a place that embodies our vision of desirable futures and to contribute to its collective life.'}</p>
              <Photo image={roots.homePhotos?.[0]} className="aspect-[4/3]" />
            </div>
            <Photo image={roots.homePhotos?.[1]} className="aspect-[3/4] md:mt-10" />
          </div>
          <div className="max-w-3xl mx-auto text-center py-12 md:py-16 text-lg">
            <h3 className="font-francoisOne text-3xl md:text-5xl text-primary mb-6">{fr ? 'Là où les futurs désirables prennent forme.' : 'Where desirable futures take shape.'}</h3>
            <p>{fr ? 'Un lieu où la culture, l’écologie et le lien social ne sont pas des mondes séparés, mais les dimensions d’une même aventure collective. Un espace où l’on peut expérimenter d’autres manières de vivre, de créer et de faire ensemble. Où l’on peut se permettre d’imaginer, mais aussi commencer à construire, un avenir en harmonie avec les autres et notre planète.' : 'A place where culture, ecology and social connection are not separate worlds, but dimensions of the same collective adventure. A space to experiment with other ways of living, creating and doing things together. Where we can allow ourselves to imagine, and begin to build, a future in harmony with one another and our planet.'}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            {(roots.homePhotos || []).slice(2, 5).map((image, index) => <motion.div key={image.asset?._ref} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }}><Photo image={image} className="aspect-square" /></motion.div>)}
          </div>
        </div>
      </section>
      <section className="bg-apple-light py-12 md:py-20"><div className={inner}><h2 className={`${heading} text-primary mb-6`}>{fr ? 'Faites partie de l’histoire.' : 'Be part of the story.'}</h2><Link href="/community" className="rakonto-button rakonto-button-primary">{fr ? 'Rejoindre la communauté' : 'Join the community'} →</Link></div></section>
    </main>
  );
}
