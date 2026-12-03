'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import HoverFadeEffect from '../animated/HoverFadeEffect';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IProject } from '../../../types';
import urlForImage from '../../../sanity/lib/image';

function ProjectCard({ item }: { item: IProject }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduceMotion = useReducedMotion();
  const imageSrc = item.mainImage?.asset
    ? urlForImage(item.mainImage.asset).width(900).height(560).fit('crop').url()
    : null;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="group h-full overflow-hidden rounded-xl border border-primary/30 transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg"
    >
      {imageSrc && (
        <div className="relative h-52 md:h-60 w-full overflow-hidden bg-primary/5">
          <HoverFadeEffect
            link={`/projects/${item.slug.current}`}
            itemId={item._id}
            backgroundImage={imageSrc}
            altImage={item.mainImage.alt || (fr ? item.title : item.titleEn)}
            className="h-full w-full text-textColor"
          >
            <span className="font-francoisOne text-xl text-primary text-center">
              {fr ? item.title : item.titleEn}
            </span>
          </HoverFadeEffect>
        </div>
      )}
      <Link
        href={`/projects/${item.slug.current}`}
        className="flex flex-1 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="mb-3 flex flex-wrap gap-2">
            {item.subjects?.slice(0, 2).map((subject) => (
              <span key={subject._id} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                {fr ? subject.titleFr : subject.titleEn}
              </span>
            ))}
          </div>
          <h2 className="font-francoisOne text-primary text-xl md:text-2xl leading-tight mb-3">
            {fr ? item.title : item.titleEn}
          </h2>
          <p className="text-sm leading-relaxed mb-5">
            {fr ? item.descriptionFR : item.descriptionEN}
          </p>
          <div className="mt-auto flex items-center justify-between gap-4 text-primary">
            <span className="text-sm">{item.projectYear?.year}</span>
            <span className="font-bold text-sm uppercase">
              {fr ? 'Découvrir le projet' : 'Explore project'} <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default ProjectCard;
