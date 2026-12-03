'use client';

import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import React from 'react';

function H1({
  contentFr,
  contentEn,
  className,
  textColor = 'text-primary',
  textSize = 'text-4xl',
  highlightFree = false,
}: {
  contentFr: string;
  contentEn: string;
  textColor?: string;
  className?: string;
  textSize?: string;
  highlightFree?: boolean;
}) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const content = selectedLanguage === 'Fr' ? contentFr : contentEn;
  const parts = highlightFree ? content.split(/(\b(?:free|gratuit(?:e|es|s)?)\b)/gi) : [content];
  return (
    <h1
      className={`font-francoisOne ${textSize} leading-[1.08] ${textColor} md:text-5xl xl:text-6xl uppercase  ${className}`}
    >
      {parts.map((part, index) => (index % 2 === 1 ? (
        <mark key={`${part}-${index}`} className="bg-tertiary text-forest-dark px-1 box-decoration-clone">{part}</mark>
      ) : part))}
    </h1>
  );
}

export default H1;
