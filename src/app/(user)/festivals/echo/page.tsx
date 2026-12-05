import { getOneOffer } from '@/lib/queries';
import client from '../../../../../sanity/lib/client';
import EchoContent from './EchoContent';

export const revalidate = 60;
export const metadata = { title: 'Ec(h)o Film Festival — Laroin 2027' };

export default async function EchoFestivalPage() {
  const [festival, homePhotos, content] = await Promise.all([
    client.fetch(getOneOffer, { slug: 'festival-international-de-cinema-ec-h-o' }),
    client.fetch('*[_type == "pages" && defined(pageBuilder[6].homePhotos)][0].pageBuilder[6].homePhotos[].asset->url'),
    client.fetch('*[_type == "echoFestival"] | order(_createdAt asc)[0]{..., "heroBackground": heroBackground.asset->url, "heroCustomLogo": heroCustomLogo.asset->url, "venuePhotos": venuePhotos[].asset->url, "labPhoto": labPhoto.asset->url, "programmeFile": programmeFile.asset->url, partnerLogos[]{name, website, "logo": logo.asset->url}}'),
  ]);
  return <EchoContent festival={festival} homePhotos={homePhotos || []} content={content} />;
}
