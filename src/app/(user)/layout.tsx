import React, { cache } from 'react';
import './globals.css';
import type { Metadata } from 'next';
import { Josefin_Sans, Francois_One, Fraunces, Space_Grotesk, Syne, Manrope } from 'next/font/google';
import NavBar from '@/components/navigation/NavBar';
import ReduxProvider from '@/store/ReduxProvider';
import {
  getAllDesktopNavigationLinks,
  getAllNavigationLinks,
  getAllSocialMedia,
  getContactInfos,
} from '@/lib/queries';
import Footer from '@/components/global/Footer';
import TypographyPreview from '@/components/global/TypographyPreview';

import { Analytics } from '@vercel/analytics/react';
import { INavLinks } from '../../../types';
import client from '../../../sanity/lib/client';

const josefin = Josefin_Sans({
  weight: ['100', '200', '300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-josefin',
});

const francoisOne = Francois_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-francois_one',
});

const fraunces = Fraunces({ subsets: ['latin'], variable: '--preview-fraunces' });
const space = Space_Grotesk({ subsets: ['latin'], variable: '--preview-space' });
const syne = Syne({ subsets: ['latin'], variable: '--preview-syne' });
const manrope = Manrope({ subsets: ['latin'], variable: '--preview-manrope' });

export const metadata: Metadata = {
  title: 'Rakonto',
  description: 'Rakonto is an international artistic collective and educational association imagining desirable futures through art, storytelling and non-formal education.',
  openGraph: { siteName: 'Rakonto', type: 'website' },
  twitter: { card: 'summary' },
  colorScheme: 'only light',
};

export const revalidate = 60;

const clientFetch = cache(client.fetch.bind(client));

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navLinks = await clientFetch(getAllNavigationLinks);
  const desktopNavLinks = await clientFetch(getAllDesktopNavigationLinks);
  // Preview-only navigation overrides. Sanity content stays unchanged.
  const renameOffers = (links: INavLinks[]): INavLinks[] =>
    links.map((link) =>
      link.link === '/offers' ||
      link.nameEn?.toLowerCase() === 'offers' ||
      link.nameFr?.toLowerCase() === 'offres'
        ? { ...link, nameEn: 'Opportunities', nameFr: 'Opportunités' }
        : link
    );

  const serviceLink: INavLinks = {
    nameEn: 'Collaborate',
    nameFr: 'Collaborer',
    link: '/services',
  } as INavLinks;

  const withServices = (links: INavLinks[]): INavLinks[] => {
    const renamed = renameOffers(links);
    if (renamed.some((link) => link.link === '/services')) {
      return renamed.map((link) => link.link === '/services'
        ? { ...link, nameEn: 'Collaborate', nameFr: 'Collaborer' }
        : link);
    }
    const opportunityIndex = renamed.findIndex((link) => link.nameEn === 'Opportunities');
    const result = [...renamed];
    result.splice(opportunityIndex >= 0 ? opportunityIndex + 1 : result.length, 0, serviceLink);
    return result;
  };

  const withGallery = (links: INavLinks[]) => {
    if (links.some(link => link.link === '/gallery')) return links;
    const result = [...links];
    const index = result.findIndex(link => link.link === '/projects');
    result.splice(index >= 0 ? index + 1 : result.length, 0, {nameEn:'Artworks',nameFr:'Œuvres',link:'/gallery'} as INavLinks);
    return result;
  };
  const previewNavLinks = withGallery(withServices(navLinks));
  const previewDesktopNavLinks = withGallery(withServices(desktopNavLinks));

  const socialMedia = await clientFetch(getAllSocialMedia);
  const contactInfos = await clientFetch(getContactInfos);
  const footerSettings = await client.withConfig({ useCdn: false }).fetch('*[_id == "footerSettings"][0]');

  return (
    <html className="bg-background" lang="en">
      <body
        className={`${josefin.variable} ${francoisOne.variable} ${fraunces.variable} ${space.variable} ${syne.variable} ${manrope.variable} flex flex-col items-center justify-center  text-textColor`}
      >
        <ReduxProvider>
          <div className="rakonto-site-chrome contents"><NavBar
            navLinks={previewNavLinks}
            desktopNavLinks={previewDesktopNavLinks}
            socialMedia={socialMedia}
          /></div>
          {children}
          <div className="rakonto-site-chrome contents"><TypographyPreview />
          <Footer contactInfos={contactInfos[0]} socialMedia={socialMedia} settings={footerSettings || undefined} /></div>
        </ReduxProvider>
        <Analytics />
      </body>
    </html>
  );
}
