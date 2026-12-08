'use client';

import { useState } from 'react';
import { PortableText } from '@portabletext/react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import RichTextComponents from '../global/text/RichTextComponent';
import Image from 'next/image';
import urlForImage from '../../../sanity/lib/image';
import Video from '../videos/Video';
import VideoModal from '../videos/VideoModal';
import ExternalesLinks from './ExternalesLinks';
import Files from './Files';
import { IProject } from '../../../types';

const editorialText = {
  ...RichTextComponents,
  block: {
    ...RichTextComponents.block,
    normal: ({ children }: any) => <p className="my-5 text-base md:text-lg leading-[1.8] whitespace-pre-line">{children}</p>,
    h1: ({ children }: any) => <h3 className="text-primary text-2xl md:text-3xl font-bold mt-8 mb-4">{children}</h3>,
    h2: ({ children }: any) => <h3 className="text-primary text-xl md:text-2xl font-bold mt-8 mb-4">{children}</h3>,
    h3: ({ children }: any) => <h4 className="text-primary text-lg font-bold mt-6 mb-3">{children}</h4>,
    h4: ({ children }: any) => <h5 className="text-lg font-bold mt-6 mb-3">{children}</h5>,
    blockquote: ({ children }: any) => <blockquote className="border-l-4 border-primary pl-5 my-8 text-xl md:text-2xl leading-relaxed text-primary">{children}</blockquote>,
  },
  types: {
    ...RichTextComponents.types,
    image: ({ value }: any) => { const dimensions = value.asset?._ref?.split("-")[2]?.split("x").map(Number); return <Image src={urlForImage(value).width(1600).url()} alt={value.alt || ""} width={dimensions?.[0] || 1200} height={dimensions?.[1] || 800} className="mx-auto my-6 w-auto h-auto max-w-full max-h-[65vh] object-contain"/>; },
  },
  marks: {
    ...RichTextComponents.marks,
    link: ({ children, value }: any) => value?.href ? <a href={value.href} target="_blank" rel="noopener noreferrer" className="underline text-primary">{children}</a> : children,
  },
};

export default function ProjectSection({ item, index = 0 }: { item: IProject['content'][number]; index?: number }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const [modal, setModal] = useState({ isOpen: false, url: '' });
  const blocks = fr ? item.textFR : item.textEn;
  return (
    <div>
      {modal.isOpen && <VideoModal isModalOpen={modal} setIsModalOpen={setModal}/>}
      <div className="max-w-[740px] mx-auto">
        <div className="flex items-center gap-3 text-primary text-xs font-bold tracking-widest mb-4"><span>{String(index+1).padStart(2,'0')}</span><span className="h-px w-10 bg-primary"/></div>
        <h2 className="font-francoisOne text-primary text-3xl md:text-5xl leading-tight">{fr?item.title:item.titleEn}</h2>
        {!!blocks?.length && <div className="mt-6"><PortableText value={blocks} components={editorialText}/></div>}
      </div>
      {item.url && <div className="mt-8 md:mt-12 bg-primary p-3 md:p-6"><Video setIsModalOpen={setModal} url={item.url} className="w-full aspect-video"/></div>}
      {!!item.gallery?.length && <div className="mt-8 md:mt-12 flex flex-wrap justify-center items-center gap-3 md:gap-4">{item.gallery.map((photo,i) => { const dimensions = photo.asset._ref.split("-")[2]?.split("x").map(Number); const width = dimensions?.[0] || 1200; const height = dimensions?.[1] || 800; return <Image key={`${photo.asset._ref}-${i}`} src={urlForImage(photo.asset).width(1600).url()} alt={photo.alt || ""} width={width} height={height} sizes="(min-width: 768px) 50vw, 100vw" className="block w-auto h-auto max-w-full max-h-[70vh] md:max-h-[65vh] object-contain" style={{maxWidth: item.gallery && item.gallery.length > 1 ? "min(100%, 640px)" : "100%"}}/>; })}</div>}
      {!!(item.files?.length || item.externalsLinks?.length) && <div className="max-w-[740px] mx-auto mt-8 grid gap-4 sm:grid-cols-2">
        {!!item.files?.length && <div className="border border-primary/25 p-5"><h3 className="text-primary font-bold mb-3">{fr?'Documents':'Documents'}</h3><Files files={item.files}/></div>}
        {!!item.externalsLinks?.length && <div className="border border-primary/25 p-5"><h3 className="text-primary font-bold mb-3">{fr?'Liens externes':'External links'}</h3><ExternalesLinks links={item.externalsLinks}/></div>}
      </div>}
    </div>
  );
}
