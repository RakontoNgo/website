import type { Metadata } from 'next';
import client from '../../../../sanity/lib/client';
import Collection from './Collection';

export const metadata: Metadata = {title:'Selected artworks | Rakonto',description:'Explore Rakonto’s artistic collection.'};
export const dynamic = 'force-dynamic';
export default async function GalleryPage() {
  const works = await client.withConfig({useCdn:false}).fetch('*[_type == "artwork" && defined(slug.current)] | order(featured desc, year desc, _createdAt desc){_id,title,titleFr,"slug":slug.current,medium,year,artists,featured,"image":cover.asset->url,"alt":cover.alt,"ratio":cover.asset->metadata.dimensions.aspectRatio}');
  return <Collection works={works}/>;
}
