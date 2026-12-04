'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IEngagementCard } from '../../../types';
import SectionContainer from '../global/SectionContainer';

export default function WorkWithUs({ cards }: { cards?: IEngagementCard[] }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduceMotion = useReducedMotion();

  const defaults = [
    {
      href: '/offers',
      titleFr: 'Rejoindre une opportunité',
      titleEn: 'Join an opportunity',
      descriptionFr: 'Échanges, formations, volontariat et résidences.',
      descriptionEn: 'Exchanges, training, volunteering and residencies.',
      number: '01',
    },
    {
      href: '/projects',
      titleFr: 'Explorer nos projets',
      titleEn: 'Explore our projects',
      descriptionFr: 'Découvrez ce que nous imaginons et créons ensemble.',
      descriptionEn: 'Discover what we imagine and create together.',
      number: '02',
    },
    {
      href: '/services',
      titleFr: 'Collaborons ensemble',
      titleEn: 'Let’s collaborate',
      descriptionFr: 'Art, éducation et audiovisuel au service de vos projets.',
      descriptionEn: 'Art, education and audiovisual expertise for your projects.',
      number: '03',
    },
    {
      href: '/community',
      titleFr: 'Rejoindre la communauté',
      titleEn: 'Join the community',
      descriptionFr: 'Échangez, partagez vos créations et imaginez des projets ensemble.',
      descriptionEn: 'Connect, share your creations and imagine projects together.',
      number: '04',
    },
  ];

  const paths = cards?.length ? cards.map((card, index) => ({ ...card, number: String(index + 1).padStart(2, '0') })) : defaults;

  return (
    <SectionContainer className="py-12 md:py-20 bg-primary brand-lens-texture">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="mb-6 md:mb-10"
      >
        <p className="font-josefin uppercase tracking-widest text-background mb-3">
          {fr ? 'À vous de choisir' : 'Find your way'}
        </p>
        <h2 className="font-francoisOne uppercase text-3xl md:text-4xl leading-tight text-background">
          {fr ? 'Comment participer ?' : 'How to get involved'}
        </h2>
      </motion.div>
      <nav aria-label={fr ? 'Parcours sur le site' : 'Explore Rakonto'}>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
          {paths.map((path, index) => (
            <motion.div
              key={path.href}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: 'easeOut', delay: reduceMotion ? 0 : index * 0.1 }}
              className="h-full"
            >
              <Link
                href={path.href}
                className="group flex h-full min-h-[205px] flex-col justify-between border border-background/50 bg-background p-5 md:p-6 text-primary transition-all duration-300 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-lg hover:bg-tertiary hover:text-forest-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                <span className="font-josefin text-sm opacity-70">{path.number}</span>
                <div className="mt-6">
                  <h3 className="font-francoisOne uppercase text-xl md:text-2xl leading-tight mb-3">
                    {fr ? path.titleFr : path.titleEn}
                  </h3>
                  <p className="font-josefin text-sm leading-relaxed">
                    {fr ? path.descriptionFr : path.descriptionEn}
                  </p>
                </div>
                <span aria-hidden="true" className="mt-5 font-josefin text-xl self-end transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </nav>
    </SectionContainer>
  );
}
