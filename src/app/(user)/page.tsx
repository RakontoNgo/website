import PageContainer from '@/components/global/PageContainer';
import Header from '@/components/homepage/Header';
import Presentation from '@/components/homepage/Presentation';
import LastestArticles from '@/components/homepage/LastestArticles';
import type { Metadata } from 'next';
import OurProjects from '@/components/homepage/OurProjects';
import { cache } from 'react';
import { getAllArticles, getPages, getSubjects, getProjects } from '@/lib/queries';
import ImpactSection from '@/components/ourHistory/ImpactSection';
import SupportUs from '@/components/homepage/SupportUs';
import WorkWithUs from '@/components/homepage/WorkWithUs';

// import OurGoals from '@/components/homepage/OurGoals';
import OurOffers from '@/components/homepage/OurOffers';
import getPageContent from '@/utils/getPageContent';
import client from '../../../sanity/lib/client';

const clientFetch = cache(client.fetch.bind(client));
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  // fetch data
  const pages = await clientFetch(getPages);

  const homePageContent = getPageContent(pages, '/');

  return {
    title: homePageContent.title,
    description: homePageContent.description,
    keywords: homePageContent.keywords,
  };
}

export default async function Home() {
  const pages = await clientFetch(getPages);

  const homePageContent = getPageContent(pages, '/');
  const articles = await clientFetch(getAllArticles);
  const subjects = await clientFetch(getSubjects);
  const projects = await clientFetch(getProjects);
  const offers = await client.withConfig({ useCdn: false }).fetch('*[_type == "offers" && !(_id in path("drafts.**")) && defined(slug.current) && endDate >= string::split(now(), "T")[0] && ( !defined(PlacesAvailable) || PlacesAvailable > coalesce(placesOccupied, 0))] | order(endDate asc)[0...3]');
  const editorial = await client.withConfig({ useCdn: false }).fetch('*[_id == "storyEditorial"][0]');

  return (
    <PageContainer>
      <Header data={homePageContent.pageBuilder[7]} gallery={homePageContent.pageBuilder[5].gallery} />
      <WorkWithUs cards={homePageContent.pageBuilder[7].engagementCards} />
      <Presentation data={homePageContent.pageBuilder[0]} />
      <OurOffers offers={offers} />
      <OurProjects
        data={homePageContent.pageBuilder[2]}
        projectsSubjects={subjects}
        projects={projects}
      />
      <ImpactSection editorial={editorial || undefined} />
      <LastestArticles
        data={homePageContent.pageBuilder[3]}
        articles={articles}
      />
      <SupportUs />
    </PageContainer>
  );
}
