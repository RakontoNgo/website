'use client';

import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import React from 'react';

function H3({
  contentFr,
  contentEn,
  className,
}: {
  contentFr: string;
  contentEn: string;

  className?: string;
}) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  return (
    <h3
      className={`font-francoisOne uppercase text-xl md:text-2xl leading-tight ${className}`}
    >
      {selectedLanguage === 'Fr' ? contentFr : contentEn}
    </h3>
  );
}

export default H3;
