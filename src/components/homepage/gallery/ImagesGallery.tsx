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
  'md:col-span-3 md:row-span-2 aspect-[3/4] md:aspect-auto',
  'md:col-span-6 aspect-video md:aspect-auto',
  'md:col-span-3 md:row-span-2 aspect-[3/4] md:aspect-auto md:translate-y-6',
  'md:col-span-6 aspect-video md:aspect-auto',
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
      <h2 className="mb-8 font-francoisOne text-4xl uppercase leading-tight text-primary md:text-5xl">
        {fr ? 'Moments de Rakonto' : 'Moments of Rakonto'}
      </h2>
      {isModal.isOpen && isModal.image && (
        <ModalGallery gallery={data.gallery} setIsModal={setIsModal} isModal={isModal} isAnimated={isAnimated} />
      )}
      <div className="grid grid-cols-2 gap-3 md:auto-rows-[clamp(130px,15vw,240px)] md:grid-cols-12 md:gap-4 md:pb-6">
        {data.gallery.map((item, index) => (
          <motion.button
            type="button"
            key={item.asset._ref}
            onClick={() => setIsModal({ isOpen: true, image: item })}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className={`group relative min-h-0 overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${layouts[index % 4]}`}
          >
            <Image src={urlForImage(item.asset).width(1200).url()} alt={item.alt || (fr ? 'Moment de Rakonto' : 'Rakonto moment')} fill sizes="(min-width: 768px) 50vw, 50vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
          </motion.button>
        ))}
      </div>
    </section>
  );
}

export default ImagesGallery;
