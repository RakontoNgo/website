'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { animate, motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { Block, ITeam, IOurHistoryTextSection, SanityImage } from '../../../types';
import urlForImage from '../../../sanity/lib/image';
import Body from '../articles/Body';

interface Milestone {
  _key: string;
  date: string;
  titleEn: string;
  titleFr: string;
  textEn: string;
  textFr: string;
  image?: SanityImage;
}

interface Props {
  editorial?: Record<string, string | number>;
  banner: { introImage: SanityImage };
  sections: IOurHistoryTextSection[];
  roots: IOurHistoryTextSection;
  mission: { TextEn: Block[]; textFr: Block[]; TextEn2: Block[]; textFr2: Block[] };
  history: { Dates?: Milestone[] };
  team: ITeam[];
}

const categories = [
  { id: 'coordination', en: 'Coordination', fr: 'Coordination' },
  { id: 'board', en: 'Executive board', fr: 'Bureau associatif' },
  { id: 'operational', en: 'Volunteers & interns', fr: 'Volontaires et stagiaires' },
  { id: 'other', en: 'Other members', fr: 'Autres membres' },
];

function ImpactNumber({ value, fr = false, percent = false }: { value: number; fr?: boolean; percent?: boolean }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [number, setNumber] = useState(value);
  useEffect(() => {
    if (!visible || reduced) return undefined;
    const controls = animate(0, value, { duration: 1.5, ease: 'easeOut', onUpdate: setNumber });
    return () => controls.stop();
  }, [visible, reduced, value]);
  const formatted = (reduced || !visible ? value : number).toFixed(percent ? 1 : 0);
  return <motion.span onViewportEnter={() => setVisible(true)} viewport={{ once: true }}>{fr ? formatted.replace('.', ',') : formatted}{percent && ((fr ? ' %' : '%'))}</motion.span>;
}

function Photo({ image, className }: { image?: SanityImage; className: string }) {
  if (!image?.asset) return null;
  return <div className={`relative overflow-hidden ${className}`}><Image src={urlForImage(image.asset).width(1600).url()} alt={image.alt || ''} fill className="object-cover" sizes="(max-width: 768px) 100vw, 60vw" /></div>;
}

function StoryHero({ image, fr, copy }: { image: SanityImage; fr: boolean; copy: (key: string, french: boolean, en: string, frenchText: string) => string }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 0.12, 0.75, 1], [1, 1, 0.37, 0.25]);
  const photoRef = useRef<HTMLDivElement>(null);
  const trail = useRef<{x:number;y:number;time:number}[]>([]);
  useEffect(() => {
    const photo = photoRef.current;
    if (!photo || reduced || !window.matchMedia('(pointer: fine)').matches) return undefined;
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = photo.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (event.clientX - rect.left) / rect.width * 100;
      const y = (event.clientY - rect.top) / rect.height * 100;
      if (x < 0 || x > 100 || y < 0 || y > 100) return;
      const prev = trail.current[trail.current.length - 1];
      if (prev && Math.hypot(x-prev.x,y-prev.y)<1.2) return;
      trail.current.push({x,y,time:performance.now()});
      if (trail.current.length > 28) trail.current.shift();
    };
    const draw = (now: number) => {
      trail.current = trail.current.filter(point => now-point.time<950);
      const masks = trail.current.map(point => {
        const radius = Math.max(0,1-(now-point.time)/950)*95;
        return `radial-gradient(circle ${radius}px at ${point.x}% ${point.y}%, transparent 65%, #000 100%)`;
      });
      photo.style.maskImage = masks.length ? masks.join(',') : 'none';
      photo.style.maskComposite = 'intersect';
      frame = requestAnimationFrame(draw);
    };
    window.addEventListener('pointermove',move,{passive:true});
    frame = requestAnimationFrame(draw);
    return () => {window.removeEventListener('pointermove',move);cancelAnimationFrame(frame);photo.style.maskImage='none';trail.current=[];};
  }, [reduced]);
  const veil = useTransform(scrollYProgress, [0, 0.12, 0.75, 1], [0, 0, 0.48, 0.65]);
  const title = copy('hero1', fr, 'Imagining other futures since 2019.', 'Imaginer d’autres futurs depuis 2019.');
  return <section id="rakonto-story-hero" ref={ref} className={reduced ? 'relative bg-primary' : 'relative h-[180svh] md:h-[210svh] bg-primary'}>
    <div className={`isolate overflow-hidden flex items-center justify-center bg-primary ${reduced ? 'relative min-h-[65vh] flex-col gap-6 pt-24 pb-8' : 'sticky top-0 h-[100svh]'}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={{backgroundImage:"url('/brand/pattern-apple-tile.svg')",backgroundSize:'178px 237px',backgroundAttachment:'fixed',backgroundPosition:'0 0',opacity:0.08}}/>
      <h1 aria-label={title} className={`font-francoisOne leading-[0.95] tracking-tight text-center z-[1] ${reduced ? 'relative text-4xl md:text-6xl px-5 text-[#febe10]' : 'absolute inset-x-0 flex flex-col justify-center gap-1 md:gap-2 text-[clamp(2.6rem,9vw,10rem)]'}`}>
        {reduced ? title : [
          {id:'top',color:'text-[#febe10]',reverse:false},
          {id:'middle',color:'text-background',reverse:true},
          {id:'bottom',color:'text-[#febe10]',reverse:false},
        ].map(row => <motion.span key={row.id} aria-hidden="true" className={`flex w-max shrink-0 whitespace-nowrap ${row.color}`} initial={{x:row.reverse ? '0%' : '-50%'}} animate={{x:row.reverse ? '-50%' : '0%'}} transition={{duration:55,delay:row.id === 'bottom' ? -4.7 : 0,repeat:Infinity,ease:'linear'}}>
          {['a','b','c','d','e','f','g','h'].map(repetition => <span key={repetition} className="shrink-0 pr-[0.4em]">{title}</span>)}
        </motion.span>)}
      </h1>
      {image?.asset && <motion.div ref={photoRef} style={{scale:reduced ? 1 : scale}} className={`relative z-10 ${reduced ? 'w-[85%] aspect-video' : 'w-full h-full'}`}>
        <Image src={urlForImage(image.asset).width(2200).url()} alt={image.alt || ''} fill priority sizes="100vw" className="object-cover"/>
        <motion.div aria-hidden="true" className="absolute inset-0 bg-primary" style={{opacity:reduced ? 0 : veil}}/>
      </motion.div>}
      {!reduced && <div className="pointer-events-none absolute bottom-5 right-6 z-20 bg-primary px-3 py-2 text-xs uppercase tracking-widest text-background">{copy('hero3', fr, "Scroll", "Défiler")} ↓</div>}
    </div>
  </section>;
}

function ReactWord({word,reduced}:{word:string;reduced:boolean}) {
  return <span className="inline-block align-bottom overflow-hidden pb-[0.08em] mr-[0.22em]"><motion.span className="inline-block origin-bottom-left" variants={{hidden:reduced ? {y:0,rotate:0,scale:1} : {y:'110%',rotate:9,scale:0.85},visible:{y:0,rotate:0,scale:1,transition:{duration:reduced ? 0 : 0.75,ease:[0.16,1,0.3,1]}}}}>{word}</motion.span></span>;
}

function HomePhoto({ image, className, caption }: { image?: SanityImage; className: string; caption: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  if (!image?.asset) return null;
  return <motion.figure ref={ref} className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7, ease: 'easeOut' }}><div className="relative overflow-hidden aspect-[4/3] md:aspect-[var(--home-ratio,4/3)]"><motion.div className="absolute inset-0 scale-[1.14]" style={{ y: reduced ? 0 : y }}><Photo image={image} className="h-full w-full" /></motion.div></div><figcaption className="mt-2 text-xs tracking-wide text-primary">{caption}</figcaption></motion.figure>;
}

export default function AboutContent({ banner, sections, roots, mission, history, team, editorial }: Props) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const copy = (key: string, french: boolean, en: string, frenchText: string) => String(editorial?.[`${key}${french ? 'Fr' : 'En'}`] ?? (french ? frenchText : en));
  const metric = (key: string, fallback: number) => Number(editorial?.[key] ?? fallback);
  const reduced = useReducedMotion();
  const [dateIndex, setDateIndex] = useState(0);
  const [category, setCategory] = useState('all');
  const dates = history.Dates || [];
  const timelineRef = useRef<HTMLElement>(null);
  const timelinePanelRef = useRef<HTMLDivElement>(null);
  const [scrollStory, setScrollStory] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const update = () => {
      const panel = timelinePanelRef.current;
      setScrollStory(media.matches && !reduced && !!panel && panel.scrollHeight <= window.innerHeight - 112);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [reduced, dateIndex, fr]);
  const { scrollYProgress: storyProgress } = useScroll({ target: timelineRef, offset: ['start 112px', 'end end'] });
  useMotionValueEvent(storyProgress, 'change', progress => {
    if (scrollStory && dates.length > 1) setDateIndex(Math.min(dates.length - 1, Math.max(0, Math.round(progress * (dates.length - 1)))));
  });
  const selectYear = (index: number) => {
    setDateIndex(index);
    const section = timelineRef.current;
    if (scrollStory && section && dates.length > 1) {
      const start = section.getBoundingClientRect().top + window.scrollY - 112;
      const distance = section.offsetHeight - window.innerHeight + 112;
      window.scrollTo({ top: start + distance * index / (dates.length - 1), behavior: 'auto' });
    }
  };
  const date = dates[dateIndex];
  const heading = 'font-francoisOne text-3xl md:text-5xl leading-tight';
  const label = 'font-josefin uppercase tracking-widest text-sm mb-4';
  const inner = 'max-w-content mx-auto px-5 md:px-10 xl:px-12';
  const group = (member: ITeam) => member.teamGroup || 'other';
  return (
    <main className="w-full font-josefin">
      <StoryHero image={banner.introImage} fr={fr} copy={copy} />
      <section className="relative bg-primary text-background py-16 md:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:"url('/brand/pattern-apple-tile.svg')",backgroundSize:"178px 237px",backgroundAttachment:"fixed",backgroundPosition:"0 0",opacity:0.08}}/>
        <div className={`${inner} relative`}>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{hidden:{},visible:{transition:{staggerChildren:reduced ? 0 : 0.085}}}} className="font-francoisOne max-w-6xl text-[clamp(2.2rem,5.8vw,6rem)] leading-[1.06] tracking-tight">
            {[
              {text:copy('intro1', fr, "Somewhere between an", "Entre"),accent:false},
              {text:copy('intro2', fr, "artistic collective,", "collectif artistique,"),accent:true},
              {text:copy('intro3', fr, "an educational space", "espace pédagogique"),accent:true},
              {text:copy('intro4', fr, "and a", "et"),accent:false},
              {text:copy('intro5', fr, "production house.", "maison de production."),accent:true},
            ].map(phrase => <span key={phrase.text} className={phrase.accent ? 'text-[#febe10]' : 'text-background'}>{phrase.text.split(' ').map(word => <ReactWord key={word} word={word} reduced={Boolean(reduced)} />)}{' '}</span>)}
          </motion.h2>
          {sections[0] && <motion.div initial={reduced ? false : { y: 28 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, ease: 'easeOut' }} className="ml-auto mt-10 md:mt-16 max-w-2xl text-lg [&_p]:!text-background [&_a]:!text-background"><Body blockEn={sections[0].TextEn} blockFr={sections[0].textFr} /></motion.div>}
        </div>
      </section>
      <section id="vision" className="relative scroll-mt-28 bg-primary text-background py-12 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:"url('/brand/pattern-apple-tile.svg')",backgroundSize:"178px 237px",backgroundAttachment:"fixed",backgroundPosition:"0 0",opacity:0.08}}/>
        <div className={`${inner} relative`}>
          <p className={`${label} text-yellow-300`}>01 / {copy('vision1', fr, "Our vision", "Notre vision")}</p>
          <motion.h2 initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0, ease: 'easeOut' }} className={`${heading} max-w-4xl mb-8`}>{copy('vision2', fr, "The ecosocial crisis is also a ", "La crise écosociale est aussi une ")}<span className="text-[#febe10]">{copy('vision3', fr, "cultural crisis.", "crise culturelle.")}</span></motion.h2>
          <div className="grid md:grid-cols-2 items-center gap-8 text-lg">
            <div className="flex justify-center">
              <motion.svg initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} viewBox="0 0 150 160" className="w-full max-w-[300px]" aria-hidden="true">
                <g fill="none" stroke="#91c98c" strokeWidth="2.5">
                  <motion.ellipse cx="75" cy="80" rx="24" ry="64" transform="rotate(0 75 80)" variants={{hidden: {pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0}, visible: {pathLength: 1, opacity: 1}}} transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : 0 }} />
                  <motion.ellipse cx="75" cy="80" rx="31" ry="61" transform="rotate(24 75 80)" variants={{hidden: {pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0}, visible: {pathLength: 1, opacity: 1}}} transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : 0.2 }} />
                  <motion.ellipse cx="75" cy="80" rx="38" ry="58" transform="rotate(48 75 80)" variants={{hidden: {pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0}, visible: {pathLength: 1, opacity: 1}}} transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : 0.4 }} />
                  <motion.ellipse cx="75" cy="80" rx="45" ry="55" transform="rotate(72 75 80)" variants={{hidden: {pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0}, visible: {pathLength: 1, opacity: 1}}} transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : 0.6 }} />
                  <motion.ellipse cx="75" cy="80" rx="52" ry="52" transform="rotate(96 75 80)" variants={{hidden: {pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0}, visible: {pathLength: 1, opacity: 1}}} transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : 0.8 }} />
                  <motion.ellipse cx="75" cy="80" rx="59" ry="49" transform="rotate(120 75 80)" variants={{hidden: {pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0}, visible: {pathLength: 1, opacity: 1}}} transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : 1 }} />
                  <motion.ellipse cx="75" cy="80" rx="66" ry="46" transform="rotate(144 75 80)" variants={{hidden: {pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0}, visible: {pathLength: 1, opacity: 1}}} transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : 1.2 }} />
                </g>
                <motion.circle cx="75" cy="80" r="13" fill="#febe10" variants={{hidden: {opacity: reduced ? 1 : 0, scale: reduced ? 1 : 0}, visible: {opacity: 1, scale: 1}}} transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 1.1 }} />
              </motion.svg>
            </div>
            <motion.div initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.2, ease: 'easeOut' }}><Body blockEn={mission.TextEn} blockFr={mission.textFr} /><Body blockEn={mission.TextEn2} blockFr={mission.textFr2} /></motion.div>
          </div>
        </div>
      </section>
      <section id="approach" className={`scroll-mt-28 ${inner} py-12 md:py-20`}>
        <p className={`${label} text-primary`}>02 / {copy('approach1', fr, "Our approach", "Notre démarche")}</p>
        <motion.h2 initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0, ease: 'easeOut' }} className={`${heading} text-primary mb-10`}>{copy('approach2', fr, "From imagination to action.", "De l’imagination à l’action.")}</motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {sections.slice(1).map((section, index) => <motion.article key={section._key} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : index * 0.18 }}><Photo image={section.image} className="aspect-square bg-apple-light/30" /><p className="text-primary mt-5">0{index + 1}</p><h3 className="font-francoisOne text-2xl text-primary my-3">{fr ? section.titleFr : section.titleEn}</h3><Body blockEn={section.TextEn} blockFr={section.textFr} /><div className="mt-6 border-t border-primary/20 pt-4 flex flex-wrap gap-2">{((fr ? section.keywordsFr : section.keywordsEn) || (index === 0 && (copy('approach3', fr, "Workshops · Non-formal education · Critical thinking · Utopian thinking", "Ateliers · Éducation non formelle · Pensée critique · Pensée utopique"))) || '').split('·').map(keyword => keyword.trim()).filter(Boolean).map((keyword, keywordIndex) => <motion.span initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : Math.min(keywordIndex, 6) * 0.09, ease: 'easeOut' }} key={keyword} className="bg-apple-light/60 text-forest-dark px-3 py-1.5 text-sm font-bold leading-snug">{keyword}</motion.span>)}</div></motion.article>)}
        </div>
      </section>
      <section id="history" ref={timelineRef} className="scroll-mt-28 bg-apple-light/50" style={scrollStory && dates.length > 1 ? { minHeight: `calc(100vh + ${(dates.length - 1) * 45}vh)` } : undefined}>
        <div ref={timelinePanelRef} className={`${inner} py-8 md:py-10 ${scrollStory ? 'md:sticky md:top-28' : ''}`}>
          <p className={`${label} text-primary`}>03 / {copy('history1', fr, "Our story", "Notre histoire")}</p>
          <motion.h2 initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0, ease: 'easeOut' }} className={`${heading} text-primary mb-10`}>{copy('history2', fr, "An ongoing adventure.", "Une aventure qui continue.")}</motion.h2>
          <div className="grid grid-cols-3 gap-2 pb-4 sm:grid-cols-4 lg:flex lg:overflow-x-auto lg:gap-3">{dates.map((item, index) => <motion.button key={item._key} type="button" aria-pressed={index === dateIndex} onClick={() => selectYear(index)} className={`min-w-0 lg:flex-1 lg:min-w-[100px] border-b-4 py-3 text-primary font-francoisOne text-2xl ${index === dateIndex ? 'border-[#febe10]' : 'border-secondary'}`}>{item.date}</motion.button>)}</div>
          {scrollStory && dates.length > 1 && <div className="h-1 bg-secondary/40 overflow-hidden"><motion.div className="h-full bg-[#febe10] origin-left" style={{ scaleX: storyProgress }} /></div>}
          {date && <motion.div key={date._key} initial={reduced ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduced ? 0 : 0.55 }} className="grid md:grid-cols-2 gap-8 mt-5"><div><h3 className="font-francoisOne text-3xl text-primary mb-4">{fr ? date.titleFr : date.titleEn}</h3><p className="text-lg whitespace-pre-line">{fr ? date.textFr : date.textEn}</p></div><Photo image={date.image || banner.introImage} className="aspect-[3/2] w-full max-w-[min(100%,57vh)] mx-auto" /></motion.div>}
        </div>
      </section>
      <section id="impact" className="scroll-mt-28 bg-primary text-background brand-lens-texture py-12 md:py-20">
        <div className={inner}>
          <p className={label}>04 / {copy('impact1', fr, "Our impact", "Notre impact")} — {copy('period', fr, '2025–2026', '2025–2026')}</p>
          <motion.h2 initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0, ease: 'easeOut' }} className={`${heading} mb-10`}>{copy('impact2', fr, "Small collective. ", "Un collectif. ")}<span className="text-[#febe10]">{copy('impact3', fr, "Big ambitions.", "De grandes ambitions.")}</span></motion.h2>
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 md:gap-5">
            <motion.div initial={reduced ? false : { opacity: 0, y: 35, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: reduced ? 0 : 0 }} whileHover={reduced ? undefined : { y: -4 }} className="relative overflow-hidden col-span-2 lg:col-span-7 bg-[#febe10] text-forest-dark p-6 md:p-10 min-h-[230px] flex flex-col justify-between">
              <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute right-0 bottom-0 w-1/2 h-full opacity-30" fill="none" stroke="currentColor" strokeWidth="2">
                <motion.circle cx="140" cy="110" r="90" initial={reduced ? false : { scale: 0.15, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: reduced ? 0 : 0 }} style={{ transformOrigin: '140px 110px' }} /><motion.circle cx="140" cy="110" r="70" initial={reduced ? false : { scale: 0.15, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: reduced ? 0 : 0.2 }} style={{ transformOrigin: '140px 110px' }} /><motion.circle cx="140" cy="110" r="50" initial={reduced ? false : { scale: 0.15, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: reduced ? 0 : 0.4 }} style={{ transformOrigin: '140px 110px' }} /><motion.circle cx="140" cy="110" r="30" initial={reduced ? false : { scale: 0.15, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, delay: reduced ? 0 : 0.6 }} style={{ transformOrigin: '140px 110px' }} />
              </svg>
              <p className="relative font-francoisOne text-7xl md:text-9xl leading-none"><ImpactNumber value={metric('participations', 251)} /></p>
              <p className="relative text-xl md:text-2xl font-bold">{copy('impact4', fr, "In-person participations", "Participations physiques")}</p>
            </motion.div>
            <motion.div initial={reduced ? false : { opacity: 0, y: 35, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: reduced ? 0 : 0.12 }} whileHover={reduced ? undefined : { y: -4 }} className="col-span-2 lg:col-span-5 bg-forest-dark p-6 md:p-8 flex items-center gap-5">
              <svg viewBox="0 0 120 120" className="w-2/5 shrink-0" aria-hidden="true">
                <circle cx="60" cy="60" r="48" fill="none" stroke="#91c98c" strokeOpacity=".35" strokeWidth="12" />
                <motion.circle cx="60" cy="60" r="48" fill="none" stroke="#febe10" strokeWidth="12" initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: metric('inclusion', 60.6) / 100 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.6, ease: 'easeOut' }} transform="rotate(-90 60 60)" />
                <circle cx="60" cy="60" r="19" fill="#91c98c" />
              </svg>
              <div><p className="font-francoisOne text-4xl md:text-6xl text-[#febe10]"><ImpactNumber value={metric('inclusion', 60.6)} fr={fr} percent /></p><p className="mt-3">{copy('impact5', fr, "Participations by people with fewer opportunities", "Participations de personnes ayant moins d’opportunités")}</p></div>
            </motion.div>
            {[
              { value: String(metric('artworks', 94)), en: copy('impact7', false, "Artworks created", "Œuvres artistiques créées"), fr: copy('impact7', true, "Artworks created", "Œuvres artistiques créées"), style: 'bg-apple-light text-forest-dark' },
              { value: String(metric('projects', 22)), en: copy('impact8', false, "International projects", "Projets internationaux"), fr: copy('impact8', true, "International projects", "Projets internationaux"), style: 'bg-[#dd6d48] text-forest-dark' },
              { value: String(metric('countries', 10)), en: copy('impact9', false, "Countries hosting projects", "Pays accueillant des projets"), fr: copy('impact9', true, "Countries hosting projects", "Pays accueillant des projets"), style: 'bg-forest-dark text-background' },
              { value: String(metric('resources', 7)), en: copy('impact10', false, "Educational works created", "Ressources éducatives créées"), fr: copy('impact10', true, "Educational works created", "Ressources éducatives créées"), style: 'bg-background text-primary' },
            ].map((item, index) => <motion.div initial={reduced ? false : { opacity: 0, y: 35, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: reduced ? 0 : 0.22 + index * 0.1 }} whileHover={reduced ? undefined : { y: -4 }} key={item.en} className={`lg:col-span-3 p-5 md:p-7 min-h-[160px] flex flex-col justify-between ${item.style}`}><p className="font-francoisOne text-5xl md:text-7xl leading-none"><ImpactNumber value={Number(item.value)} /></p><p className="mt-4 font-bold">{fr ? item.fr : item.en}</p></motion.div>)}
          </div>
          <p className="mt-6 text-sm">{copy('impact6', fr, "Annual activity figures · September 2025 – August 2026", "Bilan de l’exercice associatif · Septembre 2025 – août 2026")}</p>
        </div>
      </section>
      <section id="team" className={`scroll-mt-28 ${inner} py-12 md:py-20`}>
        <p className={`${label} text-primary`}>05 / {copy('people1', fr, "Our people", "Les personnes")}</p>
        <motion.h2 initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0, ease: 'easeOut' }} className={`${heading} text-primary mb-8`}>{copy('people2', fr, "The people behind Rakonto.", "Les personnes derrière Rakonto.")}</motion.h2>
        <div className="flex flex-wrap gap-2 mb-8">{[{ id: 'all', en: 'Everyone', fr: 'Tout le monde' }, ...categories].map(item => <button type="button" key={item.id} aria-pressed={category === item.id} onClick={() => setCategory(item.id)} className={`border border-primary px-4 py-2 ${category === item.id ? 'bg-primary text-background' : 'text-primary'}`}>{fr ? item.fr : item.en}</button>)}</div>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">{team.filter(member => category === 'all' || group(member) === category).map((member, index) => <motion.article initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : index % 4 * 0.12, ease: 'easeOut' }} key={member._id}><Photo image={member.profilPicture} className="aspect-square" /><h3 className="font-francoisOne text-xl text-primary mt-3">{member.firstName} {member.lastName}{(fr ? member.pronounsFr : member.pronounsEn) && <span className="ml-2 inline-block font-josefin text-sm font-normal opacity-75">{fr ? member.pronounsFr : member.pronounsEn}</span>}</h3><p className="text-primary">{fr ? member.roleFr : member.roleEn}</p><details className="mt-2"><summary className="cursor-pointer text-primary">{copy('people3', fr, "Read bio", "Lire la bio")}</summary><p className="mt-3 whitespace-pre-line">{fr ? member.descriptionFr : member.descriptionEn}</p></details></motion.article>)}</div>
      </section>
      <section id="home" className={`scroll-mt-28 ${inner} pb-12 md:pb-20`}>
        <div className="border-t border-secondary pt-10">
          <p className={`${label} text-primary`}>06 / {copy('home1', fr, "Our home", "Notre maison")} — Laroin, France</p>
          <motion.h2 initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0, ease: 'easeOut' }} className={`${heading} text-primary mb-8`}>{(() => {
            const custom = fr ? roots.homeHeadingFr : roots.homeHeadingEn;
            const selected = fr ? roots.homeHighlightFr : roots.homeHighlightEn;
            const fallback = fr ? 'Un lieu où prendre racine.' : 'A place to call home.';
            const title = custom || fallback;
            const defaultHighlight = fr ? 'prendre racine.' : 'call home.';
            const highlight = selected ?? (custom ? '' : defaultHighlight);
            const index = highlight ? title.indexOf(highlight) : -1;
            if (index < 0) return title;
            return <>{title.slice(0,index)}<span className="bg-[#febe10] px-1">{highlight}</span>{title.slice(index+highlight.length)}</>;
          })()}</motion.h2>
          <div className="relative md:flow-root">
            <HomePhoto image={roots.image} className={`relative [--home-ratio:16/9] ${roots.homePhotos?.[0]?.asset ? 'md:w-[78%]' : 'w-full'}`} caption={copy('mainCaption', fr, '01 — La Ferme Guilhembaqué · Laroin, France', '01 — La Ferme Guilhembaqué · Laroin, France')} />
            {roots.homePhotos?.[0]?.asset && <HomePhoto image={roots.homePhotos[0]} className="relative z-10 w-4/5 ml-auto -mt-6 md:absolute md:right-0 md:bottom-0 md:w-[27%] md:mt-0 md:translate-y-[12%] bg-background p-2 md:p-3 [--home-ratio:3/4]" caption={copy('home2', fr, "02 — Materials", "02 — Les matières")} />}
          </div>
          <motion.div initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0, ease: 'easeOut' }} className="max-w-3xl md:max-w-[68%] pt-4 pb-6 md:pt-5 md:pb-8 space-y-4 text-lg">
            <h3 className="font-francoisOne text-3xl md:text-5xl text-primary">{(fr ? roots.homePlaceTitleFr : roots.homePlaceTitleEn) ?? 'La Ferme Guilhembaqué'}</h3>
            <p className="whitespace-pre-line">{(fr ? roots.homePlaceTextFr : roots.homePlaceTextEn) ?? (fr ? 'Depuis nos premiers projets à Laroin, nous avons vu la Ferme Guilhembaqué prendre forme, se transformer et devenir un lieu de vie et d’expérimentation.\n\nEn 2027, nous y installons nos bureaux, avec une immense fierté de pouvoir habiter et contribuer à faire vivre un lieu qui incarne notre vision des futurs désirables.' : 'Since our first projects in Laroin, we have watched La Ferme Guilhembaqué take shape, transform and become a place for living and experimenting together.\n\nIn 2027, we are moving our offices here, immensely proud to make our home in a place that embodies our vision of desirable futures and to contribute to its collective life.')}</p>
          </motion.div>
          <div className="grid md:grid-cols-12 gap-4 md:gap-5 items-start">
            <HomePhoto image={roots.homePhotos?.[1]} className={`${roots.homePhotos?.[2]?.asset ? 'md:col-span-5 md:mt-5' : 'md:col-span-12'} [--home-ratio:3/4]`} caption={copy('home3', fr, "03 — Living things", "03 — Le vivant")} />
            <HomePhoto image={roots.homePhotos?.[2]} className={`${roots.homePhotos?.[1]?.asset ? 'md:col-span-7' : 'md:col-span-12'} [--home-ratio:16/10]`} caption={copy('home4', fr, "04 — Doing things together", "04 — Faire ensemble")} />
            <motion.div initial={reduced ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative md:col-span-12 bg-primary text-background brand-lens-texture p-6 md:p-9">
              <h3 className="font-francoisOne text-3xl md:text-5xl leading-tight">{copy('home5', fr, "Where ", "Là où les ")}<span className="text-[#febe10]">{copy('home6', fr, "desirable futures", "futurs désirables")}</span>{copy('home7', fr, " take shape.", " prennent forme.")}</h3>
            </motion.div>
          </div>
          <motion.div initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0, ease: 'easeOut' }} className="max-w-3xl mx-auto py-6 md:py-9 text-lg"><p>{copy('home8', fr, "A place where culture, ecology and social connection are not separate worlds, but dimensions of the same collective adventure. A space to experiment with other ways of living, creating and doing things together. Where we can allow ourselves to imagine, and begin to build, a future in harmony with one another and our planet.", "Un lieu où la culture, l’écologie et le lien social ne sont pas des mondes séparés, mais les dimensions d’une même aventure collective. Un espace où l’on peut expérimenter d’autres manières de vivre, de créer et de faire ensemble. Où l’on peut se permettre d’imaginer, mais aussi commencer à construire, un avenir en harmonie avec les autres et notre planète.")}</p></motion.div>
          <div className="grid md:grid-cols-12 gap-5 md:gap-8 items-start">
            <HomePhoto image={roots.homePhotos?.[3]} className={`${roots.homePhotos?.[4]?.asset ? 'md:col-span-7 md:mt-4' : 'md:col-span-12'} [--home-ratio:16/10]`} caption={copy('home9', fr, "05 — Living differently", "05 — Habiter autrement")} />
            <HomePhoto image={roots.homePhotos?.[4]} className={`${roots.homePhotos?.[3]?.asset ? 'md:col-span-5' : 'md:col-span-12'} [--home-ratio:4/3]`} caption={copy('home10', fr, "06 — Experimenting", "06 — Expérimenter")} />
          </div>
        </div>
      </section>
      <section className="bg-apple-light py-12 md:py-20">
        <div className={`${inner} grid md:grid-cols-2 gap-8 md:gap-12 items-center`}>
          <div>
            <motion.h2 initial={reduced ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0, ease: 'easeOut' }} className={`${heading} text-primary mb-5`}>{copy('community1', fr, "Be part of the story.", "Faites partie de l’histoire.")}</motion.h2>
            <p className="text-lg mb-6">{copy('community2', fr, "Ideas, curiosity, a little time? Come imagine and create other futures with us.", "Des idées, des envies, un peu de temps ? Venez imaginer et créer d’autres futurs avec nous.")}</p>
            <Link href={String(editorial?.communityLink ?? "/community")} className="rakonto-button rakonto-button-primary">{copy('community3', fr, "Join the community", "Rejoindre la communauté")} →</Link>
          </div>
          <motion.div initial={reduced ? false : { opacity: 0, scale: 0.94, clipPath: 'inset(0 0 100% 0)' }} whileInView={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.9 }}><Photo image={roots.communityPhoto || banner.introImage} className="aspect-[4/3]" /></motion.div>
        </div>
      </section>
    </main>
  );
}
