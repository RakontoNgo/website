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
  const match = highlightFree ? /\b(?:free|gratuit(?:e|es|s)?)\b/i.exec(content) : null;
  return (
    <h1
      className={`font-francoisOne ${textSize} leading-[1.08] ${textColor} md:text-5xl xl:text-6xl uppercase  ${className}`}
    >
      {match ? (
        <>
          {content.slice(0, match.index)}
          <mark className="text-primary px-1 box-decoration-clone brand-free-highlight">{match[0]}</mark>
          {content.slice(match.index + match[0].length)}
        </>
      ) : content}
    </h1>
  );
}

export default H1;
