'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import BasicText from '../global/text/BasicText';
import { IHomeHeader } from '../../../types';
import LinkButton from '../global/buttons/LinkButton';
import urlForImage from '../../../sanity/lib/image';
import HeroLab from './HeroLab';
import type { SanityImage } from '../../../types';

interface IProps {
  data: IHomeHeader;
  gallery?: SanityImage[];
}

function Header({ data, gallery = [] }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const [variant, setVariant] = useState('editorial');
  useEffect(() => { const saved = sessionStorage.getItem('rakonto-hero-preview'); if (saved && ['original', 'editorial', 'cinematic', 'collage', 'manifesto', 'archive'].includes(saved)) setVariant(saved); }, []);
  const reduced = useReducedMotion();
  useEffect(() => { document.body.dataset.heroPreview = variant; return () => { delete document.body.dataset.heroPreview; }; }, [variant]);
  const headline = (fr ? data.headlineFr || 'Imaginons\ndes futurs\ndésirables' : data.headlineEn || 'Envisioning\ndesirable\nfutures').split('\n').filter(line => line.trim());
  const entrance = (delay: number, x = 0, y = 24) => ({
    initial: reduced ? false as const : { opacity: 0, x, y },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: { duration: reduced ? 0 : 0.75, delay: reduced ? 0 : delay },
  });

  const selector = <aside className="fixed bottom-28 right-3 sm:bottom-3 z-[9998] max-w-[calc(100vw-24px)] border border-[#184f39] bg-[#fffff8] p-2 text-xs text-[#184f39] shadow-lg"><details><summary className="cursor-pointer font-bold">Hero Lab · {variant}</summary><div className="mt-2 flex max-w-[320px] flex-wrap gap-1">{['original', 'editorial', 'cinematic', 'collage', 'manifesto', 'archive'].map(option => <button key={option} type="button" aria-pressed={variant === option} className={`border border-[#184f39] px-2 py-2 capitalize ${variant === option ? 'bg-[#184f39] text-white' : ''}`} onClick={() => { setVariant(option); sessionStorage.setItem('rakonto-hero-preview', option); }}>{option}</button>)}</div></details></aside>;
  if (variant !== 'original') return <><HeroLab variant={variant} data={data} fr={fr} headline={headline} photos={gallery.filter(image => image?.asset).slice(0, 12).map(image => urlForImage(image.asset).width(1400).url())} />{selector}</>;
  return (
    <><section id="rakonto-home-hero" className="w-full bg-background px-5 pt-28 pb-12 md:px-10 md:pb-20 xl:px-12">
      <div className="mx-auto max-w-content">
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-0">
          <div className="relative z-10 lg:pr-8">
            <motion.p initial={entrance(0.05).initial} animate={entrance(0.05).animate} transition={entrance(0.05).transition} className="mb-6 font-josefin text-sm font-bold uppercase tracking-widest text-primary">
              {fr ? data.eyebrowFr || 'Art · Éducation · Imaginaires' : data.eyebrowEn || 'Art · Education · Imagination'}
            </motion.p>
            <h1 className="font-francoisOne text-[clamp(2.7rem,6.5vw,7rem)] font-bold uppercase leading-[0.98] tracking-tight text-primary">
              {headline.map((line, index) => (
                <motion.span key={line} initial={entrance(0.15 + index * 0.15, 0, 36).initial} animate={entrance(0.15 + index * 0.15, 0, 36).animate} transition={entrance(0.15 + index * 0.15, 0, 36).transition} className="block">{line}{index === headline.length - 1 && !line.endsWith('.') && <span className="text-tertiary">.</span>}</motion.span>
              ))}
            </h1>
            <motion.p initial={entrance(0.65).initial} animate={entrance(0.65).animate} transition={entrance(0.65).transition} className="mt-6 max-w-lg font-josefin text-xl font-bold text-primary md:text-2xl">
              {fr ? data.subtitleFr || 'À travers l’art et l’éducation non-formelle' : data.subtitleEn || 'Through art and non-formal education'}
            </motion.p>
          </div>
          <motion.div initial={entrance(0.2, 24, 0).initial} animate={entrance(0.2, 24, 0).animate} transition={entrance(0.2, 24, 0).transition} className="relative">
            <Image
              src={data.heroImage?.asset ? urlForImage(data.heroImage.asset).width(1600).url() : "/backgroundHome/rakonto-website-banner-2.webp"}
              alt={data.heroImage?.alt || "Rakonto"}
              width={1200}
              height={800}
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="block h-auto w-full object-contain"
            />
            <motion.span initial={entrance(0.75, -12, -12).initial} animate={entrance(0.75, -12, -12).animate} transition={entrance(0.75, -12, -12).transition} aria-hidden="true" className="pointer-events-none absolute -left-2 -top-2 h-14 w-14 md:h-20 md:w-20"><Image src="/patternTL3.svg" alt="" width={100} height={100} className="h-full w-full" /></motion.span>
            <motion.span initial={entrance(0.85, 12, 12).initial} animate={entrance(0.85, 12, 12).animate} transition={entrance(0.85, 12, 12).transition} aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 h-14 w-14 md:h-20 md:w-20"><Image src="/patternBR3.svg" alt="" width={100} height={100} className="h-full w-full" /></motion.span>
          </motion.div>
        </div>
        <motion.div initial={entrance(0.85).initial} animate={entrance(0.85).animate} transition={entrance(0.85).transition} className="mt-10 flex flex-col items-start gap-6 border-t border-primary/20 pt-6 md:flex-row md:items-center md:justify-between">
          <BasicText className="max-w-2xl font-josefin text-lg" contentEn={data.textEn} contentFr={data.textFr} />
          <LinkButton className="shrink-0" textEn={data.callToAction.nameEn} textFr={data.callToAction.nameFr} link={data.callToAction.link} />
        </motion.div>
      </div>
    </section>{selector}</>
  );
}

export default Header;
