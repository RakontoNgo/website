'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

const offers = [
  {
    titleEn: 'Project Communication & Dissemination',
    titleFr: 'Communication et diffusion de projets',
    textEn: 'Communication strategies, visual identities, campaigns and dissemination resources for European and international projects.',
    textFr: 'Stratégies de communication, identités visuelles, campagnes et ressources de diffusion pour les projets européens et internationaux.',
  },
  {
    titleEn: 'International Training Courses',
    titleFr: 'Formations internationales',
    textEn: 'Experiential training in digital storytelling, creative methods and non-formal education, including tailor-made programmes for teams.',
    textFr: 'Des formations participatives en narration numérique, pratiques créatives et éducation non formelle, dont des programmes sur mesure pour les équipes.',
  },
  {
    titleEn: 'Futures & Imagination Workshops',
    titleFr: 'Ateliers sur les futurs et les imaginaires',
    textEn: 'Talks, participatory workshops and creative labs exploring how art and media shape our visions of the future.',
    textFr: 'Conférences, ateliers participatifs et laboratoires créatifs pour explorer comment l’art et les médias façonnent nos visions du futur.',
  },
  {
    titleEn: 'Audiovisual Storytelling & Event Documentation',
    titleFr: 'Création audiovisuelle et documentation d’événements',
    textEn: 'Photography, short films, interviews and event documentation that make collective initiatives visible.',
    textFr: 'Photographie, courts métrages, entretiens et documentation d’événements pour rendre visibles les initiatives collectives.',
  },
];

interface ServiceImage {
  src: string;
  alt: string;
}

interface EditableService {
  id: string;
  titleEn: string;
  titleFr: string;
  textEn: string;
  textFr: string;
  image?: ServiceImage;
}

export default function ServicesContent({
  images,
  services,
}: {
  images: ServiceImage[];
  services: EditableService[];
}) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduceMotion = useReducedMotion();
  const visibleOffers: EditableService[] = services.length > 0
    ? services
    : offers.map((offer, index) => ({
        ...offer,
        id: `preview-${index}`,
        image: images[index],
      }));

  return (
    <main className="w-full px-4 md:px-6 pt-28 pb-20">
      <div className="w-full max-w-[1600px] mx-auto">
        <p className="font-josefin uppercase tracking-widest text-primary mb-4">Rakonto</p>
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="font-francoisOne uppercase text-4xl md:text-6xl text-primary mb-6"
        >
          {fr ? 'Collaborer avec nous' : 'Collaborate with us'}
        </motion.h1>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-josefin text-lg md:text-xl max-w-3xl mb-8"
        >
          {fr
            ? 'Nous mettons nos pratiques artistiques, pédagogiques et audiovisuelles au service d’organisations qui souhaitent créer, transmettre et imaginer autrement.'
            : 'We bring our artistic, educational and audiovisual practices to organisations seeking new ways to create, communicate and imagine.'}
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleOffers.map((offer, index) => (
            <motion.section
              key={offer.id}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: reduceMotion ? 0 : (index % 2) * 0.12, ease: "easeOut" }}
              className="group border border-primary rounded-xl overflow-hidden flex flex-col sm:flex-row min-h-[260px] transition-colors duration-300 hover:bg-primary/5"
            >
              {offer.image && (
                <div className="relative w-full h-44 sm:h-auto sm:w-[38%] sm:shrink-0">
                  <Image
                    src={offer.image.src}
                    alt={offer.image.alt}
                    fill
                    sizes="(min-width: 768px) 20vw, (min-width: 640px) 38vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-5 md:p-6 flex flex-col flex-1">
              <p className="font-josefin text-primary mb-2">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h2 className="font-francoisOne text-xl lg:text-2xl text-primary mb-3">
                {fr ? offer.titleFr : offer.titleEn}
              </h2>
              <p className="font-josefin text-sm lg:text-base leading-relaxed mb-5">
                {fr ? offer.textFr : offer.textEn}
              </p>
              <Link href="/contact" className="inline-block mt-auto font-josefin text-sm uppercase underline underline-offset-4 text-primary transition-opacity hover:opacity-70">
                {fr ? 'Parlons de votre projet' : 'Discuss your project'}
              </Link>
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </main>
  );
}
