'use client';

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
 const title=fr?(work.titleFr||work.title):work.title;
 const film=work.medium==='Moving image';
 const embed=film&&work.mediaUrl?videoEmbed(work.mediaUrl):'';
 const direct=Boolean(film&&work.mediaUrl&&/^https:\/\/[^\s]+\.(mp4|webm|ogg)(?:[?#].*)?$/i.test(work.mediaUrl));
 const playing=Boolean(embed||direct);
 return <main className="w-full bg-background text-primary min-h-screen pt-16">
 <section className="bg-[#184f39] text-[#fffff8] px-5 md:px-16 py-8">
 <Link href="/gallery" className="text-sm hover:underline">← {fr?'Œuvres sélectionnées':'Selected artworks'}</Link>
 {embed&&<div className="w-full max-w-[1280px] mx-auto mt-6 aspect-video bg-black"><iframe src={embed} title={title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen className="w-full h-full border-0"/></div>}
 {direct&&<div className="w-full max-w-[1280px] mx-auto mt-6 aspect-video bg-black"><video src={work.mediaUrl} controls autoPlay playsInline className="w-full h-full object-contain"><track kind="captions"/></video></div>}
 {!playing&&work.image&&<div className="relative w-full h-[65vh] md:h-[75vh] mt-6"><Image src={work.image} alt={work.alt||title} fill sizes="95vw" className="object-contain" priority/></div>}
 <div className="flex flex-wrap justify-center gap-6 py-5">{!playing&&work.mediaUrl&&<a href={work.mediaUrl} target="_blank" rel="noreferrer" className="underline">{fr?'Découvrir l’œuvre':'Experience the work'} ↗</a>}{work.pdf&&<a href={work.pdf} target="_blank" rel="noreferrer" className="underline">{fr?'Lire la publication':'Read publication'} ↗</a>}{!playing&&work.image&&<a href={work.image} target="_blank" rel="noreferrer" className="underline">{fr?'Voir en grand':'View full size'} ↗</a>}</div>
 </section>
 <section className="max-w-6xl mx-auto px-5 md:px-12 py-16">
 <p className="uppercase text-xs tracking-widest">{work.medium} · {work.year}</p><h1 className="font-francoisOne text-[clamp(3rem,7vw,7rem)] leading-none mt-4">{title}</h1><p className="mt-4 text-xl">{work.artists}</p>
 <div className="grid md:grid-cols-[2fr_1fr] gap-12 mt-12 border-t border-primary/30 pt-8"><div><h2 className="font-francoisOne text-2xl mb-4">{fr?'À propos de l’œuvre':'About the work'}</h2><p className="whitespace-pre-line leading-relaxed text-lg">{fr?(work.descriptionFr||work.descriptionEn):(work.descriptionEn||work.descriptionFr)}</p></div><div><h2 className="font-francoisOne text-2xl mb-4">{fr?'Crédits':'Credits'}</h2><p>{work.artists}</p><p>{work.rights}</p>{work.projects?.map(p=><Link key={p.slug} href={`/projects/${p.slug}`} className="block underline mt-4">{fr?p.title:p.titleEn} ↗</Link>)}</div></div>
 {work.images?.map((im,i)=><div key={im.url} className="relative h-[65vh] mt-12"><Image src={im.url} alt={im.alt||`${title} ${i+1}`} fill sizes="90vw" className="object-contain"/></div>)}
 </section></main>;
}
