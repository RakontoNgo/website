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
        <div className="mx-auto max-w-content columns-2 gap-4 md:columns-3 md:gap-8 xl:columns-4 xl:gap-10" onMouseLeave={() => setActive(null)}>
          {data.gallery.map((item, index) => (
            <button
              type="button"
              key={item.asset._ref}
              onMouseEnter={() => setActive(item.asset._ref)}
              onFocus={() => setActive(item.asset._ref)}
              onBlur={() => setActive(null)}
              onClick={() => setIsModal({ isOpen: true, image: item })}
              className={`relative mb-4 block w-full break-inside-avoid bg-background md:mb-8 xl:mb-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary motion-safe:transition-[transform,opacity] motion-safe:duration-300 ${active === item.asset._ref ? 'z-20 md:scale-[1.18]' : ''} ${index % 5 === 1 ? 'md:w-[85%] md:ml-auto' : ''} ${index % 5 === 3 ? 'md:w-[90%]' : ''} ${active && active !== item.asset._ref ? 'md:opacity-[.45]' : ''}`}
            >
              <Image src={urlForImage(item.asset).width(1200).url()} alt={item.alt || (fr ? 'Moment de Rakonto' : 'Rakonto moment')} width={1200} height={1200} sizes="(min-width: 1280px) 30vw, (min-width: 768px) 40vw, 50vw" className="block h-auto w-full object-contain" />
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

export default ImagesGallery;
