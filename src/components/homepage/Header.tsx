'use client';

import { useEffect } from 'react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import type { IHomeHeader, SanityImage } from '../../../types';
import urlForImage from '../../../sanity/lib/image';
import HeroLab from './HeroLab';

interface IProps {
  data: IHomeHeader;
  gallery?: SanityImage[];
}

export default function Header({ data, gallery = [] }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  useEffect(() => {
    document.body.dataset.heroPreview = 'collage';
    return () => { delete document.body.dataset.heroPreview; };
  }, []);
  const headline = (fr ? data.headlineFr || 'Imaginons\\ndes futurs\\ndésirables' : data.headlineEn || 'Envisioning\\ndesirable\\nfutures').split('\\n').filter(line => line.trim());
  return <HeroLab variant="collage" data={data} fr={fr} headline={headline} photos={gallery.filter(image => image?.asset).slice(0, 12).map(image => urlForImage(image.asset).width(1400).url())} />;
}
