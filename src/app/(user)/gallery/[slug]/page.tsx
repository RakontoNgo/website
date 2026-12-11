import { notFound } from 'next/navigation';
import client from '../../../../../sanity/lib/client';
import Artwork from './Artwork';

export const dynamic = 'force-dynamic';
export default async function ArtworkPage({params}:{params:{slug:string}}) {
  const work=await client.withConfig({useCdn:false}).fetch('*[_type=="artwork" && slug.current==$slug][0]{title,titleFr,medium,year,artists,descriptionEn,descriptionFr,rights,mediaUrl,"pdf":publication.asset->url,"image":cover.asset->url,"alt":cover.alt,"images":images[]{"url":asset->url,alt},"projects":projects[]->{title,titleEn,"slug":slug.current}}',{slug:params.slug});
  if(!work) notFound();
  return <Artwork work={work}/>;
}
