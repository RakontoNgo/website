import React, { Dispatch, SetStateAction } from 'react';
import Image from 'next/image';
import TextUppercase from '../global/text/TextUppercase';

interface IProps {
  isOpen: string | null;
  setIsOpen: Dispatch<SetStateAction<string | null>>;
  children: React.ReactNode;
  nameEn: string;
  nameFr: string;
  height?: string;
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
      <TextUppercase
        className="text-primary translate-y-4 bg-background z-10 relative"
        contentEn={nameEn}
        contentFr={nameFr}
      />
      <div
        className={`${
          isOpen === nameEn ? 'grid-rows-[1fr] mb-6 mt-5' : 'grid-rows-[0fr]'
        } grid transition-all duration-500 ease-out`}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
      <button
        onClick={() => handleClick()}
        type="button"
        aria-expanded={isOpen === nameEn}
        aria-label={nameEn}
        className="flex flex-col items-end w-full  z-20 relative"
      >
        <Image
          className={`${
            isOpen === nameEn ? 'rotate-180' : 'rotate-0'
          } transform duration-500 ease-out flex `}
          src="/downArrow.svg"
          alt="down"
          height={15}
          width={13}
        />
        <div className="w-full h-[1px] bg-primary mt-2" />
      </button>
    </div>
  );
}

export default OverlayMenu;
