'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { ICommunityPage } from '../../../types';

const defaultLevels = [
  [
    "Rakonters",
    "Rakonters",
    "Échanger et partager",
    "Connect & share",
    "Rejoignez notre Discord pour échanger sur les nouveaux récits, la représentation des futurs dans les arts et les approches systémiques du changement. Vous pouvez aussi proposer un webinaire, une œuvre ou une ressource par email ou sur Discord, sans obligation d’adhérer.",
    "Join our Discord to discuss new narratives, representations of futures in the arts and systemic approaches to change. You can also propose a webinar, artwork or resource by email or on Discord, without becoming a formal member.",
    "Rencontrer la communauté, découvrir des ressources et partager librement vos idées et créations.",
    "Meet the community, discover resources and freely share your ideas and creations.",
    "Demander le lien Discord",
    "Request the Discord link",
    "/contact"
  ],
  [
    "Adhérents",
    "Members",
    "Participer aux projets",
    "Take part in projects",
    "Devenir adhérent de Rakonto, puis participer à un projet comme participant ou membre de son équipe organisatrice.",
    "Become a Rakonto member, then join a project as a participant or part of its organising team.",
    "Participer à des projets artistiques, formations et résidences, et contribuer à leur réalisation.",
    "Take part in artistic projects, training courses and residencies, and help bring them to life.",
    "Découvrir les opportunités",
    "Explore opportunities",
    "/offers"
  ],
  [
    "Membres actifs",
    "Active members",
    "Imaginer et lancer des projets",
    "Imagine and initiate projects",
    "Devenir adhérent, exprimer son souhait de devenir membre actif et suivre une phase d’introduction accompagnée par un membre actif pour comprendre les processus de lancement de projets.",
    "Become a member, express your wish to become an active member and complete an introduction with an existing active member to understand how projects are initiated.",
    "Développer ses propres propositions et apprendre à initier des projets dans le cadre de Rakonto.",
    "Develop your own proposals and learn how to initiate projects within Rakonto.",
    "Devenir membre actif",
    "Become an active member",
    "/contact"
  ],
  [
    "Cercle collectif",
    "Collective circle",
    "Participer à la gouvernance",
    "Take part in governance",
    "Être membre actif, souhaiter s’engager dans les processus de décision et de gouvernance et s’engager à participer à au moins trois réunions mensuelles par an.",
    "Be an active member, wish to engage in decision-making and governance, and commit to attending at least three monthly meetings per year.",
    "Contribuer aux orientations et aux décisions collectives de l’association. Ce cercle correspond au conseil d’administration.",
    "Contribute to the association’s direction and collective decisions. This circle is the statutory board of directors.",
    "Manifester son intérêt",
    "Express your interest",
    "/contact"
  ],
  [
    "Cercle de coordination",
    "Coordination circle",
    "Assumer des responsabilités associatives",
    "Take on organisational responsibilities",
    "Être membre actif depuis au moins un an et annoncer sa candidature à un poste du bureau au moins un mois avant l’assemblée générale et l’élection du bureau.",
    "Be an active member for at least one year and announce your candidacy for an executive board position at least one month before the general assembly and board election.",
    "Assumer les responsabilités liées au poste pour lequel on est élu. Ce cercle correspond au bureau de l’association.",
    "Take on the responsibilities of the position to which you are elected. This circle is the statutory executive board.",
    "Contacter Rakonto",
    "Contact Rakonto",
    "/contact"
  ]
];
const colors = ['#e5efdf', '#c9e4bf', '#91c98c', '#13795f', '#184f39'];

export default function CommunityContent({ membershipLink, content }: { membershipLink: string; content?: ICommunityPage | null }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 85, damping: 20 });
  const sy = useSpring(py, { stiffness: 85, damping: 20 });
  const rotateX = useTransform(sy, [-1, 1], [16, -16]);
  const rotateY = useTransform(sx, [-1, 1], [-20, 20]);
  const fields = ["nameFr","nameEn","taglineFr","taglineEn","joinFr","joinEn","expectFr","expectEn","actionFr","actionEn","actionLink"] as const;
  const levels = defaultLevels.map((item, index) => fields.map((field, i) => content?.circles?.[index]?.[field] || item[i]));
  const level = levels[active];
  const memberHref = content?.membershipLink || membershipLink || '/contact';
  return (
    <main>
    <section id="rakonto-community-hero" className="bg-primary text-background">
      <div className="mx-auto w-full max-w-content px-5 pb-16 pt-28 md:px-10 xl:px-12">
      <p className="mb-5 font-josefin text-sm font-bold uppercase tracking-widest text-background">Rakonto / Community</p>
      <motion.h1 initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0, ease: 'easeOut' }} className="max-w-5xl font-francoisOne text-4xl uppercase leading-tight text-background md:text-6xl">{fr ? content?.headlineFr || 'Votre temps. Vos idées. Votre façon de vous engager.' : content?.headlineEn || 'Your time. Your ideas. Your way to get involved.'}</motion.h1>
      <motion.p initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0.12, ease: 'easeOut' }} className="mt-6 max-w-3xl font-josefin text-lg">{fr ? content?.introFr || 'Il n’existe pas une seule façon de faire partie de Rakonto. Que vous disposiez de quelques heures par an ou que vous souhaitiez vous consacrer à des projets collectifs, vous êtes libre de vous engager à votre manière, selon vos envies et vos disponibilités.' : content?.introEn || 'There is no single way to be part of Rakonto. Whether you have a few hours a year or want to dedicate yourself to collective projects, you are welcome to contribute in whatever way feels right for you.'}</motion.p>
      <motion.div initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0.24, ease: 'easeOut' }} className="mt-8 flex flex-wrap items-center gap-4">
        <a href={memberHref} className="rakonto-button border-tertiary bg-tertiary text-forest-dark hover:bg-background">{fr ? content?.memberButtonFr || 'Devenir adhérent' : content?.memberButtonEn || 'Become a member'} ↗</a>
        <Link href={content?.discordLink || "/contact"} className="rakonto-button border-background text-background hover:bg-background hover:text-primary">{fr ? content?.discordButtonFr || 'Demander le lien Discord' : content?.discordButtonEn || 'Request the Discord link'} ↗</Link>
      </motion.div>
      <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="mb-6 font-josefin text-sm text-background">{fr ? content?.diagramLabelFr || 'Explorez les cercles d’engagement' : content?.diagramLabelEn || 'Explore the circles of involvement'}</p>
          <div className="relative mx-auto aspect-square w-full max-w-[580px]" style={{perspective:1000}} onPointerMove={event => { if (reduced || event.pointerType !== "mouse") return; const rect = event.currentTarget.getBoundingClientRect(); px.set((event.clientX-rect.left)/rect.width*2-1); py.set((event.clientY-rect.top)/rect.height*2-1); }} onPointerLeave={() => {px.set(0);py.set(0);}}>
            <motion.div className="absolute inset-[4%]" style={{rotateX:reduced ? 0 : rotateX,rotateY:reduced ? 0 : rotateY,transformStyle:"preserve-3d"}}>
            {levels.map((item, index) => (
              <motion.button key={item[1]} type="button" aria-pressed={active === index} onPointerEnter={event => { if (event.pointerType === 'mouse') setActive(index); }} onFocus={() => setActive(index)} onClick={() => setActive(index)} initial={reduced ? false : { opacity: 0, scale: 0.65 }} animate={{ opacity: 1, scale: 1, z: reduced ? 0 : index * 16 + (active === index ? 12 : 0) }} transition={{ duration: reduced ? 0 : 0.65, ease: 'easeOut' }} style={{ width: `${100 - index * 19}%`, height: `${100 - index * 19}%`, left: `${index * 9.5}%`, top: `${index * 17}%`, backgroundColor: colors[index], color: index < 3 ? '#184f39' : '#fffff8', boxShadow: '0 9px 0 rgba(24,79,57,0.65), 0 18px 28px rgba(0,0,0,0.18)', border: '1px solid rgba(255,255,248,0.35)' }} className={`absolute flex flex-col items-center rounded-full pt-[3%] text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary ${active === index ? 'ring-4 ring-inset ring-tertiary' : 'hover:ring-2 hover:ring-inset hover:ring-tertiary'} ${index === 4 ? 'justify-center px-1 pt-0' : ''}`}>
                <span className={`font-francoisOne leading-tight ${index === 4 ? 'text-[clamp(9px,1.2vw,15px)]' : 'text-[clamp(12px,2vw,22px)]'}`}>{item[fr ? 0 : 1]}</span>
                {index !== 4 && <span className="mt-1 font-josefin text-[clamp(9px,1.2vw,13px)]">{item[fr ? 2 : 3]}</span>}
              </motion.button>
            ))}
            </motion.div>
          </div>
        </div>
        <div aria-live="polite" className="border-t border-background/40 pt-6 lg:border-t-0 lg:border-l lg:pl-10">
          <p className="font-josefin text-sm font-bold text-tertiary">{fr ? content?.involvementLabelFr || 'Votre engagement' : content?.involvementLabelEn || 'Your involvement'}</p>
          <motion.div key={active} initial={reduced ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduced ? 0 : 0.3 }}><h2 className="mt-3 font-francoisOne text-3xl uppercase text-tertiary md:text-4xl">{level[fr ? 0 : 1]}</h2>
          <h3 className="mt-8 font-francoisOne text-xl uppercase text-background">{fr ? content?.joinLabelFr || 'Comment rejoindre ?' : content?.joinLabelEn || 'How to join?'}</h3>
          <p className="mt-3 font-josefin text-lg">{level[fr ? 4 : 5]}</p>
          <h3 className="mt-8 font-francoisOne text-xl uppercase text-background">{fr ? content?.expectLabelFr || 'Ce que vous pouvez en attendre' : content?.expectLabelEn || 'What to expect'}</h3>
          <p className="mt-3 font-josefin text-lg">{level[fr ? 6 : 7]}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {(active === 1 || active === 2) && <a href={memberHref} className="rakonto-button rakonto-button-primary">{fr ? content?.memberButtonFr || 'Devenir adhérent' : content?.memberButtonEn || 'Become a member'}</a>}
            <Link href={active === 0 ? content?.discordLink || level[10] : level[10]} className="rakonto-button rakonto-button-primary">{level[fr ? 8 : 9]} ↗</Link>
          </div></motion.div>
        </div>
      </div>
      </div>
    </section>
    <section className="mx-auto w-full max-w-content px-5 pb-20 md:px-10 xl:px-12">
      <motion.div initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0, ease: 'easeOut' }} className="mt-16 border-l-4 border-tertiary bg-primary p-6 text-background md:p-10">
        <p className="font-josefin text-sm uppercase tracking-widest text-tertiary">{fr ? content?.teamLabelFr || 'Une autre forme d’engagement' : content?.teamLabelEn || 'Another way to get involved'}</p>
        <h2 className="mt-3 font-francoisOne text-3xl uppercase md:text-4xl">{fr ? content?.teamTitleFr || 'Équipe technique' : content?.teamTitleEn || 'Operational team'}</h2>
        <p className="mt-4 max-w-3xl font-josefin text-lg">{fr ? content?.teamTextFr || 'Salariés, volontaires du Corps européen de solidarité et stagiaires : rejoignez l’équipe qui contribue au fonctionnement quotidien de Rakonto et à la réalisation de ses projets. Pour postuler, consultez nos offres.' : content?.teamTextEn || 'Employees, European Solidarity Corps volunteers and interns: join the team contributing to Rakonto’s daily operations and projects. To apply, explore our open opportunities.'}</p>
        <Link href={content?.teamLink || "/offers"} className="rakonto-button mt-6 border-tertiary bg-tertiary text-primary">{fr ? content?.teamButtonFr || 'Voir les opportunités' : content?.teamButtonEn || 'Explore opportunities'} ↗</Link>
      </motion.div>
      <motion.div initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0, ease: 'easeOut' }} className="mt-12 flex flex-col items-start gap-6 border-t border-primary/30 pt-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-francoisOne text-2xl uppercase text-primary md:text-3xl">{fr ? content?.donationTitleFr || 'Soutenir Rakonto' : content?.donationTitleEn || 'Support Rakonto'}</h2>
          <p className="mt-3 font-josefin text-lg">{fr ? content?.donationTextFr || 'Vous pouvez aussi contribuer financièrement à nos initiatives et aider à faire vivre nos projets associatifs.' : content?.donationTextEn || 'You can also contribute financially to our initiatives and help sustain our community projects.'}</p>
        </div>
        <Link href={content?.donationLink || "/make-a-donation"} className="rakonto-button rakonto-button-primary shrink-0">{fr ? content?.donationButtonFr || 'Faire un don' : content?.donationButtonEn || 'Make a donation'} ↗</Link>
      </motion.div>
    </section>
    </main>
  );
}
