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
    _id, title, mainImage
  }
`;

const getEditableServices = groq`
  *[_type == "serviceOffer"] | order(orderPlace asc) {
    _id, titleFr, titleEn, descriptionFr, descriptionEn, image
  }
`;

interface SanityService {
  _id: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  image?: { asset?: { _ref: string }; alt?: string };
}

export default async function ServicesPage() {
  const projects: Array<{
    _id: string;
    title: string;
    mainImage: { asset: { _ref: string }; alt?: string };
  }> = await client.fetch(getServicePreviewImages);

  const services: SanityService[] = await client.fetch(getEditableServices);

  const images = projects.map((project) => ({
    src: urlForImage(project.mainImage.asset).width(1100).height(680).fit('crop').url(),
    alt: project.mainImage.alt || project.title,
  }));

  const editableServices = services.map((service) => ({
    id: service._id,
    titleFr: service.titleFr,
    titleEn: service.titleEn,
    textFr: service.descriptionFr,
    textEn: service.descriptionEn,
    image: service.image?.asset
      ? {
          src: urlForImage(service.image.asset).width(1100).height(680).fit('crop').url(),
          alt: service.image.alt || service.titleFr,
        }
      : undefined,
  }));

  return (
    <PageContainer>
      <ServicesContent images={images} services={editableServices} />
    </PageContainer>
  );
}
