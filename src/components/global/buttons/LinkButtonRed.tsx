import Link from 'next/link';
import React from 'react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

interface IProps {
  link: string;
  textEn: string;
  textFr: string;
  className?: string;
  query?: string;
}

function LinkButtonRed({ link, textEn, textFr, className, query }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  return (
    <Link
      className={`inline-flex min-h-[48px] gap-3 leading-tight items-center text-background justify-center bg-quaternary border border-quaternary px-6 py-3 hover:bg-transparent hover:text-quaternary transform duration-500  font-bold ${className}`}
      href={{ pathname: link, query: { slug: query } }}
    >
      {selectedLanguage === 'Fr' ? textFr : textEn}
    </Link>
  );
}

export default LinkButtonRed;
