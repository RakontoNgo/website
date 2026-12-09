'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export type Opportunity = { kind: string; titleFr?: string; titleEn?: string; textFr?: string; textEn?: string; ctaFr?: string; ctaEn?: string; infoFr?: string; infoEn?: string; image?: string; status?: string; opensAt?: string; deadline?: string; applicationUrl?: string; infoUrl?: string; order?: number; visible?: boolean };
const defaults: Opportunity[] = [
  {
    "kind": "film",
    "titleFr": "Soumettre un film",
    "titleEn": "Submit your film",
    "textFr": "Que signifie faire du cinéma écologiquement ? Nous accueillons des films qui explorent cette question à travers leur sujet, leurs choix esthétiques, leurs pratiques de production ou les imaginaires qu'ils ouvrent. L'écocinéma n'est pas un genre figé, et nous sommes curieux de découvrir votre interprétation.",
    "textEn": "What does it mean to make cinema ecologically? We welcome films that explore this question through their subject, aesthetic choices, production practices or the imaginaries they open up. Ecocinema is not a fixed genre, and we are curious to discover your interpretation of it.",
    "ctaFr": "Soumettre un film",
    "ctaEn": "Submit your film",
    "infoFr": "Règlement de la compétition",
    "infoEn": "Rules & regulations",
    "order": 1
  },
  {
    "kind": "lab",
    "titleFr": "Participer à l'Ecocinema Lab",
    "titleEn": "Join the Ecocinema Lab",
    "textFr": "Et si nous fabriquions des films autrement ? Rejoignez un groupe international de créatifs pour expérimenter l'animation artisanale, des techniques de réalisation à faible impact environnemental et la création collective. Un espace pour repenser le cinéma en le pratiquant.",
    "textEn": "What if we made films differently? Join an international group of creative minds to experiment with handmade animation, low-impact filmmaking techniques and collective creation. A space to rethink cinema by making it.",
    "ctaFr": "Candidater",
    "ctaEn": "Apply now",
    "infoFr": "Découvrir le Lab",
    "infoEn": "Discover the Lab",
    "order": 2
  },
  {
    "kind": "volunteer",
    "titleFr": "Devenir bénévole",
    "titleEn": "Become a volunteer",
    "textFr": "Un festival se construit aussi grâce aux personnes qui œuvrent derrière l'écran. De l'accueil du public à l'aménagement des espaces, en passant par la documentation du festival et l'organisation des projections, il existe de nombreuses façons de contribuer à cette aventure collective.",
    "textEn": "A festival is also made by the people behind the screen. From welcoming audiences and preparing spaces to documenting the festival and helping with screenings, there are many ways to contribute to this collective adventure.",
    "ctaFr": "Devenir bénévole",
    "ctaEn": "Become a volunteer",
    "infoFr": "",
    "infoEn": "",
    "order": 3
  },
  {
    "kind": "partner",
    "titleFr": "Devenir partenaire",
    "titleEn": "Become a partner",
    "textFr": "Nous souhaitons faire grandir Ec(h)o à travers des collaborations qui ont du sens. Que vous soyez une structure culturelle, une institution publique, une initiative locale, un établissement d'enseignement ou simplement une organisation qui partage notre vision, imaginons ensemble ce que nous pourrions construire.",
    "textEn": "We want Ec(h)o to grow through meaningful collaborations. Whether you are a cultural organisation, a public institution, a local initiative, an educational institution or simply an organisation that shares our vision, we would love to explore what we could build together.",
    "ctaFr": "Collaborons",
    "ctaEn": "Let's collaborate",
    "infoFr": "",
    "infoEn": "",
    "order": 4
  }
];
const styles: Record<string,string> = {film:'bg-[#283225] text-[#f7eb78]',lab:'bg-[#aa6028] text-[#f1e8d5]',volunteer:'bg-[#f7eb78] text-[#283225]',partner:'bg-[#f1e8d5] text-[#283225]'};
const statuses: Record<string,string[]> = {open:['Appel ouvert','Open call'],soon:['Prochainement','Coming soon'],closed:['Candidatures clôturées','Applications closed'],year:['Ouvert toute l’année','Open year-round']};
function effective(item: Opportunity) {
  const now = new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Paris'});
  if (item.status === 'closed') return 'closed';
  if (item.deadline && item.deadline < now) return 'closed';
  if (item.opensAt && item.opensAt > now) return 'soon';
  return item.status || '';
}
function safeLink(url?: string) { return url && (/^https?:\/\//i.test(url) || (url.startsWith('/') && !url.startsWith('//') && !url.includes('\\'))) ? url : undefined; }
export default function EchoInvolved({fr, opportunities, photos, title, intro}: {fr:boolean; opportunities?: Opportunity[]; photos:Record<string,string|undefined>; title?:string; intro?:string}) {
  const reduced = useReducedMotion();
  const items = defaults.map(d => ({...d,...opportunities?.find(o=>o.kind===d.kind)})).filter(o=>o.visible!==false).sort((a,b)=>Number(effective(b)==='open')-Number(effective(a)==='open') || (a.order??0)-(b.order??0));
  const date = (value:string) => new Intl.DateTimeFormat(fr?'fr-FR':'en-GB',{dateStyle:'long',timeZone:'UTC'}).format(new Date(`${value}T00:00:00Z`));
  return <>
    <section className="echo-paper bg-[#283225] px-6 py-14 text-[#f7eb78] md:px-16 md:py-20">
      <motion.h1 initial={reduced?false:{y:24}} animate={{y:0}} transition={{duration:0.65}} className="echo-serif text-5xl leading-none md:text-[clamp(3rem,6vw,6rem)]">{title || (fr?'Participer':'Get involved')}</motion.h1>
      <p className="mt-8 max-w-3xl whitespace-pre-line text-lg leading-relaxed text-[#f1e8d5] md:text-xl">{intro || (fr?"Ec(h)o est bien plus qu'une programmation de films. C'est un espace collectif d'expérimentation, de création et de rencontres. Que vous réalisiez des films, souhaitiez expérimenter d'autres manières de créer, contribuer à faire vivre le festival ou développer une collaboration avec nous, il existe plusieurs façons de prendre part à Ec(h)o.":"Ec(h)o is more than a programme of films. It is a collective space for experimentation, creation and encounters. Whether you make films, want to experiment with other ways of creating, help bring the festival to life or develop a collaboration with us, there are many ways to be part of Ec(h)o.")}</p>
    </section>
    <div className="echo-paper bg-[#f1e8d5] px-4 py-8 md:px-12 md:py-14"><div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-2">
    {items.map((o,i)=>{
      const status=effective(o);
      const image=o.image || photos[o.kind];
      const application=safeLink(o.applicationUrl);
      const info=safeLink(o.infoUrl || (o.kind==='lab'?'/festivals/echo/lab':undefined));
      const canApply=application && (status==='open'||status==='year');
      const label=fr?o.ctaFr:o.ctaEn;
      const infoLabel=fr?o.infoFr:o.infoEn;
      return <section key={o.kind} id={`involved-${o.kind}`} className={`echo-paper scroll-mt-28 overflow-hidden p-6 md:p-10 ${styles[o.kind]} ${i<2 ? 'md:col-span-2' : 'md:col-span-1'}`}>
        <div className={`grid items-start gap-6 ${i<2 ? 'md:grid-cols-[1fr_1.2fr] md:items-center md:gap-12' : 'grid-cols-1'}`}>
          <motion.div initial={reduced?false:{y:36}} whileInView={{y:0}} viewport={{once:true,amount:0.15}} transition={{duration:0.8,ease:[0.22,1,0.36,1]}} className={i===1?'relative md:order-2':'relative'}>
            {image?<div className="relative aspect-[16/10] overflow-hidden"><Image src={image} alt="" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover transition-transform duration-700 hover:scale-105 motion-reduce:transform-none" /></div>:<div aria-hidden="true" className="flex aspect-[16/10] items-center justify-center border-y border-current text-[clamp(4rem,10vw,9rem)]">( {String(defaults.findIndex(d=>d.kind===o.kind)+1).padStart(2,'0')} )</div>}
          </motion.div>
          <div>
            <p className="mb-5 text-sm uppercase tracking-widest">0{defaults.findIndex(d=>d.kind===o.kind)+1} / EC(H)O</p>
            <h2 className="echo-serif text-4xl leading-none md:text-[clamp(2.5rem,3.5vw,4rem)]">{fr?o.titleFr:o.titleEn}</h2>
            {statuses[status] && <div className="mt-5 flex flex-wrap items-center gap-3 text-sm"><span className="border border-current px-3 py-1">{statuses[status][fr?0:1]}</span>{status==='soon'&&o.opensAt&&<span>{fr?'Ouverture : ':'Opens: '}{date(o.opensAt)}</span>}{o.deadline&&status!=='year'&&<span>{fr?'Date limite : ':'Deadline: '}{date(o.deadline)}</span>}</div>}
            <p className="my-5 max-w-prose whitespace-pre-line text-base leading-relaxed md:text-lg">{fr?o.textFr:o.textEn}</p>
            <div className="flex flex-wrap gap-3 border-t border-current pt-5">{canApply&&label&&<Link href={application} className="echo-ticket">{label} ↗</Link>}{info&&infoLabel&&<Link href={info} className="echo-ticket">{infoLabel} ↗</Link>}</div>
          </div>
        </div>
      </section>;
    })}
    </div></div>
  </>;
}
