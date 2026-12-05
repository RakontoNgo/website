import { getOneOffer } from '@/lib/queries';
import client from '../../../../../sanity/lib/client';
import EchoContent from './EchoContent';

export const revalidate = 60;
export const metadata = { title: 'Ec(h)o Film Festival — Laroin 2027' };

export default async function EchoFestivalPage() {
  const [festival, lab, homePhotos] = await Promise.all([
    client.fetch(getOneOffer, { slug: 'festival-international-de-cinema-ec-h-o' }),
    client.fetch(getOneOffer, { slug: 'france-ecocinema-lab' }),
    client.fetch('*[_type == "pages" && defined(pageBuilder[6].homePhotos)][0].pageBuilder[6].homePhotos[].asset->url'),
  ]);
  return <EchoContent festival={festival} lab={lab} homePhotos={homePhotos || []} />;
}
