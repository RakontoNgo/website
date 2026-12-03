'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useReducedMotion, useMotionValueEvent } from 'framer-motion';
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
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const [isModal, setIsModal] = useState<{ isOpen: boolean; image: SanityImage | null }>({ isOpen: false, image: null });
  const [isAnimated, setIsAnimated] = useState(false);

  useMotionValueEvent(scrollYProgress, 'change', value => {
    setActive(Math.min(data.gallery.length - 1, Math.max(0, Math.floor(value * data.gallery.length))));
  });

  useEffect(() => {
    handleAnimate(setIsAnimated);
  }, [isModal.image]);

  return (
    <>
      {isModal.isOpen && isModal.image && (
        <ModalGallery gallery={data.gallery} setIsModal={setIsModal} isModal={isModal} isAnimated={isAnimated} />
      )}
      <section ref={section} aria-label={fr ? 'Galerie photographique' : 'Photo gallery'} className="my-12 w-full md:my-20" style={!reduceMotion && data.gallery.length > 1 ? { height: `calc(85vh + ${(data.gallery.length - 1) * 55}vh)` } : undefined}>
        <div className="sticky top-20">
          <div className="relative h-[65vh] w-full overflow-hidden bg-background md:h-[78vh]">
            {data.gallery.map((item, index) => (
              <motion.button type="button" key={item.asset._ref} onClick={() => setIsModal({ isOpen: true, image: item })} initial={false} animate={{ opacity: index === active ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.65 }} tabIndex={index === active ? 0 : -1} aria-hidden={index !== active} className={`absolute inset-0 w-full ${index === active ? 'z-10' : 'pointer-events-none'}`}>
                <Image src={urlForImage(item.asset).width(1920).url()} alt={item.alt || (fr ? 'Moment de Rakonto' : 'Rakonto moment')} fill sizes="100vw" className="object-cover" />
              </motion.button>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 py-4">
            {data.gallery.map((item, index) => (
              <button type="button" key={item.asset._ref} aria-label={`${fr ? 'Photographie' : 'Photograph'} ${index + 1}`} aria-current={active === index ? 'true' : undefined} onClick={() => {
                setActive(index);
                if (!reduceMotion && section.current && data.gallery.length > 1) {
                  const el = section.current;
                  window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + (el.offsetHeight - window.innerHeight) * (index + 0.5) / data.gallery.length, behavior: 'smooth' });
                }
              }} className="flex h-8 w-6 items-center justify-center">
                <span className={`h-1 w-full ${active === index ? 'bg-primary' : 'bg-primary/20'}`} />
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default ImagesGallery;
