'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IHomePresentationSection } from '../../../types';
import urlForImage from '../../../sanity/lib/image';
import SectionContainer from '../global/SectionContainer';
import LinkButton from '../global/buttons/LinkButton';

interface IProps {
  data: IHomePresentationSection;
}

function Presentation({ data }: IProps) {
  const [active, setActive] = useState(0);
  const [positions, setPositions] = useState([[2,5],[57,19],[0,73],[54,88],[0,40],[60,55]]);
  const selectActivity = (index: number) => {
    setActive(index);
    const zones = [[0,4],[54,8],[0,39],[55,43],[0,76],[54,80]];
    const shuffled = zones.map(([x,y]) => ({position:[x+Math.random()*8,y+Math.random()*10],order:Math.random()}))
      .sort((a,b) => a.order-b.order).map(zone => zone.position);
    setPositions(shuffled);
  };
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, {stiffness:90,damping:22});
  const smoothY = useSpring(pointerY, {stiffness:90,damping:22});
  const rotateY = useTransform(smoothX, [-1,1], [-13,13]);
  const rotateX = useTransform(smoothY, [-1,1], [10,-10]);
  const photoX = useTransform(smoothX, [-1,1], [-12,12]);
  const photoY = useTransform(smoothY, [-1,1], [-10,10]);
  const wordsX = useTransform(smoothX, [-1,1], [24,-24]);
  const wordsY = useTransform(smoothY, [-1,1], [18,-18]);
  const fr = selectedLanguage === 'Fr';
  const headline = (fr ? data.headlineFr || 'L’avenir n’est pas\nquelque chose que\nl’on attend.' : data.headlineEn || 'The future is not\nsomething\nwe wait for.').split('\n').filter(line => line.trim());
  const items = data.contentType || [];
  const current = items[active] || items[0];
  const keywords = fr ? [
    ['Éducation non-formelle', 'Imagination collective', 'Apprendre ensemble', 'Pensée critique'],
    ['Artivisme', 'Résidences', 'Futurs désirables', 'Création collective'],
    ['Cinéma', 'Récits', 'Communication', 'Production audiovisuelle'],
  ] : [
    ['Non-formal education', 'Collective imagination', 'Learning together', 'Critical thinking'],
    ['Artivism', 'Residencies', 'Desirable futures', 'Collective creation'],
    ['Cinema', 'Storytelling', 'Communication', 'Audiovisual production'],
  ];

  const configuredKeywords = fr ? current?.keywordsFr : current?.keywordsEn;
  const floatingKeywords = (configuredKeywords ?? keywords[active] ?? []).filter(word => word.trim()).slice(0,6);


  return (
    <SectionContainer id="presentation" className="py-12 md:py-20">
      <p className="mb-5 font-josefin text-sm font-bold uppercase tracking-widest text-primary">
        {fr ? data.eyebrowFr || 'Notre démarche' : data.eyebrowEn || 'Our approach'}
      </p>
      <h2 className="max-w-6xl font-francoisOne text-3xl uppercase leading-tight text-primary md:text-4xl">
        {headline.join(' ')}
      </h2>
      <p className="mt-4 max-w-3xl whitespace-pre-line font-josefin text-lg text-textColor">
        {fr ? data.textFr : data.textEn}
      </p>
      {current && (
        <div className="mt-4">
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_1.15fr]" onPointerMove={event => {
            if (reduceMotion || event.pointerType !== 'mouse') return;
            const rect = event.currentTarget.getBoundingClientRect();
            pointerX.set((event.clientX-rect.left)/rect.width*2-1);
            pointerY.set((event.clientY-rect.top)/rect.height*2-1);
          }} onPointerLeave={() => {pointerX.set(0);pointerY.set(0);}}>
            <div className="relative z-10 order-2 flex flex-col gap-2 py-2 lg:order-2 lg:gap-4">
              {items.map((item, index) => (
                <div key={item._key} className="relative">
                  <motion.button type="button" aria-expanded={active === index} aria-controls={`approach-${item._key}`} onMouseEnter={() => selectActivity(index)} onFocus={() => {if (active !== index) selectActivity(index);}} onClick={() => {if (active !== index) selectActivity(index);}} animate={{x:active === index && !reduceMotion ? 12 : 0}} transition={{type:'spring',stiffness:110,damping:20}} className={`relative z-10 block w-full py-3 text-left font-francoisOne text-[clamp(1.65rem,3.5vw,3.75rem)] leading-[1.02] tracking-tight focus-visible:outline focus-visible:outline-primary ${active === index ? 'text-primary' : 'text-primary/45'}`}>
                    {fr ? item.nameFr : item.nameEn}
                  </motion.button>
                  <motion.div id={`approach-${item._key}`} initial={false} animate={{height:active === index ? 'auto' : 0}} transition={{duration:reduceMotion ? 0 : 0.35,ease:'easeInOut'}} className="overflow-hidden" aria-hidden={active !== index}>
                    <div className="pb-3 pt-2 pl-3">
                      <p className="whitespace-pre-line font-josefin text-lg text-textColor">{fr ? item.descriptionFr : item.descriptionEn}</p>
                      {active === index && item.nameFr === 'Création' && <LinkButton className="mt-5" textEn="Artistic Grant" textFr="Bourse Artistique" link="/offers" query="artisticGrant"/>}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
            <div className="relative order-1 aspect-[5/4] lg:order-1 lg:self-start" style={{perspective:1000}}>
              <motion.div className="absolute inset-[6%]" style={{rotateX,rotateY,x:photoX,y:photoY,transformStyle:"preserve-3d"}}>
              {items.map((item,index) => item.image?.asset && (
                <motion.div key={item._key} initial={false} animate={{opacity:active === index ? 1 : 0,scale:active === index ? 1 : 0.88}} transition={{duration:reduceMotion ? 0 : 0.65}} className="absolute inset-0" aria-hidden={active !== index}>
                  <motion.div animate={reduceMotion ? {y:0,rotate:0} : {y:[0,-10,0],rotate:[-2,1,-2]}} transition={{duration:6,repeat:reduceMotion ? 0 : Infinity,ease:'easeInOut'}} className="absolute inset-0">
                    <div className="absolute inset-0">
                      <Image src={urlForImage(item.image.asset).width(1200).url()} alt={item.image.alt || (fr ? item.nameFr : item.nameEn)} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover"/>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
              </motion.div>
              <motion.div key={current._key} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10" style={{x:wordsX,y:wordsY,rotateX,rotateY}}>
                {floatingKeywords.map((word,n) => <motion.span key={word} initial={reduceMotion ? false : {scale:0.8,y:8}} animate={reduceMotion ? {scale:1,y:0,left:`${positions[n][0]}%`,top:`${positions[n][1]}%`} : {scale:1,y:[0,-8,0],left:`${positions[n][0]}%`,top:`${positions[n][1]}%`}} transition={{left:{duration:reduceMotion ? 0 : 0.45},top:{duration:reduceMotion ? 0 : 0.45},y:{duration:3+n*0.5,repeat:reduceMotion ? 0 : Infinity,ease:'easeInOut'},scale:{duration:0.35}}} className="absolute max-w-[40%] font-francoisOne text-base leading-tight tracking-tight md:text-xl" style={{left:`${positions[n][0]}%`,top:`${positions[n][1]}%`}}><span className="inline box-decoration-clone px-1.5 py-0.5" style={{backgroundColor:['#febe10','#13795f','#c9e4bf','#dd6d48','#f7eb67','#184f39'][n],color:['#184f39','#fffff8','#184f39','#184f39','#184f39','#fffff8'][n]}}>{word}</span></motion.span>)}
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </SectionContainer>
  );
}

export default Presentation;
