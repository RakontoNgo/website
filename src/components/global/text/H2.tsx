'use client';

import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import React from 'react';

function H2({
  contentFr,
  contentEn,
  className,
  textColor = 'text-primary',
}: {
  contentFr: string;
  contentEn: string;
  textColor?: string;
  className?: string;
}) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  return (
    <h2
      className={`font-francoisOne text-2xl ${textColor} md:text-3xl leading-tight uppercase ${className}`}
    >
      {selectedLanguage === 'Fr' ? contentFr : contentEn}
    </h2>
  );
}

export default H2;
