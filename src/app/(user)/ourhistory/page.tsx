import PageContainer from '@/components/global/PageContainer';
import React, { cache } from 'react';
import AboutContent from '@/components/ourHistory/AboutContent';
import { getAllTeamMembers, getPages } from '@/lib/queries';
import getPageContent from '@/utils/getPageContent';
import { Metadata } from 'next';
import client from '../../../../sanity/lib/client';

const clientFetch = cache(client.fetch.bind(client));

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  // fetch data
  const pages = await clientFetch(getPages);

  const pagecContent = getPageContent(pages, '/ourHistory');

  return {
    title: pagecContent.title,
    description: pagecContent.description,
    keywords: pagecContent.keywords,
  };
}

async function page() {
  const pages = await clientFetch(getPages);

  const team = await clientFetch(getAllTeamMembers);
  const editorial = await client.withConfig({ useCdn: false }).fetch('*[_id == "storyEditorial"][0]');
  const pageContent = getPageContent(pages, '/ourHistory').pageBuilder;

  const textSectionArray = pageContent.slice(2, 6);

  return (
    <PageContainer>
      <AboutContent editorial={editorial || undefined} banner={pageContent[0]} sections={textSectionArray} roots={pageContent[6]} mission={pageContent[7]} history={pageContent[8]} team={team} />
    </PageContainer>
  );
}

export default page;
