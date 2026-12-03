'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import handleAnimate from '@/utils/handleAnimate';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IHomeGalleryImage, SanityImage } from '../../../../types';
import urlForImage from '../../../../sanity/lib/image';
import ModalGallery from './ModalGallery';

interface IProps {
  data: IHomeGalleryImage;
}

const layouts = [
  'md:col-start-1 md:col-span-5 md:row-span-3 md:rotate-[-3deg] aspect-[4/3] md:aspect-auto',
  'md:col-start-7 md:col-span-4 md:row-span-2 md:rotate-[4deg] aspect-[4/3] md:aspect-auto',
  'md:col-start-5 md:col-span-4 md:row-span-3 md:rotate-[-2deg] md:-mt-8 aspect-[3/4] md:aspect-auto',
  'md:col-start-10 md:col-span-3 md:row-span-2 md:rotate-[3deg] aspect-square md:aspect-auto',
];

function ImagesGallery({ data }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduceMotion = useReducedMotion();
  const [isModal, setIsModal] = useState<{ isOpen: boolean; image: SanityImage | null }>({ isOpen: false, image: null });
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    handleAnimate(setIsAnimated);
  }, [isModal.image]);

  return (
    <section className="mx-auto my-12 w-full max-w-content px-5 md:my-20 md:px-10 xl:px-12">
      <h2 className="mb-12 font-francoisOne text-4xl uppercase leading-tight text-primary md:text-5xl">
        {fr ? 'Moments de Rakonto' : 'Moments of Rakonto'}
      </h2>
      {isModal.isOpen && isModal.image && (
        <ModalGallery gallery={data.gallery} setIsModal={setIsModal} isModal={isModal} isAnimated={isAnimated} />
      )}
      <div className="relative grid grid-cols-2 items-stretch gap-5 md:auto-rows-[clamp(65px,8vw,125px)] md:grid-cols-12 md:gap-5 md:px-8 md:pb-12">
        {data.gallery.map((item, index) => (
          <motion.button
            type="button"
            key={item.asset._ref}
            onClick={() => setIsModal({ isOpen: true, image: item })}
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className={`group relative min-h-0 overflow-hidden border-[6px] border-background shadow-md hover:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${layouts[index % 4]}`}
          >
            <Image src={urlForImage(item.asset).width(1200).url()} alt={item.alt || (fr ? 'Moment de Rakonto' : 'Rakonto moment')} fill sizes="(min-width: 768px) 50vw, 50vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
          </motion.button>
        ))}
      </div>
    </section>
  );
}

export default ImagesGallery;
