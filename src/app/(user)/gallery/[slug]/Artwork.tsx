'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {useSelectedLanguagesFromStore} from '@/store/selectedLanguages.slice';

interface ArtworkData {title:string;titleFr?:string;medium:string;year?:number;artists?:string;descriptionEn?:string;descriptionFr?:string;rights?:string;mediaUrl?:string;pdf?:string;image?:string;alt?:string;images?:{url:string;alt?:string}[];projects?:{title:string;titleEn:string;slug:string}[]}
function videoEmbed(value:string) {
 try {
  const url=new URL(value);
  const host=url.hostname.replace(/^www\./,'');
  if(host==='youtu.be'||host==='youtube.com'||host==='m.youtube.com'||host==='youtube-nocookie.com'){
   const id=host==='youtu.be'?url.pathname.split('/')[1]:url.searchParams.get('v')||url.pathname.split('/')[2];
   if(id&&/^[\w-]{11}$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`;
  }
  if(host==='vimeo.com'||host==='player.vimeo.com'){
   const id=url.pathname.split('/').find(part=>/^\d+$/.test(part));
   const hash=url.searchParams.get('h')||url.pathname.split('/').filter(Boolean)[1];
   if(id){
    const embed=new URL(`https://player.vimeo.com/video/${id}?autoplay=1&playsinline=1`);
    if(hash&&hash!==id&&/^[a-zA-Z0-9]+$/.test(hash)) embed.searchParams.set('h',hash);
    return embed.toString();
   }
  }
 } catch { return ''; }
 return '';
}
export default function Artwork({work}:{work:ArtworkData}){
 const {selectedLanguage}=useSelectedLanguagesFromStore();
 const fr=selectedLanguage==='Fr';
 const [expanded,setExpanded]=useState<string|null>(null);
 useEffect(()=>{if(!expanded)return undefined;const close=(event:KeyboardEvent)=>{if(event.key==='Escape')setExpanded(null);};window.addEventListener('keydown',close);return ()=>window.removeEventListener('keydown',close);},[expanded]);
 const title=fr?(work.titleFr||work.title):work.title;
 const film=work.medium==='Moving image';
 const embed=film&&work.mediaUrl?videoEmbed(work.mediaUrl):'';
 const direct=Boolean(film&&work.mediaUrl&&/^https:\/\/[^\s]+\.(mp4|webm|ogg)(?:[?#].*)?$/i.test(work.mediaUrl));
 const playing=Boolean(embed||direct);
 return <main className="w-full bg-[#111111] text-[#f4f1e8] min-h-screen pt-16">
 <section className="bg-[#111111] text-[#f4f1e8] px-5 md:px-16 py-8">
 <Link href="/gallery" className="text-sm hover:underline">← {fr?'Œuvres sélectionnées':'Selected artworks'}</Link>
 {embed&&<div className="w-full max-w-[1280px] mx-auto mt-6 aspect-video bg-black"><iframe src={embed} title={title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen className="w-full h-full border-0"/></div>}
 {direct&&<div className="w-full max-w-[1280px] mx-auto mt-6 aspect-video bg-black"><video src={work.mediaUrl} controls autoPlay playsInline className="w-full h-full object-contain"><track kind="captions"/></video></div>}
 {!playing&&work.image&&<div className="relative w-full h-[65vh] md:h-[75vh] mt-6"><Image src={work.image} alt={work.alt||title} fill sizes="95vw" className="object-contain" priority/></div>}
 <div className="flex flex-wrap justify-center gap-6 py-5">{!playing&&work.mediaUrl&&<a href={work.mediaUrl} target="_blank" rel="noreferrer" className="underline">{fr?'Découvrir l’œuvre':'Experience the work'} ↗</a>}{work.pdf&&<a href={work.pdf} target="_blank" rel="noreferrer" className="underline">{fr?'Lire la publication':'Read publication'} ↗</a>}{!playing&&work.image&&<a href={work.image} target="_blank" rel="noreferrer" className="underline">{fr?'Voir en grand':'View full size'} ↗</a>}</div>
 </section>
 <section className="max-w-[1600px] mx-auto px-5 md:px-12 py-16">
 <p className="uppercase text-xs tracking-widest">{work.medium} · {work.year}</p><h1 className="font-francoisOne text-[clamp(3rem,7vw,7rem)] leading-none mt-4">{title}</h1><p className="mt-4 text-xl">{work.artists}</p>
 <div className="grid md:grid-cols-[2fr_1fr] gap-12 mt-12 border-t border-white/25 pt-8 max-w-6xl"><div><h2 className="font-francoisOne text-2xl mb-4">{fr?'À propos de l’œuvre':'About the work'}</h2><p className="whitespace-pre-line leading-relaxed text-lg">{fr?(work.descriptionFr||work.descriptionEn):(work.descriptionEn||work.descriptionFr)}</p></div><div><h2 className="font-francoisOne text-2xl mb-4">{fr?'Crédits':'Credits'}</h2><p>{work.artists}</p><p>{work.rights}</p>{work.projects?.map(p=><Link key={p.slug} href={`/projects/${p.slug}`} className="block underline mt-4">{fr?p.title:p.titleEn} ↗</Link>)}</div></div>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mt-16 items-start">{work.images?.map((im,i)=><button type="button" key={im.url} onClick={()=>setExpanded(im.url)} className={`group relative block w-full overflow-hidden text-left ${i%5===4?'md:col-span-2':''}`} aria-label={fr?'Agrandir la photographie':'Enlarge photograph'}><Image src={im.url} alt={im.alt||`${title} ${i+1}`} width={1800} height={1200} sizes={i%5===4 ? "95vw" : "(min-width: 768px) 50vw, 95vw"} className="w-full h-auto transition-transform duration-700 motion-safe:group-hover:scale-[1.025]"/><span aria-hidden="true" className="absolute bottom-3 right-3 bg-black/70 text-white px-3 py-2">↗</span></button>)}</div>
 {expanded&&<div role="dialog" aria-modal="true" aria-label={fr?'Photographie agrandie':'Enlarged photograph'} className="fixed inset-0 z-[200] bg-black flex items-center justify-center p-4 md:p-10"><button type="button" onClick={()=>setExpanded(null)} className="absolute top-4 right-4 z-10 bg-black/80 text-white px-4 py-3">{fr?'Fermer':'Close'} ×</button><div className="relative w-full h-full"><Image src={expanded} alt={title} fill sizes="100vw" className="object-contain"/></div></div>}
 </section></main>;
}
