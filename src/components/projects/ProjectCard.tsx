'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import HoverFadeEffect from '../animated/HoverFadeEffect';
import { IProject } from '../../../types';
import urlForImage from '../../../sanity/lib/image';

function ProjectCard({ item }: { item: IProject }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduceMotion = useReducedMotion();
  const imageSrc = item.mainImage?.asset
    ? urlForImage(item.mainImage.asset).width(900).height(900).fit('crop').url()
    : null;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="group h-full overflow-hidden border border-primary/30 transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg"
    >
      {imageSrc && (
        <div className="relative aspect-square w-full overflow-hidden bg-primary/5">
          <HoverFadeEffect
            compact
            flushCorners
            link={`/projects/${item.slug.current}`}
            itemId={item._id}
            backgroundImage={imageSrc}
            altImage={item.mainImage.alt || (fr ? item.title : item.titleEn)}
            className="h-full w-full text-textColor"
          >
            <span className="block max-h-40 overflow-hidden text-ellipsis font-josefin text-base md:text-lg leading-relaxed text-primary text-center">
              {fr ? item.descriptionFR : item.descriptionEN}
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
            {item.categories?.filter(Boolean).map((category) => (
              <span key={`field-${category._id}`} className="rounded-full border border-primary px-3 py-1 text-xs text-primary">
                {fr ? category.titleFr : category.titleEn}
              </span>
            ))}
            {item.subjects?.filter(Boolean).map((subject) => (
              <span key={`theme-${subject._id}`} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                {fr ? subject.titleFr : subject.titleEn}
              </span>
            ))}
          </div>
          <h2 className="font-francoisOne text-primary text-xl md:text-2xl leading-tight mb-3">
            {fr ? item.title : item.titleEn}
          </h2>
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
