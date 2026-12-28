import React, { Dispatch, SetStateAction } from 'react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

interface IProps {
  isOpen: string | null;
  setIsOpen: Dispatch<SetStateAction<string | null>>;
  children: React.ReactNode;
  nameEn: string;
  nameFr: string;
}

function OverlayMenu({
  isOpen,
  children,
  nameEn,
  nameFr,
  setIsOpen,
}: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const handleClick = () => {
    if (isOpen === nameEn) {
      setIsOpen(null);
    } else {
      setIsOpen(nameEn);
    }
  };

  return (
    <div className="">
      <button type="button" onClick={handleClick} aria-expanded={isOpen === nameEn} className="flex w-full items-center justify-between border border-primary/40 bg-primary/5 hover:bg-primary/10 px-3 py-3 text-left text-sm font-bold transition-colors"><span>{selectedLanguage === 'Fr' ? nameFr : nameEn}</span><span aria-hidden="true">{isOpen === nameEn ? '−' : '+'}</span></button>
      <div
        className={`${
          isOpen === nameEn ? 'grid-rows-[1fr] mb-6 mt-5' : 'grid-rows-[0fr]'
        } grid transition-all duration-500 ease-out`}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export default OverlayMenu;
