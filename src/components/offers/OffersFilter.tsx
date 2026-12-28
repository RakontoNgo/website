'use client';

import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { Dispatch, SetStateAction } from 'react';

interface IProps {
  offersFilter: string;
  setOffersFilter: Dispatch<SetStateAction<string>>;
  offersLength: number;
  futurOffersLength: number;
  pastOffersLength: number;
}

function OffersFilter({
  offersFilter,
  setOffersFilter,
  futurOffersLength,
  pastOffersLength,
  offersLength,
}: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const buttonsArray = [
    {
      buttonNameFr: `À venir (${futurOffersLength})`,
      buttonNameEn: `Upcoming (${futurOffersLength})`,
      buttonValue: 'futurOffers',
    },
    {
      buttonNameFr: `Passées (${pastOffersLength})`,
      buttonNameEn: `Past (${pastOffersLength})`,
      buttonValue: 'pastOffers',
    },
    {
      buttonNameFr: `Toutes (${offersLength})`,
      buttonNameEn: `All (${offersLength})`,
      buttonValue: 'All',
    },
  ];
  return (
    <div className="flex flex-wrap gap-2 mb-4 text-primary items-center">
      <span className="w-full text-sm font-bold mb-1">{selectedLanguage === 'Fr' ? 'Quand ?' : 'When?'}</span>
      {buttonsArray.map((item) => (
        <button
          key={item.buttonValue}
          className={`border border-primary px-4 py-2 font-josefin text-sm transition-colors ${
            offersFilter === item.buttonValue
              ? 'bg-primary text-background'
              : 'bg-background text-primary hover:bg-primary/10'
          }`}
          onClick={() => setOffersFilter(item.buttonValue)}
          aria-pressed={offersFilter === item.buttonValue}
          type="button"
        >
          {selectedLanguage === 'Fr' ? item.buttonNameFr : item.buttonNameEn}
        </button>
      ))}
    </div>
  );
}

export default OffersFilter;
