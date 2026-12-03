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


const details = [
  {
    headlineEn: 'Your project deserves to be seen, heard and remembered.',
    headlineFr: 'Votre projet mérite d’être vu, entendu et partagé.',
    audienceEn: 'For European and international project consortia, NGOs, foundations and research organisations.',
    audienceFr: 'Pour les consortiums de projets européens et internationaux, ONG, fondations et organismes de recherche.',
    formatsEn: ['Communication and dissemination strategies', 'Audience mapping and visual identity', 'Social media campaigns and content', 'Photography, video and dissemination resources'],
    formatsFr: ['Stratégie de communication et de dissémination', 'Identification des publics et identité visuelle', 'Campagnes et contenus pour les réseaux sociaux', 'Photographie, vidéo et supports de valorisation'],
    noteEn: 'We can join your consortium from the application stage or contribute as an external service provider for a defined mission.',
    noteFr: 'Nous pouvons rejoindre votre consortium dès la candidature ou intervenir comme prestataire externe pour une mission définie.',
    actionEn: 'Discuss your project',
    actionFr: 'Parlons de votre projet',
  },
  {
    headlineEn: 'Learn new skills. Share perspectives. Create change.',
    headlineFr: 'Apprendre, partager des perspectives et créer du changement.',
    audienceEn: 'Participatory training for organisations, teams and professionals working for social and ecological change.',
    audienceFr: 'Des formations participatives pour les organisations, équipes et professionnel·les engagé·es dans le changement social et écologique.',
    formatsEn: ['Digital storytelling and communication strategies', 'Photography and video for NGOs', 'Social media and ecological communication', 'Future narratives and creative non-formal education'],
    formatsFr: ['Narration numérique et stratégies de communication', 'Photographie et vidéo pour les ONG', 'Réseaux sociaux et communication écologique', 'Récits de futurs et pédagogies créatives'],
    noteEn: 'Every programme is designed with you: in the Pau area, at your organisation or potentially online. Duration, methods and content are adapted to your needs. Erasmus+ funding may be an option for eligible organisations, but is not guaranteed.',
    noteFr: 'Chaque programme est conçu avec vous : dans la région de Pau, dans votre organisation ou éventuellement en ligne. Durée, méthodes et contenus sont adaptés à vos besoins. Un financement Erasmus+ peut être envisageable selon votre éligibilité, sans garantie.',
    actionEn: 'Request a tailor-made training',
    actionFr: 'Demander une formation sur mesure',
  },
  {
    headlineEn: 'What futures are we imagining? And whose futures are missing?',
    headlineFr: 'Quels futurs imaginons-nous ? Et quels futurs restent invisibles ?',
    audienceEn: 'For festivals, artistic residencies, art schools, universities and cultural institutions.',
    audienceFr: 'Pour les festivals, résidences artistiques, écoles d’art, universités et institutions culturelles.',
    formatsEn: ['Talk or lecture (60–90 minutes)', 'Participatory workshop (3 hours to 1 day)', 'Creative laboratory (2–3 days or longer)'],
    formatsFr: ['Conférence ou intervention (60 à 90 minutes)', 'Atelier participatif (3 heures à 1 journée)', 'Laboratoire créatif (2 à 3 jours ou plus)'],
    noteEn: 'We explore how cinema and popular culture shape dominant visions of the future, then create space to imagine alternatives together.',
    noteFr: 'Nous explorons comment le cinéma et la culture populaire façonnent les imaginaires dominants, puis ouvrons des espaces pour inventer ensemble d’autres récits.',
    actionEn: 'Bring this workshop to your event',
    actionFr: 'Inviter cet atelier à votre événement',
  },
  {
    headlineEn: 'Every meaningful project has a story worth telling.',
    headlineFr: 'Chaque projet porteur de sens a une histoire à raconter.',
    audienceEn: 'For NGOs, European projects, festivals and educational organisations.',
    audienceFr: 'Pour les ONG, projets européens, festivals et organisations éducatives.',
    formatsEn: ['Event photography and visual documentation', 'Aftermovies and short-form social media content', 'Interviews and mini-documentaries'],
    formatsFr: ['Photographie événementielle et documentation visuelle', 'Aftermovies et formats courts pour les réseaux sociaux', 'Entretiens et mini-documentaires'],
    noteEn: 'Our documentary approach is ethical, collaborative and centred on the people whose stories we share.',
    noteFr: 'Notre approche documentaire est éthique, collaborative et centrée sur les personnes dont nous partageons les histoires.',
    actionEn: 'Tell us about your project',
    actionFr: 'Racontez-nous votre projet',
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

        <div className="mt-20 space-y-16 md:space-y-20">
          {details.map((detail, index) => (
            <motion.section
              key={detail.headlineEn}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="grid gap-6 border-t border-primary/30 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-12"
            >
              <div>
                <p className="font-josefin text-sm text-primary mb-3">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h2 className="font-francoisOne text-2xl md:text-3xl text-primary mb-4">
                  {fr ? visibleOffers[index]?.titleFr || offers[index].titleFr : visibleOffers[index]?.titleEn || offers[index].titleEn}
                </h2>
                <p className="font-josefin text-lg leading-relaxed">
                  {fr ? detail.headlineFr : detail.headlineEn}
                </p>
              </div>
              <div className="font-josefin">
                <p className="leading-relaxed mb-5">{fr ? detail.audienceFr : detail.audienceEn}</p>
                <ul className="space-y-2 mb-6">
                  {(fr ? detail.formatsFr : detail.formatsEn).map((format) => (
                    <li key={format} className="flex gap-3">
                      <span className="text-primary" aria-hidden="true">—</span>
                      <span>{format}</span>
                    </li>
                  ))}
                </ul>
                <p className="leading-relaxed mb-7">{fr ? detail.noteFr : detail.noteEn}</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 border-b border-primary pb-1 font-bold text-primary transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {fr ? detail.actionFr : detail.actionEn}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.section>
          ))}
        </div>

        <motion.section
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 border-t border-primary pt-10 md:pt-14"
        >
          <p className="font-josefin uppercase tracking-widest text-primary mb-4">
            {fr ? 'Pourquoi Rakonto ?' : 'Why work with Rakonto?'}
          </p>
          <h2 className="font-francoisOne text-3xl md:text-5xl text-primary mb-6">
            {fr ? 'Plus qu’un prestataire.' : 'More than a service provider.'}
          </h2>
          <p className="font-josefin text-lg leading-relaxed max-w-3xl mb-8">
            {fr
              ? 'Rakonto est avant tout une association qui explore les futurs désirables à travers l’art, l’éducation non formelle et la création collective. Collaborer avec nous, c’est bénéficier de cette expérience tout en contribuant à faire vivre nos projets associatifs.'
              : 'Rakonto is first and foremost a nonprofit exploring desirable futures through art, non-formal education and collective creation. Working with us means drawing on that experience while helping sustain our community projects.'}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-primary px-6 py-3 font-josefin font-bold text-background transition-opacity hover:opacity-85"
          >
            {fr ? 'Collaborons ensemble' : 'Let’s work together'}
            <span aria-hidden="true">→</span>
          </Link>
        </motion.section>
      </div>
    </main>
  );
}
