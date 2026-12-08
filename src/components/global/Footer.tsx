'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IContactInfos, ISocialMedia } from '../../../types';
import SocialMedia from './SocialMedia';

interface IProps {
  contactInfos: IContactInfos;
  socialMedia: ISocialMedia[];
}

function Footer({ contactInfos, socialMedia }: IProps) {
  const pathname = usePathname();
  const greenFooter = pathname === "/festivals/our-little-secret" || pathname === "/community";
  const { selectedLanguage } = useSelectedLanguagesFromStore();

  return (
    <footer className={greenFooter ? "w-full bg-primary flex justify-center" : "w-full flex justify-center"}>
    <div className="  p-10 h-full flex  items-cente w-full lg:items-end max-w-content lg:pb-2 lg:pt-10 font-josefin">
      <div className="flex flex-col lg:flex-row lg:justify-between items-center justify-center w-full space-y-10 lg:space-y-0">
        <div className={`text-xl w-10/12 lg:w-4/12 flex flex-col items-center lg:items-start ${greenFooter ? "text-background" : "text-textColor"}`}>
          <p>{contactInfos.phoneNumber}</p>
          <p>{contactInfos.email}</p>
        </div>
        <div className=" w-4/12 flex flex-col justify-center items-center">
          <Image src="/logo/logo.svg" alt="RAKONTO" height={40} width={200} className={greenFooter ? "brightness-0 invert" : ""} />
          <Link
            className={`text-center w-52 font-josefin mt-5 lg:mt-2 ${greenFooter ? "text-background" : "text-textColor opacity-60"}`}
            href="/legalNotices"
          >
            {selectedLanguage === 'Fr' ? 'Mentions Légales' : 'Legal Notices'}
          </Link>
        </div>
        <div className=" w-10/12 lg:w-4/12 flex flex-col justify-center items-center lg:items-end">
          <SocialMedia socialMedia={socialMedia} isFooter={!greenFooter} />
        </div>
      </div>
    </div>
    </footer>
  );
}

export default Footer;
