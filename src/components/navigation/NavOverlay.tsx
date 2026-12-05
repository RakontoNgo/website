import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { Dispatch, SetStateAction } from 'react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { INavLinks, ISocialMedia } from '../../../types';
import CloseButton from '../global/buttons/CloseButton';

import SocialMedia from '../global/SocialMedia';
import LangButton from '../global/buttons/LangButton';

const storyChapters = [
  { id: 'vision', en: 'Our vision', fr: 'Notre vision' },
  { id: 'approach', en: 'Our approach', fr: 'Notre démarche' },
  { id: 'history', en: 'Our history', fr: 'Notre histoire' },
  { id: 'impact', en: 'Our impact', fr: 'Notre impact' },
  { id: 'team', en: 'Our team', fr: 'Notre équipe' },
  { id: 'home', en: 'Our home', fr: 'Notre maison' },
];

interface IProps {
  isOverlayOpen: boolean;
  setIsOverlayOpen: Dispatch<SetStateAction<boolean>>;
  navLinks: INavLinks[];
  socialMedia: ISocialMedia[];
}

function NavOverlay({
  isOverlayOpen,
  setIsOverlayOpen,
  navLinks,
  socialMedia,
}: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const pathname = usePathname();
  const isCurrent = (link: string) => {
    const path = link.split(/[?#]/)[0].replace(/\/$/, '') || '/';
    return pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));
  };

  return (
    <>
      <div
        className={`fixed  top-0 z-50 bg-primary text-background overflow-y-scroll p-4 md:p-10 h-full flex flex-col justify-between  right-0 w-full md:w-6/12 transform ${
          isOverlayOpen ? 'translate-x-0' : 'translate-x-full'
        } ease-in-out duration-700`}
      >
        <div>
          <div className="w-full flex justify-end">
            <CloseButton onClick={() => setIsOverlayOpen(false)} />
          </div>
          <div className="flex flex-col space-y-2">
            {!navLinks.some(item => item.link === '/community') && (
              <Link href="/community" onClick={() => setIsOverlayOpen(false)} aria-current={isCurrent('/community') ? 'page' : undefined} className="rakonto-overlay-link font-francoisOne text-3xl uppercase leading-tight lg:text-4xl">
                {selectedLanguage === 'Fr' ? 'Rejoindre la communauté' : 'Join the community'}
              </Link>
            )}
            {navLinks.map((item) => (
              <div
                className="font-francoisOne uppercase text-[50px] lg:text-[65px] leading-none text-background"
                key={item.nameFr}
              >
                <Link onClick={() => setIsOverlayOpen(false)} href={item.link} aria-current={isCurrent(item.link) ? 'page' : undefined} className="rakonto-overlay-link">
                  <h1>
                    {selectedLanguage === 'Fr' ? item.nameFr : item.nameEn}
                  </h1>
                </Link>
                {(/ourhistory/i.test(item.link) || /^(our story|our history|about us)$/i.test(item.nameEn.trim())) && <div className="grid grid-cols-2 gap-x-4 gap-y-2 my-4 font-josefin normal-case text-base leading-normal">{storyChapters.map(chapter => <Link key={chapter.id} href={`/ourhistory#${chapter.id}`} onClick={() => setIsOverlayOpen(false)} className="rakonto-overlay-link">{selectedLanguage === 'Fr' ? chapter.fr : chapter.en}</Link>)}</div>}
              </div>
            ))}
          </div>
        </div>

        <div className="text-background flex flex-row items-center justify-between w-full">
          <LangButton />
          <SocialMedia socialMedia={socialMedia} isFooter={false} />
        </div>
      </div>

      {isOverlayOpen && (
        // eslint-disable-next-line jsx-a11y/control-has-associated-label
        <button
          type="button"
          onClick={() => setIsOverlayOpen(false)}
          className="h-screen w-full fixed z-10 left-0 top-0 opacity-[20%] bg-black  animate-backgroundOverlay"
        />
      )}
    </>
  );
}

export default NavOverlay;
