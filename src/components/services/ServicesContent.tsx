'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { animate, motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import ScrollServiceImage from './ScrollServiceImage';

const offers = [
  {
    titleEn: 'Project Communication & Dissemination',
    titleFr: 'Communication et diffusion de projets',
    textEn: 'Communication strategies and creative content for European and international projects.',
    textFr: 'Stratégies de communication et contenus créatifs pour les projets européens et internationaux.',
  },
  {
    titleEn: 'International Training Courses',
    titleFr: 'Formations internationales',
    textEn: 'Tailor-made training in storytelling, creative practices and non-formal education.',
    textFr: 'Formations sur mesure en narration, pratiques créatives et éducation non formelle.',
  },
  {
    titleEn: 'Futures & Imagination Workshops',
    titleFr: 'Ateliers sur les futurs et les imaginaires',
    textEn: 'Talks and creative workshops to collectively imagine desirable futures.',
    textFr: 'Conférences et ateliers créatifs pour imaginer collectivement des futurs désirables.',
  },
  {
    titleEn: 'Audiovisual Storytelling & Event Documentation',
    titleFr: 'Création audiovisuelle et documentation d’événements',
    textEn: 'Photography and filmmaking to tell the stories behind your projects and events.',
    textFr: 'Photographie et vidéo pour raconter vos projets et événements.',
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
    bodyEn: ["Good communication does more than announce activities. It gives a project a recognisable voice, makes its ideas accessible and helps people understand why its results matter. We connect the story behind an initiative with the communities it hopes to reach.","Our approach brings strategy and creation together. From defining audiences and messages to designing visuals and producing engaging content, we look for formats that partners can reuse long after a campaign ends."],
    bodyFr: ["Une bonne communication ne se limite pas à annoncer des activités. Elle donne une voix reconnaissable à un projet, rend ses idées accessibles et permet de comprendre pourquoi ses résultats comptent. Nous relions l’histoire d’une initiative aux communautés qu’elle souhaite toucher.","Notre approche associe stratégie et création. De la définition des publics et des messages à la conception de visuels et de contenus engageants, nous privilégions des formats que les partenaires pourront réutiliser bien après la fin d’une campagne."],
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
    bodyEn: ["We believe people learn best when they can try things for themselves. Our training programmes combine practical exercises, peer exchange and creative experimentation, drawing on our experience in non-formal education, audiovisual creation and international cooperation.","Rather than offering a fixed catalogue, we begin by listening to your needs. We then co-design a programme with relevant tools, activities and time for reflection, so participants can apply what they learn in their own organisations."],
    bodyFr: ["Nous pensons que l’on apprend mieux en expérimentant. Nos formations associent exercices pratiques, échanges entre pairs et création collective, en s’appuyant sur notre expérience en éducation non formelle, création audiovisuelle et coopération internationale.","Plutôt que de proposer un catalogue figé, nous commençons par écouter vos besoins. Nous construisons ensuite avec vous un programme mêlant outils, activités et temps de réflexion, pour que les participant·es puissent réinvestir leurs apprentissages dans leurs organisations."],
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
    bodyEn: ["The future is often represented through stories of crisis, collapse or technological miracles. These images influence what we believe is possible. Our workshops invite people to question dominant narratives and imagine more diverse, just and desirable futures.","We use cinema, visual culture, conversation and collective artistic exercises to open new perspectives. Participants may explore familiar fictional worlds, invent alternative societies or create their own images and stories. The aim is not to predict tomorrow, but to expand what we can imagine and do today."],
    bodyFr: ["Le futur est souvent représenté à travers des récits de crise, d’effondrement ou de miracles technologiques. Ces images influencent ce que nous croyons possible. Nos ateliers invitent à interroger les récits dominants et à imaginer des futurs plus divers, plus justes et plus désirables.","Nous utilisons le cinéma, la culture visuelle, la discussion et la création collective pour ouvrir de nouvelles perspectives. Les participant·es peuvent explorer des univers de fiction, inventer d’autres sociétés ou créer leurs propres images et histoires. L’objectif n’est pas de prédire demain, mais d’élargir ce que nous pouvons imaginer et faire aujourd’hui."],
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
    bodyEn: ["A photograph or a film can tell much more than the highlights of an event. It can capture relationships, gestures and unexpected moments that give meaning to a collective experience. We work with organisations to find the stories that deserve attention and the visual language that best serves them.","Whether documenting a festival, following a project or creating a short film, we pay attention to context, consent and the people represented. Our images are intended to keep stories circulating, share learning and make initiatives visible beyond the moment in which they happen."],
    bodyFr: ["Une photographie ou un film peut raconter bien plus que les temps forts d’un événement. Il peut saisir les relations, les gestes et les moments inattendus qui donnent du sens à une expérience collective. Nous cherchons avec les organisations les histoires qui méritent d’être racontées et le langage visuel qui leur correspond.","Qu’il s’agisse de documenter un festival, de suivre un projet ou de réaliser un court métrage, nous accordons une attention particulière au contexte, au consentement et aux personnes représentées. Nos images sont pensées pour faire circuler les récits, partager les apprentissages et prolonger la visibilité des initiatives."],
    actionEn: 'Tell us about your project',
    actionFr: 'Racontez-nous votre projet',
  },
];

interface ServiceImage {
  src: string;
  detailSrc?: string;
  alt: string;
}

interface EditableService {
  id: string;
  titleEn: string;
  titleFr: string;
  textEn?: string;
  textFr?: string;
  shortDescriptionFr?: string;
  shortDescriptionEn?: string;
  image?: ServiceImage;
  details?: Partial<(typeof details)[number]> & { actionLink?: string };
}

function CommunicationNumber({ value, fr, decimals = 0, suffix = '' }: { value: number; fr: boolean; decimals?: number; suffix?: string }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [number, setNumber] = useState(value);
  useEffect(() => {
    if (!visible || reduced) return undefined;
    const controls = animate(0, value, { duration: 1.5, ease: 'easeOut', onUpdate: setNumber });
    return () => controls.stop();
  }, [visible, reduced, value]);
  return <motion.span onViewportEnter={() => setVisible(true)} viewport={{ once: true }}>{(reduced || !visible ? value : number).toLocaleString(fr ? 'fr-FR' : 'en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</motion.span>;
}

function CommunicationStats({ fr, compact = false }: { fr: boolean; compact?: boolean }) {
  const reduced = useReducedMotion();
  const stats = [
    { value: 1.17, decimals: 2, suffix: ' M', label: fr ? 'de vues' : 'views', style: 'bg-[#febe10] text-forest-dark col-span-2' },
    { value: 342000, label: fr ? 'personnes atteintes' : 'people reached', style: 'bg-apple-light text-forest-dark' },
    { value: 4083, label: fr ? 'nouveaux abonnés' : 'new followers', style: 'bg-[#dd6d48] text-forest-dark' },
    { value: 16.34, decimals: 2, suffix: fr ? ' %' : '%', label: fr ? 'taux d’engagement' : 'engagement rate', style: 'bg-forest-dark text-background col-span-2' },
  ];
  return <div className={compact ? "bg-primary text-background brand-lens-texture p-3 md:p-4" : "flex flex-col text-primary aspect-[4/5] md:aspect-[5/6]"}>
    <p className="font-josefin text-xs uppercase tracking-widest mb-2">{fr ? 'Notre communication en chiffres' : 'Our communication in numbers'}</p>
    <p className="font-josefin text-xs mb-3">{fr ? 'Septembre 2025 — Septembre 2026' : 'September 2025 — September 2026'}</p>
    <div className={`grid grid-cols-2 gap-2 md:gap-3 ${compact ? "" : "flex-1 grid-rows-[1.2fr_1fr_1fr]"}`}>
      {stats.map((stat, i) => <motion.div key={stat.label} initial={reduced ? false : { opacity: 0, y: 25, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : i * 0.12 }} whileHover={reduced ? undefined : { y: -4 }} className={`relative overflow-hidden min-w-0 flex flex-col justify-between ${compact ? 'p-3' : 'p-4 md:p-7'} ${stat.style}`}>
        {i === 0 && <svg viewBox="0 0 200 160" aria-hidden="true" className="absolute right-0 bottom-0 w-1/2 h-full opacity-30" fill="none" stroke="currentColor" strokeWidth="2">{[85,65,45,25].map((r,j)=><motion.circle key={r} cx="150" cy="85" r={r} initial={reduced ? false : {scale:0.15,opacity:0}} whileInView={{scale:1,opacity:1}} viewport={{once:true}} transition={{duration:reduced ? 0 : 1.1,delay:reduced ? 0 : j*0.15}} style={{transformOrigin:'150px 85px'}}/>)}</svg>}
        {i === 3 && <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute right-3 top-1/2 -translate-y-1/2 h-[80%] max-w-[25%]"><circle cx="50" cy="50" r="38" fill="none" stroke="#91c98c" strokeOpacity=".35" strokeWidth="10"/><motion.circle cx="50" cy="50" r="38" fill="none" stroke="#febe10" strokeWidth="10" initial={reduced ? false : {pathLength:0}} whileInView={{pathLength:0.1634}} viewport={{once:true}} transition={{duration:reduced ? 0 : 1.6,ease:'easeOut'}} transform="rotate(-90 50 50)"/></svg>}
        <div className={`relative font-francoisOne leading-none tracking-tight ${i === 3 ? 'text-[#febe10]' : ''} ${compact ? 'text-[clamp(1.4rem,2.5vw,3rem)]' : 'text-[clamp(1.8rem,4vw,4.8rem)]'}`}><CommunicationNumber value={stat.value} fr={fr} decimals={stat.decimals} suffix={stat.suffix}/></div>
        <p className={`relative font-josefin mt-2 font-bold leading-snug ${compact ? "text-sm" : "text-base md:text-lg"}`}>{stat.label}</p>
      </motion.div>)}
    </div>
  </div>;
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
  const [active, setActive] = useState(0);
  const visibleOffers: EditableService[] = offers.map((offer, index) => ({
    ...offer,
    ...(services[index] || {}),
    id: services[index]?.id || `preview-${index}`,
    image: services[index]?.image || images[index],
  }));

  const visibleDetails = details.map((detail, index) => {
    const custom = services[index]?.details;
    return { ...detail,
      headlineEn: custom?.headlineEn || detail.headlineEn,
      headlineFr: custom?.headlineFr || detail.headlineFr,
      audienceEn: custom?.audienceEn || detail.audienceEn,
      audienceFr: custom?.audienceFr || detail.audienceFr,
      noteEn: custom?.noteEn || detail.noteEn,
      noteFr: custom?.noteFr || detail.noteFr,
      actionEn: custom?.actionEn || detail.actionEn,
      actionFr: custom?.actionFr || detail.actionFr,
      bodyEn: custom?.bodyEn?.length ? custom.bodyEn : detail.bodyEn,
      bodyFr: custom?.bodyFr?.length ? custom.bodyFr : detail.bodyFr,
      formatsEn: custom?.formatsEn?.length ? custom.formatsEn : detail.formatsEn,
      formatsFr: custom?.formatsFr?.length ? custom.formatsFr : detail.formatsFr,
      actionLink: custom?.actionLink,
    };
  });

  return (
    <main className="w-full">
      <section id="rakonto-services-hero" className="bg-primary text-background pt-28 pb-12 md:pb-16">
        <div className="max-w-content mx-auto px-5 md:px-10 xl:px-12">
          <p className="font-josefin uppercase tracking-widest text-sm mb-4">Rakonto / Collaborate</p>
          <motion.h1 initial={reduceMotion ? false : {y:30}} animate={{y:0}} transition={{duration:0.7}} className="font-francoisOne uppercase text-[clamp(2.5rem,6vw,6rem)] leading-none mb-5">{fr ? 'Collaborer avec nous' : 'Collaborate with us'}</motion.h1>
          <p className="font-josefin text-base leading-relaxed max-w-3xl">{fr ? 'Des expertises artistiques, pédagogiques et audiovisuelles pour vos projets, organisations et événements.' : 'Artistic, educational and audiovisual expertise for your projects, organisations and events.'}</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] items-center">
            <div>
              {visibleOffers.map((offer,index) => <Link key={offer.id} href={`#service-${index+1}`} onMouseEnter={()=>{if(window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActive(index);}} onFocus={()=>{if(window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActive(index);}} onClick={event=>{if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches){event.preventDefault();setActive(index);}}} className={`group block border-t border-background/35 py-4 transition-colors ${active===index?'text-[#febe10]':'text-background'}`}>
                <div className="flex items-center gap-4"><span className="font-josefin text-sm">0{index+1}</span><span className="flex-1 font-francoisOne text-2xl md:text-3xl leading-tight">{fr?offer.titleFr:offer.titleEn}</span><span className="text-2xl transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">↗</span></div>
                <motion.div initial={false} animate={{height:active===index?'auto':0}} transition={{duration:reduceMotion?0:0.3}} className="overflow-hidden"><p className="pl-9 pt-3 font-josefin text-base text-background">{fr ? offer.shortDescriptionFr?.trim() || offer.textFr : offer.shortDescriptionEn?.trim() || offer.textEn}</p></motion.div>
              </Link>)}
              <Link href={`#service-${active+1}`} className="mb-5 inline-flex pl-9 font-josefin text-sm underline lg:hidden">{fr ? 'En savoir plus' : 'Learn more'} ↗</Link>
              <div className="border-t border-background/35 pt-6"><Link href="/contact" className="inline-flex bg-[#febe10] text-[#184f39] px-5 py-3 font-josefin font-bold hover:bg-background transition-colors">{fr?'Parlons de votre projet':'Discuss your project'} ↗</Link></div>
            </div>
            <div className="relative aspect-[5/4] hidden lg:block">
              <div className="absolute inset-[5%] border-2 border-[#febe10] rotate-3"/>
              {active===0 && <motion.div key="communication-stats" initial={reduceMotion ? false : {opacity:0,y:12}} animate={{opacity:1,y:0}} className="absolute inset-[5%] flex flex-col justify-center bg-primary"><CommunicationStats fr={fr} compact /></motion.div>}
              {visibleOffers.map((offer,index)=>index!==0 && offer.image && <motion.div key={offer.id} initial={false} animate={{opacity:active===index?1:0,scale:active===index?1:0.96,rotate:active===index?-2:2}} transition={{duration:reduceMotion?0:0.45}} className="absolute inset-[5%] overflow-hidden"><Image src={offer.image.src} alt={offer.image.alt} fill sizes="40vw" className="object-cover"/></motion.div>)}
              <span className="absolute bottom-0 right-0 bg-[#febe10] text-[#184f39] font-francoisOne text-3xl px-4 py-2">0{active+1}</span>
            </div>
          </div>
        </div>
      </section>
      <div className="w-full max-w-content mx-auto px-5 md:px-10 xl:px-12 pb-20">
        <div className="mt-16 md:mt-24 space-y-20 md:space-y-28">
          {visibleDetails.map((detail, index) => (
            <motion.section
              key={detail.headlineEn}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              id={`service-${index + 1}`}
              className="scroll-mt-24 border-t border-primary/30 pt-10 grid gap-6 items-start md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12 lg:gap-20"
            >
              <div className={`font-josefin text-base leading-relaxed ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <p className="font-josefin text-sm tracking-widest uppercase text-primary mb-4">
                  {fr ? 'Notre expertise' : 'Our expertise'} / 0{index + 1}
                </p>
                <h2 className="font-francoisOne text-3xl md:text-5xl text-primary mb-5 leading-tight">
                  {fr ? visibleOffers[index].titleFr : visibleOffers[index].titleEn}
                </h2>
                <p className="font-josefin text-lg md:text-xl leading-relaxed mb-5">
                  {fr ? detail.headlineFr : detail.headlineEn}
                </p>
                <p className="leading-relaxed mb-5">{fr ? detail.audienceFr : detail.audienceEn}</p>
                <details className="mb-8 border-y border-primary/25 py-4"><summary className="cursor-pointer font-francoisOne text-primary">{fr ? "Notre approche" : "Our approach"} +</summary><div className="space-y-5 mt-4">
                  {(fr ? detail.bodyFr : detail.bodyEn).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div></details>
                <h3 className="font-francoisOne text-xl text-primary mb-4">{fr ? 'Ce que nous proposons' : 'What we offer'}</h3>
                <ul className="space-y-3 mb-8">
                  {(fr ? detail.formatsFr : detail.formatsEn).map((format) => (
                    <li key={format} className="flex gap-3">
                      <span className="text-primary" aria-hidden="true">—</span>
                      <span>{format}</span>
                    </li>
                  ))}
                </ul>
                <p className="leading-relaxed mb-7">{fr ? detail.noteFr : detail.noteEn}</p>
                <Link
                  href={detail.actionLink || `/contact?service=${['communication', 'training', 'futures', 'audiovisual'][index]}`}
                  className="rakonto-button rakonto-button-primary"
                >
                  {fr ? detail.actionFr : detail.actionEn}
                  <span aria-hidden="true">→</span>
                </Link>
              
              </div>
              <div className={index % 2 === 1 ? 'md:order-1 md:sticky md:top-24' : 'md:sticky md:top-24'}>
                {index===0 && <CommunicationStats fr={fr} />}
                {index!==0 && visibleOffers[index].image && (
                  <ScrollServiceImage
                    src={visibleOffers[index].image!.detailSrc || visibleOffers[index].image!.src}
                    alt={visibleOffers[index].image!.alt}
                  />
                )}
              </div>
            </motion.section>
          ))}
        </div>

        <motion.section
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 md:mt-24 bg-primary text-background pl-6 pr-4 py-10 md:pl-12 md:pr-32 md:py-16"
        >
          <p className="font-josefin uppercase tracking-widest text-[#febe10] text-sm mb-4">
            {fr ? 'Pourquoi Rakonto ?' : 'Why work with Rakonto?'}
          </p>
          <h2 className="font-francoisOne text-3xl md:text-5xl text-background mb-6 leading-tight">
            {fr ? 'Plus qu’un prestataire.' : 'More than a service provider.'}
          </h2>
          <p className="font-josefin text-base leading-relaxed max-w-3xl mb-8">
            {fr
              ? 'Rakonto est avant tout une association qui explore les futurs désirables à travers l’art, l’éducation non formelle et la création collective. Collaborer avec nous, c’est bénéficier de cette expérience tout en contribuant à faire vivre nos projets associatifs.'
              : 'Rakonto is first and foremost a nonprofit exploring desirable futures through art, non-formal education and collective creation. Working with us means drawing on that experience while helping sustain our community projects.'}
          </p>
          <Link
            href="/contact"
            className="rakonto-button border border-[#febe10] bg-[#febe10] text-forest-dark hover:bg-background hover:border-background hover:text-forest-dark"
          >
            {fr ? 'Collaborons ensemble' : 'Let’s work together'}
            <span aria-hidden="true">→</span>
          </Link>
        </motion.section>
      </div>
    </main>
  );
}
