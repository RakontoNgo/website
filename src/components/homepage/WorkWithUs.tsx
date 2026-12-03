'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import SectionContainer from '../global/SectionContainer';

export default function WorkWithUs() {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduceMotion = useReducedMotion();

  const expertise = fr
    ? [
        'Communication de projets européens',
        'Formations internationales',
        'Ateliers d’imagination et de futurs',
        'Création audiovisuelle',
      ]
    : [
        'European project communication',
        'International training courses',
        'Futures & imagination workshops',
        'Audiovisual storytelling',
      ];

  return (
    <SectionContainer className="py-16 md:py-24">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16 border-t border-primary pt-10 md:pt-14"
      >
        <div>
          <p className="font-josefin uppercase tracking-widest text-primary mb-4">
            {fr ? 'Collaborer avec Rakonto' : 'Collaborate with Rakonto'}
          </p>
          <h2 className="font-francoisOne text-primary uppercase text-4xl md:text-5xl leading-tight">
            {fr ? 'Travailler avec nous' : 'Work with us'}
          </h2>
        </div>
        <div className="font-josefin">
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            {fr
              ? 'Nous mettons nos pratiques artistiques, éducatives et audiovisuelles au service de vos projets. Ensemble, imaginons d’autres façons de créer, de raconter et de transmettre.'
              : 'We bring our artistic, educational and audiovisual practices to your projects. Together, we can imagine new ways to create, tell stories and share knowledge.'}
          </p>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3 mb-8 text-primary">
            {expertise.map((item) => (
              <li key={item} className="border-b border-primary/30 pb-3">
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-primary text-background px-6 py-3 font-bold uppercase transition-opacity hover:opacity-85"
          >
            {fr ? 'Découvrir nos services' : 'Explore our services'}
          </Link>
        </div>
      </motion.div>
    </SectionContainer>
  );
}
