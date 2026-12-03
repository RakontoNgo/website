'use client';

import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import React from 'react';

function H1({
  contentFr,
  contentEn,
  className,
  textColor = 'text-primary',
  textSize = 'text-4xl',
}: {
  contentFr: string;
  contentEn: string;
  textColor?: string;
  className?: string;
  textSize?: string;
}) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  return (
    <h1
      className={`font-francoisOne ${textSize} leading-[1.08] ${textColor} md:text-5xl xl:text-6xl uppercase  ${className}`}
    >
      {selectedLanguage === 'Fr' ? contentFr : contentEn}
    </h1>
  );
}

export default H1;
