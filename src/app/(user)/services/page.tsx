import type { Metadata } from 'next';
import { groq } from 'next-sanity';
import PageContainer from '@/components/global/PageContainer';
import ServicesContent from '@/components/services/ServicesContent';
import client from '../../../../sanity/lib/client';
import urlForImage from '../../../../sanity/lib/image';

export const metadata: Metadata = {
  title: 'Collaborate with us | Rakonto',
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
    _id, titleFr, titleEn, descriptionFr, descriptionEn, shortDescriptionFr, shortDescriptionEn, image, headlineEn, headlineFr, audienceEn, audienceFr, noteEn, noteFr, actionEn, actionFr, bodyEn, bodyFr, formatsEn, formatsFr, actionLink
  }
`;

interface SanityService {
  headlineEn?: string;
  headlineFr?: string;
  audienceEn?: string;
  audienceFr?: string;
  noteEn?: string;
  noteFr?: string;
  actionEn?: string;
  actionFr?: string;
  bodyEn?: string[];
  bodyFr?: string[];
  formatsEn?: string[];
  formatsFr?: string[];
  actionLink?: string;
  _id: string;
  titleFr: string;
  titleEn: string;
  shortDescriptionFr?: string;
  shortDescriptionEn?: string;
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
    src: urlForImage(project.mainImage.asset).width(1500).height(1200).fit('crop').quality(90).url(),
    detailSrc: urlForImage(project.mainImage.asset).width(1500).height(1800).fit('crop').quality(92).url(),
    alt: project.mainImage.alt || project.title,
  }));

  const editableServices = services.map((service) => ({
    id: service._id,
    details: {
      headlineEn: service.headlineEn,
      headlineFr: service.headlineFr,
      audienceEn: service.audienceEn,
      audienceFr: service.audienceFr,
      noteEn: service.noteEn,
      noteFr: service.noteFr,
      actionEn: service.actionEn,
      actionFr: service.actionFr,
      bodyEn: service.bodyEn,
      bodyFr: service.bodyFr,
      formatsEn: service.formatsEn,
      formatsFr: service.formatsFr,
      actionLink: service.actionLink,
    },
    titleFr: service.titleFr,
    titleEn: service.titleEn,
    shortDescriptionFr: service.shortDescriptionFr,
    shortDescriptionEn: service.shortDescriptionEn,
    image: service.image?.asset
      ? {
          src: urlForImage(service.image.asset).width(1500).height(1200).fit('crop').quality(90).url(),
          detailSrc: urlForImage(service.image.asset).width(1500).height(1800).fit('crop').quality(92).url(),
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
