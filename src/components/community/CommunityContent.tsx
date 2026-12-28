'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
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
const participationDefaults = [["Connect","Rencontrer","Meet people who share your curiosity for other possible futures. Start a conversation, exchange ideas or organise an informal meetup.","Rencontrez des personnes qui partagent votre curiosité pour d’autres futurs possibles. Lancez une discussion, échangez des idées ou organisez une rencontre.","Join the conversation","Rejoindre les échanges",""],["Contribute","Contribuer","Share an artwork, a resource, an idea or propose a webinar. You don’t need to wait for an invitation or become a member.","Partagez une œuvre, une ressource, une idée ou proposez un webinaire. Pas besoin d’attendre une invitation ni de devenir adhérent.","Share something","Partager quelque chose",""],["Collaborate","Collaborer","Join an existing project, find people to create with or offer your skills to a collective initiative.","Rejoignez un projet existant, trouvez des personnes avec qui créer ou proposez vos compétences à une initiative collective.","Explore opportunities","Voir les opportunités","/offers"],["Initiate","Initier","Have an idea for a project? Start discussing it with the community, find collaborators and explore how to make it happen together.","Une idée de projet ? Commencez à en discuter avec la communauté, trouvez des partenaires et explorez ensemble comment lui donner vie.","Start a conversation","Lancer une discussion",""]];
const colors = ['#e5efdf', '#c9e4bf', '#91c98c', '#13795f', '#184f39'];

export default function CommunityContent({ membershipLink, content }: { membershipLink: string; content?: ICommunityPage | null }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const fields = ["nameFr","nameEn","taglineFr","taglineEn","joinFr","joinEn","expectFr","expectEn","actionFr","actionEn","actionLink"] as const;
  const levels = defaultLevels.map((item, index) => fields.map((field, i) => content?.circles?.[index]?.[field] || item[i]));
  const level = levels[active];
  const participation = content?.participation;
  const memberHref = content?.membershipLink || membershipLink || '/contact';
  return (
    <main className="rakonto-community-green bg-primary text-background">
    <section id="rakonto-community-hero" className="bg-primary text-background">
      <div className="mx-auto w-full max-w-content px-5 pb-16 pt-28 md:px-10 xl:px-12">
      <p className="mb-5 font-josefin text-sm font-bold uppercase tracking-widest text-background">Rakonto / Community</p>
      <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]"><div>
      <motion.h1 initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0, ease: 'easeOut' }} className="max-w-5xl font-francoisOne text-4xl uppercase leading-tight text-background md:text-5xl">{fr ? content?.headlineFr || 'Votre temps. Vos idées. Votre façon de vous engager.' : content?.headlineEn || 'Your time. Your ideas. Your way to get involved.'}</motion.h1>
      <motion.p initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0.12, ease: 'easeOut' }} className="mt-6 max-w-3xl font-josefin text-base">{fr ? content?.introFr || 'Il n’existe pas une seule façon de faire partie de Rakonto. Que vous disposiez de quelques heures par an ou que vous souhaitiez vous consacrer à des projets collectifs, vous êtes libre de vous engager à votre manière, selon vos envies et vos disponibilités.' : content?.introEn || 'There is no single way to be part of Rakonto. Whether you have a few hours a year or want to dedicate yourself to collective projects, you are welcome to contribute in whatever way feels right for you.'}</motion.p>
      <motion.div initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0.24, ease: 'easeOut' }} className="mt-8 flex flex-wrap items-center gap-4">
        <a href="#community-participation" className="rakonto-button border-tertiary bg-tertiary text-forest-dark hover:bg-background">{fr ? 'Trouver ma façon de participer' : 'Find my way to take part'} ↓</a>
        <Link href={content?.discordLink || "/contact"} className="rakonto-button border-background text-background hover:bg-background hover:text-primary">{fr ? content?.discordButtonFr || 'Demander le lien Discord' : content?.discordButtonEn || 'Request the Discord link'} ↗</Link>
      </motion.div>
      </div>
      <svg aria-hidden="true" viewBox="0 0 420 320" className="mx-auto w-full max-w-[360px] lg:max-w-none" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#f5efdf" strokeWidth="2.5"><path d="M105 88 Q156 29 210 75 T318 86 M90 119 Q45 175 103 232 T208 263 M320 119 Q377 176 320 232 T208 263 M120 108 Q206 165 302 108 M108 218 Q209 155 314 218 M210 90 Q182 159 210 244" strokeDasharray="5 8"/><path d="M85 100 Q70 78 88 64 Q107 52 119 70 Q130 90 112 102 Q98 112 85 100 M63 133 Q69 107 99 109 Q128 108 139 135 M298 100 Q282 81 298 65 Q316 51 331 69 Q344 88 326 102 Q310 112 298 100 M278 135 Q285 108 312 109 Q341 107 351 133 M86 232 Q69 214 84 197 Q101 182 117 199 Q131 218 114 232 Q100 244 86 232 M62 266 Q72 240 99 241 Q127 240 138 267 M301 232 Q283 213 300 198 Q317 183 333 201 Q346 219 329 233 Q315 245 301 232 M279 267 Q286 241 314 242 Q341 240 352 265"/><path d="M193 66 Q180 47 196 34 Q212 21 227 38 Q239 55 222 68 Q207 78 193 66 M174 101 Q181 76 209 77 Q237 76 246 102 M193 273 Q180 254 196 241 Q212 228 227 245 Q239 262 222 275 Q207 285 193 273 M174 306 Q181 283 209 284 Q237 283 246 307"/></g>
        <g stroke="#febe10" strokeWidth="3"><path d="M209 139 C187 112 153 143 175 169 L210 202 L245 168 C267 143 233 112 209 139Z"/><path d="M210 119 L210 108 M164 132 L154 122 M256 132 L266 122 M162 183 L151 191 M258 183 L269 191"/></g>
        <g stroke="#91c98c" strokeWidth="2.5"><path d="M42 65 l5 -12 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5Z M371 247 l4 -10 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4Z M364 46 l9 9 m0 -9 l-9 9 M45 281 l10 10 m0 -10 l-10 10"/></g>
      </svg></div>
      <section id="community-participation" className="mt-16 scroll-mt-28 border-t border-background/40 pt-10 md:mt-24 md:pt-14">
        <h2 className="max-w-4xl font-francoisOne text-4xl leading-tight md:text-6xl">{(fr ? participation?.titleFr : participation?.titleEn) || (fr ? 'La communauté, c’est vous.' : 'The community is yours to shape.')}</h2>
        <p className="mt-5 max-w-3xl text-lg whitespace-pre-line">{(fr ? participation?.introFr : participation?.introEn) || (fr ? 'Pas besoin d’attendre qu’un membre de l’équipe vous confie une mission. Commencez par ce qui vous anime, à votre rythme. Ces quatre portes d’entrée ne sont ni des étapes ni une hiérarchie.' : 'You don’t need to wait for someone on the team to give you a task. Start with what interests you, at your own pace. These four entry points are not steps or a hierarchy.')}</p>
        <div className="mt-8 grid gap-px bg-background/30 border border-background/30 sm:grid-cols-2 xl:grid-cols-4">
          {participationDefaults.map((item, index) => {
            const entry = participation?.entries?.[index];
            const href = entry?.link || item[6] || content?.discordLink || '/contact';
            return <motion.article key={item[0]} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : index * 0.08 }} className="group flex flex-col bg-primary p-6 md:p-8">
              <span aria-hidden="true" className="mb-8 text-4xl text-tertiary">{['↔','+','✳','↗'][index]}</span>
              <h3 className="font-francoisOne text-3xl text-tertiary">{(fr ? entry?.titleFr : entry?.titleEn) || item[fr ? 1 : 0]}</h3>
              <p className="mt-4 mb-8 flex-1 whitespace-pre-line">{(fr ? entry?.textFr : entry?.textEn) || item[fr ? 3 : 2]}</p>
              <Link href={href} className="border-t border-background/40 pt-4 font-bold hover:text-tertiary flex justify-between gap-3">{(fr ? entry?.actionFr : entry?.actionEn) || item[fr ? 5 : 4]} <span aria-hidden="true">↗</span></Link>
            </motion.article>;
          })}
        </div>
        <p className="mt-6 max-w-3xl text-sm">{fr ? 'Pour les projets portés officiellement par Rakonto, les modalités d’adhésion et de coordination sont détaillées ci-dessous.' : 'For projects officially carried by Rakonto, membership and coordination arrangements are explained below.'}</p>
      </section>
      <div id="community-circles" className="mt-16 scroll-mt-28 border-t border-background/40 pt-10">
        <h2 className="font-francoisOne text-3xl md:text-4xl">{fr ? 'Comment nous nous organisons' : 'How we organise ourselves'}</h2>
        <a href={memberHref} className="mt-5 inline-block underline hover:text-tertiary">{fr ? content?.memberButtonFr || 'Devenir adhérent' : content?.memberButtonEn || 'Become a member'} ↗</a>
      </div>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="mb-6 font-josefin text-sm text-background">{fr ? content?.diagramLabelFr || 'Explorez les cercles d’engagement' : content?.diagramLabelEn || 'Explore the circles of involvement'}</p>
          <p className="mb-2 font-josefin text-sm text-background/90">{fr ? "Cliquez sur un cercle pour découvrir ce niveau." : "Click a circle to explore this level."}</p>
          <div className="relative mx-auto aspect-square w-full max-w-[580px]">
            <div className="absolute inset-[4%]">
            {levels.map((item, index) => (
              <motion.button key={item[1]} type="button" aria-pressed={active === index} onClick={() => setActive(index)} initial={reduced ? false : { opacity: 0, scale: 0.65 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : 0.65, ease: 'easeOut' }} style={{ width: `${100 - index * 19}%`, height: `${100 - index * 19}%`, left: `${index * 9.5}%`, top: `${index * 17}%`, backgroundColor: active === index ? "#febe10" : colors[index], color: active === index || index < 3 ? '#184f39' : '#fffff8', border: 'none' }} className={`absolute group cursor-pointer transition-all duration-200 flex flex-col items-center rounded-full pt-[3%] text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary ${active === index ? 'shadow-md' : 'hover:brightness-110 hover:shadow-md'} ${index === 4 ? 'justify-center px-1 pt-0' : ''}`}>
                <span className={`font-francoisOne leading-tight ${index === 4 ? 'text-[clamp(9px,1.2vw,15px)]' : 'text-[clamp(12px,2vw,22px)]'}`}>{item[fr ? 0 : 1]} <span aria-hidden="true" className="inline-block text-[0.9em] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">{active === index ? "✓" : "↗"}</span></span>
                {index !== 4 && <span className="mt-1 font-josefin text-[clamp(9px,1.2vw,13px)]">{item[fr ? 2 : 3]}</span>}
              </motion.button>
            ))}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2" aria-label={fr ? "Choisir un cercle" : "Choose a circle"}>
            {levels.map((item, index) => <button key={item[1]} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`min-h-[44px] px-3 py-2 text-sm font-bold transition-colors ${active === index ? "bg-tertiary text-forest-dark" : "bg-background text-primary hover:bg-tertiary hover:text-forest-dark"}`}>{item[fr ? 0 : 1]} {active === index ? "✓" : "→"}</button>)}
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
            {(active === 1 || active === 2) && <a href={memberHref} className="rakonto-button border-transparent bg-tertiary text-forest-dark hover:bg-background hover:text-forest-dark">{fr ? content?.memberButtonFr || 'Devenir adhérent' : content?.memberButtonEn || 'Become a member'}</a>}
            <Link href={active === 0 ? content?.discordLink || level[10] : level[10]} className="rakonto-button border-transparent bg-tertiary text-forest-dark hover:bg-background hover:text-forest-dark">{level[fr ? 8 : 9]} ↗</Link>
          </div></motion.div>
        </div>
      </div>
      </div>
    </section>
    <section className="mx-auto w-full max-w-content px-5 pb-20 md:px-10 xl:px-12">
      <motion.div initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0, ease: 'easeOut' }} className="rakonto-community-team mt-0 bg-[#91c98c] p-7 text-[#184f39] md:p-12">
        <p className="font-josefin text-sm uppercase tracking-widest text-[#184f39]">{fr ? content?.teamLabelFr || 'Une autre forme d’engagement' : content?.teamLabelEn || 'Another way to get involved'}</p>
        <h2 className="mt-3 font-francoisOne text-3xl uppercase md:text-4xl">{fr ? content?.teamTitleFr || 'Équipe technique' : content?.teamTitleEn || 'Operational team'}</h2>
        <p className="mt-4 max-w-3xl font-josefin text-lg">{fr ? content?.teamTextFr || 'Salariés, volontaires du Corps européen de solidarité et stagiaires : rejoignez l’équipe qui contribue au fonctionnement quotidien de Rakonto et à la réalisation de ses projets. Pour postuler, consultez nos offres.' : content?.teamTextEn || 'Employees, European Solidarity Corps volunteers and interns: join the team contributing to Rakonto’s daily operations and projects. To apply, explore our open opportunities.'}</p>
        <Link href={content?.teamLink || "/offers"} className="rakonto-button mt-6 border-transparent bg-[#184f39] text-background hover:bg-background hover:text-forest-dark">{fr ? content?.teamButtonFr || 'Voir les opportunités' : content?.teamButtonEn || 'Explore opportunities'} ↗</Link>
      </motion.div>
      <motion.div initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0, ease: 'easeOut' }} className="mt-12 flex flex-col items-start gap-6 border-t border-background/40 pt-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-francoisOne text-2xl uppercase text-tertiary md:text-3xl">{fr ? content?.donationTitleFr || 'Soutenir Rakonto' : content?.donationTitleEn || 'Support Rakonto'}</h2>
          <p className="mt-3 font-josefin text-lg">{fr ? content?.donationTextFr || 'Vous pouvez aussi contribuer financièrement à nos initiatives et aider à faire vivre nos projets associatifs.' : content?.donationTextEn || 'You can also contribute financially to our initiatives and help sustain our community projects.'}</p>
        </div>
        <Link href={content?.donationLink || "/make-a-donation"} className="rakonto-button border-tertiary bg-tertiary text-forest-dark shrink-0">{fr ? content?.donationButtonFr || 'Faire un don' : content?.donationButtonEn || 'Make a donation'} ↗</Link>
      </motion.div>
    </section>
    </main>
  );
}
