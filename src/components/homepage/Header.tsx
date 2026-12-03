'use client';

import React from 'react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import BasicText from '../global/text/BasicText';
import { IHomeHeader } from '../../../types';
import LinkButton from '../global/buttons/LinkButton';

interface IProps {
  data: IHomeHeader;
}

function Header({ data }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';

  return (
    <section className="w-full bg-background px-5 pt-28 pb-12 md:px-10 md:pb-20 xl:px-12">
      <div className="mx-auto max-w-content">
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-0">
          <div className="relative z-10 lg:pr-8">
            <p className="mb-6 font-josefin text-sm font-bold uppercase tracking-widest text-primary">
              {fr ? 'Art · Éducation · Imaginaires' : 'Art · Education · Imagination'}
            </p>
            <h1 className="font-francoisOne text-[clamp(2.7rem,6.5vw,7rem)] font-bold uppercase leading-[0.98] tracking-tight text-primary">
              <span className="block">{fr ? 'Imaginons' : 'Envisioning'}</span>
              <span className="block">{fr ? 'des futurs' : 'desirable'}</span>
              <span className="block">{fr ? 'désirables' : 'futures'}<span className="text-tertiary">.</span></span>
            </h1>
            <p className="mt-6 max-w-lg font-josefin text-xl font-bold text-primary md:text-2xl">
              {fr ? "À travers l’art et l’éducation non-formelle" : 'Through art and non-formal education'}
            </p>
          </div>
          <div className="relative aspect-video">
            <iframe
              src="https://www.youtube-nocookie.com/embed/UnkXJ976mKo?autoplay=1&mute=1&loop=1&playlist=UnkXJ976mKo&playsinline=1&rel=0"
              title={fr ? "Vidéo de Rakonto" : "Rakonto video"}
              className="absolute inset-0 h-full w-full border-0"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <span aria-hidden="true" className="absolute -left-2 -top-2 h-14 w-14 border-l-8 border-t-8 border-tertiary md:h-20 md:w-20" />
            <span aria-hidden="true" className="absolute -bottom-2 -right-2 h-14 w-14 border-b-8 border-r-8 border-tertiary md:h-20 md:w-20" />
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start gap-6 border-t border-primary/20 pt-6 md:flex-row md:items-center md:justify-between">
          <BasicText className="max-w-2xl font-josefin text-lg" contentEn={data.textEn} contentFr={data.textFr} />
          <LinkButton className="shrink-0" textEn={data.callToAction.nameEn} textFr={data.callToAction.nameFr} link={data.callToAction.link} />
        </div>
      </div>
    </section>
  );
}

export default Header;
