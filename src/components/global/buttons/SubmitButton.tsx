'use client';

import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import React from 'react';

interface IProps {
  nameFr: string;
  nameEn: string;
  className?: string;
}

function SubmitButton({ nameFr, nameEn, className }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  return (
    <div>
      {' '}
      <button
        className={`${className} inline-flex min-h-[48px] gap-3 leading-tight items-center text-background justify-center bg-primary border border-primary px-6 py-3 hover:bg-transparent hover:text-primary transform duration-500  font-bold`}
        type="submit"
      >
        {selectedLanguage === 'Fr' ? nameFr : nameEn}
      </button>
    </div>
  );
}

export default SubmitButton;
