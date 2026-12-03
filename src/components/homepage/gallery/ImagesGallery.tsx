'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import handleAnimate from '@/utils/handleAnimate';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IHomeGalleryImage, SanityImage } from '../../../../types';
import urlForImage from '../../../../sanity/lib/image';
import ModalGallery from './ModalGallery';

interface IProps {
  data: IHomeGalleryImage;
}

function ImagesGallery({ data }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const [active, setActive] = useState<string | null>(null);
  const [isModal, setIsModal] = useState<{ isOpen: boolean; image: SanityImage | null }>({ isOpen: false, image: null });
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    handleAnimate(setIsAnimated);
  }, [isModal.image]);

  return (
    <>
      {isModal.isOpen && isModal.image && (
        <ModalGallery gallery={data.gallery} setIsModal={setIsModal} isModal={isModal} isAnimated={isAnimated} />
      )}
      <section aria-label={fr ? 'Galerie photographique' : 'Photo gallery'} className="my-12 w-full px-5 md:my-20 md:px-10 xl:px-12">
        <div className="mx-auto grid max-w-content grid-cols-3 gap-3 md:grid-cols-5 md:gap-6 xl:grid-cols-6 xl:gap-8" onMouseLeave={() => setActive(null)}>
          {data.gallery.map(item => (
            <button
              type="button"
              key={item.asset._ref}
              onMouseEnter={() => setActive(item.asset._ref)}
              onFocus={() => setActive(item.asset._ref)}
              onBlur={() => setActive(null)}
              onClick={() => setIsModal({ isOpen: true, image: item })}
              className={`relative aspect-[4/3] w-full bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary motion-safe:transition-[transform,opacity] motion-safe:duration-300 ${active === item.asset._ref ? 'z-20 md:scale-[1.65]' : ''} ${active && active !== item.asset._ref ? 'md:opacity-[.45]' : ''}`}
            >
              <Image src={urlForImage(item.asset).width(900).url()} alt={item.alt || (fr ? 'Moment de Rakonto' : 'Rakonto moment')} fill sizes="(min-width: 1280px) 28vw, (min-width: 768px) 33vw, 34vw" className="object-cover" />
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

export default ImagesGallery;
