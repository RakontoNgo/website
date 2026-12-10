'use client';

import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import handleAnimate from '@/utils/handleAnimate';
import Image from 'next/image';
import React, {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from 'react';

interface IProps {
  searchTerm: string;

  setSearchTerm: Dispatch<SetStateAction<string>>;
  children: React.ReactNode;
  setIsAnimate: Dispatch<SetStateAction<boolean>>;
}

function SideBarLayout({
  setIsAnimate,
  setSearchTerm,
  searchTerm,
  children,
}: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    handleAnimate(setIsAnimate);
    setSearchTerm(event.target.value);
  };

  useEffect(() => {
    if (window.innerWidth > 1024) {
      setIsFilterOpen(true);
    }
  }, []);
  return (
    <div
      className={`relative overflow-visible lg:sticky lg:top-20 z-20 w-full lg:w-[22%] border-2 lg:border-none lg:p-0 border-primary  bg-background text-primary shadow-2xl lg:shadow-none  text-lg p-3 lg:mr-10  ${
        isFilterOpen ? 'h-auto lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto' : 'h-auto'
      } transform duration-500 ease-out `}
    >
      <button
        type="button"
        onClick={() => setIsFilterOpen((prev) => !prev)}
        className="flex justify-between items-center text-left w-full lg:hidden"
      >
        <span>{selectedLanguage === 'Fr' ? 'Filtres et recherche' : 'Filters & search'}</span>
        <Image
          className={`${
            isFilterOpen ? 'rotate-180' : 'rotate-0'
          } transform duration-500 ease-out flex lg:hidden`}
          src="/downArrow.svg"
          alt="down"
          height={15}
          width={13}
        />
      </button>
      <div className={isFilterOpen ? 'mt-4 lg:mt-0' : 'hidden lg:block'}>
      <input
        className="focus:outline-none bg-background border-b border-primary text-primary w-full"
        type="text"
        placeholder={selectedLanguage === 'Fr' ? 'Rechercher' : 'Search'}
        value={searchTerm}
        onChange={handleSearch}
      />
      {children}
      </div>
    </div>
  );
}

export default SideBarLayout;
