import React, { Dispatch, SetStateAction } from 'react';
import TextUppercase from '../global/text/TextUppercase';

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
  const handleClick = () => {
    if (isOpen === nameEn) {
      setIsOpen(null);
    } else {
      setIsOpen(nameEn);
    }
  };

  return (
    <div className="">
      <button type="button" onClick={handleClick} aria-expanded={isOpen === nameEn} className="flex w-full items-center justify-between border-b border-primary py-3 text-left"><TextUppercase className="text-primary" contentEn={nameEn} contentFr={nameFr}/><span aria-hidden="true">{isOpen === nameEn ? '−' : '+'}</span></button>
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
