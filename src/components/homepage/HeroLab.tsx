'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import type { IHomeHeader } from '../../../types';
import BasicText from '../global/text/BasicText';
import LinkButton from '../global/buttons/LinkButton';
import HeroCollage from './HeroCollage';

export default function HeroLab({ variant, data, fr, headline, photos }: { variant: string; data: IHomeHeader; fr: boolean; headline: string[]; photos: string[] }) {
  const reduced = useReducedMotion();
  const images = Array.from(new Set([...photos, '/backgroundHome/DSC04775.webp', '/GroupHelping_Mountain.webp', '/GroupHelping_Mountain2.webp']));
  const cinematic = variant === 'cinematic';
  const collage = variant === 'collage';
  const manifesto = variant === 'manifesto';
  const archive = variant === 'archive';
  const editorial = variant === 'editorial';
  const eyebrow = fr ? data.eyebrowFr || 'Art · Éducation · Imaginaires' : data.eyebrowEn || 'Art · Education · Imagination';
  const subtitle = fr ? data.subtitleFr || 'À travers l’art et l’éducation non-formelle' : data.subtitleEn || 'Through art and non-formal education';
  const title = <h1 className="font-francoisOne relative text-[clamp(2.6rem,7.8vw,8.5rem)] font-extrabold leading-[0.91] tracking-[-0.065em]">{headline.map((line,index)=><motion.span key={line} initial={reduced ? false : {y:32}} animate={{y:0}} transition={{duration:0.7,delay:index*0.12}} className="block">{line}{index===headline.length-1 && !line.endsWith('.') && <span style={{color:manifesto?'#184f39':'#febe10'}}>.</span>}</motion.span>)}</h1>;
  return <section key={variant} style={{background:({manifesto:'#febe10',collage:'#13795f'} as Record<string,string>)[variant] || '#13795f',color:manifesto?'#184f39':'#fffff8'}} id="rakonto-home-hero" className={`font-josefin relative isolate w-full overflow-hidden px-5 pb-12 md:px-12 md:pb-16 ${collage ? 'pt-16' : 'pt-28'}`}>
    {cinematic && <div className="absolute inset-0 -z-10"><Image src={images[0]} alt="" fill priority sizes="100vw" className="object-cover"/></div>}
    {editorial && <div aria-hidden="true" className="absolute -right-[12vw] top-[12%] -z-10 h-[52vw] w-[52vw] rounded-full border-[clamp(20px,6vw,100px)] border-[#91c98c]/20"/>}
    {manifesto && <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden"><div className="absolute -right-[8vw] top-[10%] h-[60vw] w-[32vw] rotate-[32deg] bg-[#dd6d48]"/><div className="absolute bottom-0 right-[12%] h-[24vw] w-[24vw] rounded-full border-[3vw] border-[#184f39]"/><div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(#184f39 0.7px, transparent 0.7px)',backgroundSize:'5px 5px'}}/></div>}
    <div className="relative mx-auto flex min-h-[65vh] max-w-content flex-col justify-between gap-10">
      {!collage && <div className="flex justify-between gap-4 border-b border-current pb-4 text-xs font-bold uppercase tracking-[0.2em]"><span>{eyebrow}</span><span>Rakonto / 01</span></div>}
      {collage ? <HeroCollage photos={images} headline={headline} subtitle={subtitle}/> : <div className="relative py-8"><div className="relative z-10">{title}<p className="mt-8 max-w-xl text-lg font-bold md:text-2xl">{subtitle}</p></div></div>}
      {archive && <div className="relative -mx-5 overflow-hidden md:-mx-12"><motion.div animate={reduced?undefined:{x:['0%','-50%']}} transition={{duration:45,repeat:Infinity,ease:'linear'}} className="flex w-max gap-3">{[0,1].map(copy=><div key={copy} className="flex gap-3">{images.map(src=><div key={src} className="relative h-32 w-48 shrink-0 md:h-48 md:w-72"><Image src={src} alt="" fill sizes="288px" className="object-cover"/></div>)}</div>)}</motion.div></div>}
      <div className="flex flex-col items-start justify-between gap-6 border-t border-current pt-6 md:flex-row md:items-center"><BasicText className="max-w-2xl font-josefin text-lg" contentEn={data.textEn} contentFr={data.textFr}/><div className="bg-[#fffff8] p-1 text-[#184f39]"><LinkButton textEn={data.callToAction.nameEn} textFr={data.callToAction.nameFr} link={data.callToAction.link}/></div></div>
    </div>
  </section>;
}
