import type { Metadata } from 'next';
import { groq } from 'next-sanity';
import PageContainer from '@/components/global/PageContainer';
import ServicesContent from '@/components/services/ServicesContent';
import client from '../../../../sanity/lib/client';
import urlForImage from '../../../../sanity/lib/image';

export const metadata: Metadata = {
  title: 'Services & Expertise | Rakonto',
  description:
    'Creative communication, international training, futures workshops and audiovisual storytelling for organisations and cultural initiatives.',
};

export const revalidate = 60;

const getServicePreviewImages = groq`
  *[_type == "projects" && defined(mainImage.asset)][0...4] {
    _id,
    title,
    mainImage
  }
`;

export default async function ServicesPage() {
  const projects: Array<{
    _id: string;
    title: string;
    mainImage: { asset: { _ref: string }; alt?: string };
  }> = await client.fetch(getServicePreviewImages);

  const images = projects.map((project) => ({
    src: urlForImage(project.mainImage.asset).width(1100).height(680).fit('crop').url(),
    alt: project.mainImage.alt || project.title,
  }));

  return (
    <PageContainer>
      <ServicesContent images={images} />
    </PageContainer>
  );
}
