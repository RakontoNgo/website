import type { Metadata } from 'next';
import PageContainer from '@/components/global/PageContainer';
import CommunityContent from '@/components/community/CommunityContent';
import { getPages } from '@/lib/queries';
import getPageContent from '@/utils/getPageContent';
import client from '../../../../sanity/lib/client';
import { IHomeSupportUs } from '../../../../types';

export const metadata: Metadata = {
  title: 'Join the community | Rakonto',
  description: 'Discover the different ways to participate in Rakonto, from community discussions and artistic contributions to projects and collective governance.',
};

export const revalidate = 60;

export default async function CommunityPage() {
  const pages = await client.fetch(getPages);
  const content = await client.fetch('*[_type == "communityPage"] | order(_createdAt asc)[0]');
  const home = getPageContent(pages, '/');
  const support = home.pageBuilder[6] as IHomeSupportUs;
  const membershipLink = support?.callToAction?.find(item => item.nameFr === 'Devenez Membre')?.link || '';
  return (
    <PageContainer>
      <CommunityContent membershipLink={membershipLink} content={content} />
    </PageContainer>
  );
}
