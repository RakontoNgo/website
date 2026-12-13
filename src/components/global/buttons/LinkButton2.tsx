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

function LinkButton2({ link, textEn, textFr, className }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  return (
    <Link
      className={`inline-flex min-h-[48px] gap-3 text-left items-center justify-start leading-tight text-background bg-transparent hover:text-background  border border-white px-6 py-3 hover:bg-transparent  transform duration-500  font-bold ${className}`}
      href={{ pathname: link }}
    >
      <p>{`> ${selectedLanguage === 'Fr' ? textFr : textEn}`}</p>
    </Link>
  );
}

export default LinkButton2;
