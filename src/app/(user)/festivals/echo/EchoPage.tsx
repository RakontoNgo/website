import { getOneOffer } from '@/lib/queries';
import client from '../../../../../sanity/lib/client';
import EchoContent from './EchoContent';

export default async function EchoPage({ page = 'home' }: { page?: string }) {
  const [festival, homePhotos, content, programmeEvents, partners, juryGuests, peopleSettings] = await Promise.all([
    client.fetch(getOneOffer, { slug: 'festival-international-de-cinema-ec-h-o' }),
    client.fetch('*[_type == "pages" && defined(pageBuilder[6].homePhotos)][0].pageBuilder[6].homePhotos[].asset->url'),
    client.fetch('*[_type == "echoFestival"] | order(_createdAt asc)[0]{..., "heroBackground": heroBackground.asset->url, "practicalHeroPhoto": practicalHeroPhoto.asset->url, "homeScreeningsPhoto": homeScreeningsPhoto.asset->url, "homeEncountersPhoto": homeEncountersPhoto.asset->url, "homeWorkshopsPhoto": homeWorkshopsPhoto.asset->url, "homeLabPhoto": homeLabPhoto.asset->url, "homeTerritoryPhoto": homeTerritoryPhoto.asset->url, "heroCustomLogo": heroCustomLogo.asset->url, "venuePhotos": venuePhotos[].asset->url, "labPhoto": labPhoto.asset->url, "labGallery": labGallery[].asset->url, labTechniques[]{..., "image": image.asset->url}, labCreations[]{..., "image": image.asset->url}, "programmeFile": programmeFile.asset->url, involvedOpportunities[]{..., "image": image.asset->url}, people[]{..., "photo": photo.asset->url}, partnerLogos[]{name, website, "logo": logo.asset->url}}'),
    page === 'programme' ? client.fetch('*[_type == "echoEvent" && edition->year == 2027 && defined(startsAt)] | order(startsAt asc){..., "image": image.asset->url, venue->{title,address}, films[]->{..., "image": image.asset->url}, guests[]->{title}}') : Promise.resolve([]),
    client.fetch('*[_type == "echoPartner" && (!defined(editions) || count(editions) == 0 || 2027 in editions[]->year)] | order(title asc){"name": title, website, "logo": logo.asset->url}'),
    page === 'people' ? client.withConfig({perspective:'published',useCdn:false}).fetch('*[_type == "echoGuest" && role == "jury" && (!defined(edition) || edition->year == 2027)] | order(title asc){"_key": _id, "name": title, "group": "jury", "photo": photo.asset->url, bioFr, bioEn}', {}, {cache:'no-store'}) : Promise.resolve([]),
    (page === 'people' || page === 'about') ? client.withConfig({perspective:'published',useCdn:false}).fetch('*[_type == "echoFestival" && count(people) > 0] | order(_updatedAt desc)[0].people[]{..., "photo": photo.asset->url}', {}, {cache:'no-store'}) : Promise.resolve([]),
  ]);
  const partnerLogos = [...(content?.partnerLogos || []), ...(partners || [])].filter((partner, index, all) => all.findIndex(item => item.name?.trim().toLowerCase() === partner.name?.trim().toLowerCase()) === index);
  const people = [...(peopleSettings || content?.people || []), ...(juryGuests || [])].filter((person, index, all) => all.findIndex(item => item.name?.trim().toLowerCase() === person.name?.trim().toLowerCase() && item.group === person.group) === index);
  return <EchoContent page={page} festival={festival} homePhotos={homePhotos || []} content={{ ...content, partnerLogos, people }} programmeEvents={programmeEvents || []} />;
}
