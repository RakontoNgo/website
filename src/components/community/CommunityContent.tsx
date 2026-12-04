'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

const levels = [
  [
    "Communauté élargie",
    "Wider community",
    "Découvrir, échanger, s’inspirer",
    "Discover, discuss and find inspiration",
    "Rejoindre notre Discord pour échanger sur les nouveaux récits, la représentation des futurs dans les arts et les approches systémiques du changement.",
    "Join our Discord to discuss new narratives, representations of futures in the arts and systemic approaches to change.",
    "Accéder aux canaux de discussion et rencontrer une communauté qui partage ces questionnements.",
    "Access discussion channels and meet a community exploring these questions.",
    "Demander le lien Discord",
    "Request the Discord link",
    "/contact"
  ],
  [
    "Contributeurs",
    "Contributors",
    "Partager une œuvre ou une ressource",
    "Share a work or resource",
    "Prendre contact avec Rakonto par email ou sur Discord et proposer un webinaire, une œuvre ou une ressource.",
    "Contact Rakonto by email or on Discord and propose a webinar, artwork or resource.",
    "Partager ses connaissances et ses créations avec la communauté.",
    "Share your knowledge and creative work with the community.",
    "Proposer une contribution",
    "Propose a contribution",
    "/contact"
  ],
  [
    "Collaborateurs",
    "Collaborators",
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
    "Initiateurs",
    "Initiators",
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
    "Conseil d’administration",
    "Board of directors",
    "Participer à la gouvernance",
    "Take part in governance",
    "Être membre actif, souhaiter s’engager dans les processus de décision et de gouvernance et s’engager à participer à au moins trois réunions mensuelles par an.",
    "Be an active member, wish to engage in decision-making and governance, and commit to attending at least three monthly meetings per year.",
    "Contribuer aux orientations et aux décisions collectives de l’association.",
    "Contribute to the association’s direction and collective decisions.",
    "Manifester son intérêt",
    "Express your interest",
    "/contact"
  ],
  [
    "Bureau",
    "Executive board",
    "Assumer des responsabilités associatives",
    "Take on organisational responsibilities",
    "Être membre actif depuis au moins un an et annoncer sa candidature à un poste du bureau au moins un mois avant l’assemblée générale et l’élection du bureau.",
    "Be an active member for at least one year and announce your candidacy for an executive board position at least one month before the general assembly and board election.",
    "Assumer les responsabilités liées au poste pour lequel on est élu.",
    "Take on the responsibilities of the position to which you are elected.",
    "Contacter Rakonto",
    "Contact Rakonto",
    "/contact"
  ]
];
const colors = ['#e5efdf', '#c9e4bf', '#91c98c', '#13795f', '#21634d', '#184f39'];

export default function CommunityContent({ membershipLink }: { membershipLink: string }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const level = levels[active];
  return (
    <section className="mx-auto w-full max-w-content px-5 pb-20 pt-28 md:px-10 xl:px-12">
      <p className="mb-5 font-josefin text-sm font-bold uppercase tracking-widest text-primary">Rakonto / Community</p>
      <h1 className="max-w-5xl font-francoisOne text-4xl uppercase leading-tight text-primary md:text-6xl">{fr ? 'Trouvez votre place chez Rakonto.' : 'Find your place in Rakonto.'}</h1>
      <p className="mt-6 max-w-3xl font-josefin text-lg">{fr ? 'Il existe plusieurs façons de faire partie de Rakonto. Ces formes d’engagement ne constituent pas un parcours obligatoire : choisissez celle qui correspond à vos envies et à votre disponibilité.' : 'There are many ways to be part of Rakonto. These forms of involvement are not a compulsory pathway: choose the one that suits your interests and availability.'}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a href={membershipLink || '/contact'} className="rakonto-button rakonto-button-primary">{fr ? 'Devenir adhérent' : 'Become a member'} ↗</a>
        <Link href="/contact" className="rakonto-button border-primary text-primary hover:bg-primary hover:text-background">{fr ? 'Demander le lien Discord' : 'Request the Discord link'} ↗</Link>
      </div>
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">
        <div className="flex flex-col items-center gap-2">
          {levels.map((item, index) => (
            <motion.button key={item[1]} type="button" aria-pressed={active === index} onClick={() => setActive(index)} initial={reduced ? false : { opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : index * 0.08 }} style={{ width: `${100 - index * 6}%`, backgroundColor: colors[index], color: index < 3 ? '#184f39' : '#fffff8' }} className={`relative px-3 py-5 text-center transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${active === index ? 'ring-4 ring-tertiary ring-inset' : 'hover:ring-2 hover:ring-inset hover:ring-tertiary'}`}>
              <span className="block font-francoisOne text-xl uppercase md:text-2xl">{item[fr ? 0 : 1]}</span>
              <span className="mt-1 block font-josefin text-sm">{item[fr ? 2 : 3]}</span>
            </motion.button>
          ))}
        </div>
        <div aria-live="polite" className="border-l-4 border-primary bg-apple-light/30 p-6 md:p-10">
          <p className="font-josefin text-sm font-bold text-primary">0{active + 1} / 06</p>
          <h2 className="mt-3 font-francoisOne text-3xl uppercase text-primary md:text-4xl">{level[fr ? 0 : 1]}</h2>
          <h3 className="mt-8 font-francoisOne text-xl uppercase text-primary">{fr ? 'Comment rejoindre ?' : 'How to join?'}</h3>
          <p className="mt-3 font-josefin text-lg">{level[fr ? 4 : 5]}</p>
          <h3 className="mt-8 font-francoisOne text-xl uppercase text-primary">{fr ? 'Ce que vous pouvez en attendre' : 'What to expect'}</h3>
          <p className="mt-3 font-josefin text-lg">{level[fr ? 6 : 7]}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {(active === 2 || active === 3) && <a href={membershipLink || '/contact'} className="rakonto-button rakonto-button-primary">{fr ? 'Devenir adhérent' : 'Become a member'}</a>}
            <Link href={level[10]} className="rakonto-button rakonto-button-primary">{level[fr ? 8 : 9]} ↗</Link>
          </div>
        </div>
      </div>
      <div className="mt-16 border-l-4 border-tertiary bg-primary p-6 text-background md:p-10">
        <p className="font-josefin text-sm uppercase tracking-widest text-tertiary">{fr ? 'Une autre forme d’engagement' : 'Another way to get involved'}</p>
        <h2 className="mt-3 font-francoisOne text-3xl uppercase md:text-4xl">{fr ? 'Équipe technique' : 'Operational team'}</h2>
        <p className="mt-4 max-w-3xl font-josefin text-lg">{fr ? 'Salariés, volontaires du Corps européen de solidarité et stagiaires : rejoignez l’équipe qui contribue au fonctionnement quotidien de Rakonto et à la réalisation de ses projets. Pour postuler, consultez nos offres.' : 'Employees, European Solidarity Corps volunteers and interns: join the team contributing to Rakonto’s daily operations and projects. To apply, explore our open opportunities.'}</p>
        <Link href="/offers" className="rakonto-button mt-6 border-tertiary bg-tertiary text-primary">{fr ? 'Voir les opportunités' : 'Explore opportunities'} ↗</Link>
      </div>
      <div className="mt-12 flex flex-col items-start gap-6 border-t border-primary/30 pt-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-francoisOne text-2xl uppercase text-primary md:text-3xl">{fr ? 'Soutenir Rakonto' : 'Support Rakonto'}</h2>
          <p className="mt-3 font-josefin text-lg">{fr ? 'Vous pouvez aussi contribuer financièrement à nos initiatives et aider à faire vivre nos projets associatifs.' : 'You can also contribute financially to our initiatives and help sustain our community projects.'}</p>
        </div>
        <Link href="/make-a-donation" className="rakonto-button rakonto-button-primary shrink-0">{fr ? 'Faire un don' : 'Make a donation'} ↗</Link>
      </div>
    </section>
  );
}
