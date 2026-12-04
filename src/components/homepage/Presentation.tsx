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
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden bg-primary/5 lg:sticky lg:top-28">
            {items.map((item, index) => item.image?.asset && (
              <motion.div key={item._key} initial={false} animate={{ opacity: index === active ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.45 }} className="absolute inset-0" aria-hidden={index !== active}>
                <Image src={urlForImage(item.image.asset).width(1200).url()} alt={item.image.alt || (fr ? item.nameFr : item.nameEn)} fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
              </motion.div>
            ))}
            <Image src="/patternTL3.svg" alt="" aria-hidden="true" width={100} height={100} className="pointer-events-none absolute left-0 top-0 h-14 w-14" />
            <Image src="/patternBR3.svg" alt="" aria-hidden="true" width={100} height={100} className="pointer-events-none absolute bottom-0 right-0 h-14 w-14" />
          </div>
          <div className="border-t border-primary/40">
            {items.map((item, index) => (
              <div key={item._key} className="border-b border-primary/40">
                <button type="button" aria-expanded={active === index} aria-controls={`approach-${item._key}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} className="flex w-full items-center gap-4 py-5 text-left text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                  <span className="font-josefin text-sm">{String(index + 1).padStart(2, '0')}</span>
                  <span className="flex-1 font-francoisOne text-3xl uppercase leading-tight md:text-4xl">{fr ? item.nameFr : item.nameEn}</span>
                  <span aria-hidden="true" className="text-2xl">{active === index ? '−' : '+'}</span>
                </button>
                <div id={`approach-${item._key}`} hidden={active !== index} className="pb-6 pl-9">
                  <p className="whitespace-pre-line font-josefin text-lg text-textColor">{fr ? item.descriptionFr : item.descriptionEn}</p>
                  {item.nameFr === 'Création' && (
                    <LinkButton className="mt-5" textEn="Artistic Grant" textFr="Bourse Artistique" link="/offers" query="artisticGrant" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </SectionContainer>
  );
}

export default Presentation;
