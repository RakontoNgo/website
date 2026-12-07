import { getOneOffer } from '@/lib/queries';
import client from '../../../../../sanity/lib/client';
import EchoContent from './EchoContent';

export default async function EchoPage({ page = 'home' }: { page?: string }) {
  const [festival, homePhotos, content, programmeEvents] = await Promise.all([
    client.fetch(getOneOffer, { slug: 'festival-international-de-cinema-ec-h-o' }),
    client.fetch('*[_type == "pages" && defined(pageBuilder[6].homePhotos)][0].pageBuilder[6].homePhotos[].asset->url'),
    client.fetch('*[_type == "echoFestival"] | order(_createdAt asc)[0]{..., "heroBackground": heroBackground.asset->url, "homeScreeningsPhoto": homeScreeningsPhoto.asset->url, "homeEncountersPhoto": homeEncountersPhoto.asset->url, "homeWorkshopsPhoto": homeWorkshopsPhoto.asset->url, "homeLabPhoto": homeLabPhoto.asset->url, "homeTerritoryPhoto": homeTerritoryPhoto.asset->url, "heroCustomLogo": heroCustomLogo.asset->url, "venuePhotos": venuePhotos[].asset->url, "labPhoto": labPhoto.asset->url, "labGallery": labGallery[].asset->url, labTechniques[]{..., "image": image.asset->url}, labCreations[]{..., "image": image.asset->url}, "programmeFile": programmeFile.asset->url, involvedOpportunities[]{..., "image": image.asset->url}, partnerLogos[]{name, website, "logo": logo.asset->url}}'),
    page === 'programme' ? client.fetch('*[_type == "echoEvent" && edition->year == 2027 && defined(startsAt)] | order(startsAt asc){..., "image": image.asset->url, venue->{title,address}, films[]->{..., "image": image.asset->url}, guests[]->{title}}') : Promise.resolve([]),
  ]);
  return <EchoContent page={page} festival={festival} homePhotos={homePhotos || []} content={content} programmeEvents={programmeEvents || []} />;
}
