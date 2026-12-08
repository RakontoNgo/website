'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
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
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const reduceMotion = useReducedMotion();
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

  return (
    <SectionContainer id="presentation" className="py-12 md:py-20">
      <p className="mb-5 font-josefin text-sm font-bold uppercase tracking-widest text-primary">
        {fr ? data.eyebrowFr || 'Notre démarche' : data.eyebrowEn || 'Our approach'}
      </p>
      <h2 className="max-w-6xl font-francoisOne text-4xl uppercase leading-[1.12] text-primary md:text-6xl xl:text-7xl">
        {headline.map((line, index) => <span key={line} className="block"><span className={index === headline.length - 1 ? 'brand-free-highlight box-decoration-clone px-1' : undefined}>{line}</span></span>)}
      </h2>
      <p className="mt-6 max-w-3xl whitespace-pre-line font-josefin text-lg text-textColor">
        {fr ? data.textFr : data.textEn}
      </p>
      {current && (
        <div className="mt-12">
          <div className="grid items-center gap-6 lg:min-h-[470px] lg:grid-cols-[1.15fr_1fr]">
            <div className="relative z-10 flex flex-col gap-3 py-12 lg:gap-7">
              {items.map((item, index) => (
                <div key={item._key} className="relative">
                  <motion.button type="button" aria-expanded={active === index} aria-controls="approach-description" onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} animate={{x:active === index && !reduceMotion ? 12 : 0}} transition={{type:'spring',stiffness:110,damping:20}} className={`relative z-10 block w-full py-3 text-left font-francoisOne text-[clamp(2rem,4.6vw,5rem)] leading-[1.02] tracking-tight focus-visible:outline focus-visible:outline-primary ${active === index ? 'text-primary' : 'text-primary/45'}`}>
                    {fr ? item.nameFr : item.nameEn}
                  </motion.button>
                  {active === index && <div aria-hidden="true" className="pointer-events-none relative flex flex-wrap gap-x-4 gap-y-1 pb-2 lg:absolute lg:inset-0 lg:block">
                    {(keywords[index] || []).map((word, n) => <motion.span key={word} initial={reduceMotion ? false : {scale:0.8,y:8}} animate={reduceMotion ? {scale:1,y:0} : {scale:1,y:[0,-6,0]}} transition={{y:{duration:3+n*0.5,repeat:reduceMotion ? 0 : Infinity,ease:'easeInOut'},scale:{duration:0.35}}} className="font-josefin text-xs font-bold text-quaternary lg:absolute lg:whitespace-nowrap lg:text-sm" style={{left:['4%','53%','16%','66%'][n],top:['-17px','-23px','100%','105%'][n]}}>{word}</motion.span>)}
                  </div>}
                </div>
              ))}
            </div>
            <div className="relative aspect-[5/4]">
              <svg aria-hidden="true" className="absolute h-0 w-0"><defs><filter id="rakonto-approach-cloud" x="-25%" y="-25%" width="150%" height="150%"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="3" seed="7" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="45" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>
              {items.map((item,index) => item.image?.asset && (
                <motion.div key={item._key} initial={false} animate={{opacity:active === index ? 1 : 0,scale:active === index ? 1 : 0.88}} transition={{duration:reduceMotion ? 0 : 0.65}} className="absolute inset-0" aria-hidden={active !== index}>
                  <motion.div animate={reduceMotion ? {y:0,rotate:0} : {y:[0,-10,0],rotate:[-2,1,-2]}} transition={{duration:6,repeat:reduceMotion ? 0 : Infinity,ease:'easeInOut'}} className="absolute inset-0" style={{filter:'url(#rakonto-approach-cloud)'}}>
                    <div className="absolute inset-0" style={{maskImage:'radial-gradient(ellipse 48% 46% at 50% 50%, black 48%, rgba(0,0,0,.85) 65%, transparent 100%)'}}>
                      <Image src={urlForImage(item.image.asset).width(1200).url()} alt={item.image.alt || (fr ? item.nameFr : item.nameEn)} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover"/>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
          <div id="approach-description" className="mt-5 max-w-3xl border-t border-primary/30 pt-5">
            <p className="whitespace-pre-line font-josefin text-lg text-textColor">{fr ? current.descriptionFr : current.descriptionEn}</p>
            {current.nameFr === 'Création' && <LinkButton className="mt-5" textEn="Artistic Grant" textFr="Bourse Artistique" link="/offers" query="artisticGrant"/>}
          </div>
        </div>
      )}
    </SectionContainer>
  );
}

export default Presentation;
