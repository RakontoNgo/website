'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useScroll, useReducedMotion, useMotionValueEvent } from 'framer-motion';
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
  const reduceMotion = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const [isModal, setIsModal] = useState<{ isOpen: boolean; image: SanityImage | null }>({ isOpen: false, image: null });
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const el = strip.current;
    if (!el) return undefined;
    const measure = () => setTravel(window.innerWidth >= 768 ? Math.max(0, el.scrollWidth - el.clientWidth) : 0);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [data.gallery.length]);

  useMotionValueEvent(scrollYProgress, 'change', value => {
    if (!reduceMotion && travel > 0 && strip.current) {
      strip.current.scrollLeft = value * travel;
    }
  });

  useEffect(() => {
    handleAnimate(setIsAnimated);
  }, [isModal.image]);

  return (
    <>
      {isModal.isOpen && isModal.image && (
        <ModalGallery gallery={data.gallery} setIsModal={setIsModal} isModal={isModal} isAnimated={isAnimated} />
      )}
      <section ref={section} aria-label={fr ? 'Galerie photographique' : 'Photo gallery'} className="my-12 w-full md:my-20" style={!reduceMotion && travel > 0 ? { height: `calc(70vh + ${travel}px)` } : undefined}>
        <div className="md:sticky md:top-20">
          <div ref={strip} className="flex w-full snap-x snap-proximity items-center gap-2 overflow-x-auto px-5 py-3 md:gap-3 md:px-0 md:snap-none">
            {data.gallery.map((item, index) => (
              <button type="button" key={item.asset._ref} onClick={() => setIsModal({ isOpen: true, image: item })} className={`group relative h-[48vh] max-h-[540px] shrink-0 snap-center overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary md:h-[60vh] ${index % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
                <Image src={urlForImage(item.asset).width(1200).url()} alt={item.alt || (fr ? 'Moment de Rakonto' : 'Rakonto moment')} fill sizes="(min-width: 768px) 65vw, 90vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default ImagesGallery;
