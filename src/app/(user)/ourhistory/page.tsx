import PageContainer from '@/components/global/PageContainer';
import React, { cache } from 'react';
import AboutContent from '@/components/ourHistory/AboutContent';
import { getAllTeamMembers, getPages } from '@/lib/queries';
import getPageContent from '@/utils/getPageContent';
import { Metadata } from 'next';
import type { IOurHistoryTextSection } from '../../../../types';
import client from '../../../../sanity/lib/client';

const clientFetch = cache(client.fetch.bind(client));

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  // fetch data
  const pages = await clientFetch(getPages);

  const pagecContent = getPageContent(pages, '/ourHistory');

  const settings = await client.withConfig({ useCdn: false }).fetch('*[_id == "storyEditorial"][0]');
  return {
    title: settings?.seoTitle ?? pagecContent.title,
    description: settings?.seoDescription ?? pagecContent.description,
    keywords: settings?.seoKeywords ?? pagecContent.keywords,
  };
}

async function page() {
  const pages = await clientFetch(getPages);

  const team = await clientFetch(getAllTeamMembers);
  const editorial = await client.withConfig({ useCdn: false }).fetch('*[_id == "storyEditorial"][0]');
  const pageContent = getPageContent(pages, '/ourHistory').pageBuilder;

  const e = editorial || {};
  const textSectionArray = pageContent.slice(2, 6).map((section: IOurHistoryTextSection, index: number) => index === 0 ? {...section, TextEn: e.introBodyEn ?? section.TextEn, textFr: e.introBodyFr ?? section.textFr} : {...section, ...e[`pillar${index - 1}`]});
  const banner = {...pageContent[0], introImage: e.heroPhoto ?? pageContent[0].introImage};
  const roots = {...pageContent[6], image: e.homeMainPhoto ?? pageContent[6].image, homePhotos: e.homeGallery ?? pageContent[6].homePhotos, communityPhoto: e.communityPhoto ?? pageContent[6].communityPhoto};
  Object.assign(roots, Object.fromEntries(['homeHeadingEn','homeHeadingFr','homeHighlightEn','homeHighlightFr','homePlaceTitleEn','homePlaceTitleFr','homePlaceTextEn','homePlaceTextFr'].filter(key => e[key] !== undefined).map(key => [key, e[key]])));
  const mission = {...pageContent[7], TextEn: e.visionBodyEn ?? pageContent[7].TextEn, textFr: e.visionBodyFr ?? pageContent[7].textFr, TextEn2: e.visionSecondEn ?? pageContent[7].TextEn2, textFr2: e.visionSecondFr ?? pageContent[7].textFr2};
  const legacyHistory = pageContent.find((section: { _type?: string }) => section._type === 'formStartToToday') || pageContent[8];
  const history = {...legacyHistory, Dates: e.milestones?.length ? e.milestones : legacyHistory?.Dates || []};

  return (
    <PageContainer>
      <AboutContent editorial={editorial || undefined} banner={banner} sections={textSectionArray} roots={roots} mission={mission} history={history} team={team} />
    </PageContainer>
  );
}

export default page;
