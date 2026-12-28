'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import SectionContainer from '../global/SectionContainer';

export default function SupportUs() {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduced = useReducedMotion();
  return (
    <SectionContainer id="supportUs" className="bg-primary brand-lens-texture py-12 md:py-20">
      <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.7 }} className="relative z-10 max-w-5xl text-background">
        <p className="mb-5 font-josefin text-sm font-bold uppercase tracking-widest text-tertiary">{fr ? 'Une communauté en mouvement' : 'A community of changemakers'}</p>
        <h2 className="font-francoisOne text-4xl uppercase leading-tight md:text-5xl xl:text-6xl">{fr ? 'Construire ensemble des futurs désirables.' : 'Making desirable futures together.'}</h2>
        <p className="mt-6 max-w-2xl font-josefin text-lg">{fr ? 'Explorer de nouveaux récits, partager une création, participer à un projet ou lancer le vôtre : il y a une place pour vous chez Rakonto.' : 'Explore new narratives, share your creations, take part in a project or initiate your own: there is a place for you in Rakonto.'}</p>
        <Link href="/community" className="rakonto-button mt-8 border-tertiary bg-tertiary text-primary hover:bg-background">{fr ? 'Rejoindre la communauté' : 'Join the community'} ↗</Link>
      </motion.div>
    </SectionContainer>
  );
}
