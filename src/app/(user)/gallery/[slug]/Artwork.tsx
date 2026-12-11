'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useSelectedLanguagesFromStore} from '@/store/selectedLanguages.slice';

interface ArtworkData {title:string;titleFr?:string;medium:string;year?:number;artists?:string;descriptionEn?:string;descriptionFr?:string;rights?:string;mediaUrl?:string;pdf?:string;image?:string;alt?:string;images?:{url:string;alt?:string}[];projects?:{title:string;titleEn:string;slug:string}[]}
export default function Artwork({work}:{work:ArtworkData}){
 const {selectedLanguage}=useSelectedLanguagesFromStore();
 const fr=selectedLanguage==='Fr';
 const title=fr?(work.titleFr||work.title):work.title;
 return <main className="w-full bg-background text-primary min-h-screen pt-16">
 <section className="bg-[#184f39] text-[#fffff8] px-5 md:px-16 py-8">
 <Link href="/gallery" className="text-sm hover:underline">← {fr?'La Collection':'The Collection'}</Link>
 {work.image&&<div className="relative w-full h-[65vh] md:h-[75vh] mt-6"><Image src={work.image} alt={work.alt||title} fill sizes="95vw" className="object-contain" priority/></div>}
 <div className="flex flex-wrap justify-center gap-6 py-5">{work.mediaUrl&&<a href={work.mediaUrl} target="_blank" rel="noreferrer" className="underline">{fr?'Découvrir l’œuvre':'Experience the work'} ↗</a>}{work.pdf&&<a href={work.pdf} target="_blank" rel="noreferrer" className="underline">{fr?'Lire la publication':'Read publication'} ↗</a>}{work.image&&<a href={work.image} target="_blank" rel="noreferrer" className="underline">{fr?'Voir en grand':'View full size'} ↗</a>}</div>
 </section>
 <section className="max-w-6xl mx-auto px-5 md:px-12 py-16">
 <p className="uppercase text-xs tracking-widest">{work.medium} · {work.year}</p><h1 className="font-francoisOne text-[clamp(3rem,7vw,7rem)] leading-none mt-4">{title}</h1><p className="mt-4 text-xl">{work.artists}</p>
 <div className="grid md:grid-cols-[2fr_1fr] gap-12 mt-12 border-t border-primary/30 pt-8"><div><h2 className="font-francoisOne text-2xl mb-4">{fr?'À propos de l’œuvre':'About the work'}</h2><p className="whitespace-pre-line leading-relaxed text-lg">{fr?(work.descriptionFr||work.descriptionEn):(work.descriptionEn||work.descriptionFr)}</p></div><div><h2 className="font-francoisOne text-2xl mb-4">{fr?'Crédits':'Credits'}</h2><p>{work.artists}</p><p>{work.rights}</p>{work.projects?.map(p=><Link key={p.slug} href={`/projects/${p.slug}`} className="block underline mt-4">{fr?p.title:p.titleEn} ↗</Link>)}</div></div>
 {work.images?.map((im,i)=><div key={im.url} className="relative h-[65vh] mt-12"><Image src={im.url} alt={im.alt||`${title} ${i+1}`} fill sizes="90vw" className="object-contain"/></div>)}
 </section></main>;
}
