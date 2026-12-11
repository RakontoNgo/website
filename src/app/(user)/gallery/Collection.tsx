'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

export interface Work { _id:string; title:string; titleFr?:string; slug:string; medium:string; year?:number; artists?:string; featured?:boolean; image?:string; alt?:string; ratio?:number }
const translations:Record<string,string> = {'Moving image':'Image en mouvement',Photography:'Photographie','Visual arts':'Arts visuels',Publications:'Publications','Sound art':'Art sonore','Interactive art':'Art interactif',Other:'Autres'};
export default function Collection({works}:{works:Work[]}) {
  const {selectedLanguage}=useSelectedLanguagesFromStore();
  const fr=selectedLanguage==='Fr';
  const allLabel=fr?'Toutes les œuvres':'All works';
  const [medium,setMedium]=useState('All');
  const [mode,setMode]=useState('gallery');
  const [search,setSearch]=useState('');
  const featured=works.find(w=>w.featured)||works[0];
  const title=(w:Work)=>fr?(w.titleFr||w.title):w.title;
  const label=(m:string)=>fr?(translations[m]||m):m;
  const filtered=works.filter(w=>(medium==='All'||w.medium===medium)&&[w.title,w.titleFr,w.artists].join(' ').toLowerCase().includes(search.toLowerCase()));
  const image=(w:Work,large=false)=>w.image ? <div className="relative w-full overflow-hidden" style={{aspectRatio:w.ratio||1.5}}><Image src={w.image} alt={w.alt||title(w)} fill sizes={large?'90vw':'(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 95vw'} className="object-contain transition-transform duration-700 group-hover:scale-[1.015]"/></div>:null;
  return <main className="w-full min-h-screen bg-background text-primary pt-28 md:pt-36 px-6 md:px-20 lg:px-28 pb-28">
    <div className="max-w-[1360px] mx-auto">
      <div className="border-t border-primary/30 pt-4 flex justify-between text-xs uppercase tracking-[.2em]"><span>Rakonto / {fr?'Collection artistique':'Artistic collection'}</span><span>{String(works.length).padStart(2,'0')} {fr?'œuvres':'works'}</span></div>
      <header className="grid md:grid-cols-[1fr_1fr] items-center gap-6 md:gap-20 pt-14 pb-16 md:pt-20 md:pb-24">
        <h1 className="font-francoisOne text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.05] tracking-tight font-normal">{fr?'La Collection.':'The Collection.'}</h1>
        <p className="max-w-sm md:justify-self-end text-base leading-relaxed opacity-80">{fr?'Une collection vivante de créations collectives, d’expérimentations artistiques et d’imaginaires alternatifs.':'An evolving collection of collective creations, artistic experiments and alternative imaginaries.'}</p>
      </header>
      {featured&&<Link href={`/gallery/${featured.slug}`} className="group block mb-24 md:mb-32"><div className="max-w-[960px] mx-auto">{image(featured,true)}</div><div className="max-w-[960px] mx-auto flex justify-between gap-4 mt-5 pt-2"><div><h2 className="text-lg font-francoisOne">{title(featured)}</h2><p className="text-sm">{featured.artists} · {label(featured.medium)} {featured.year}</p></div><span className="text-xs uppercase tracking-widest">{fr?'À la une':'Featured work'} ↗</span></div></Link>}
      <div className="border-y border-primary/30 py-4 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-x-5 gap-y-3">{['All',...Array.from(new Set(works.map(w=>w.medium)))].map(m=><button key={m} type="button" aria-pressed={medium===m} onClick={()=>setMedium(m)} className={medium===m?'underline underline-offset-8 font-bold':'opacity-70 hover:opacity-100'}>{m==='All'?allLabel:label(m)}</button>)}</div>
        <div className="flex gap-3 items-center"><button type="button" aria-pressed={mode==='gallery'} onClick={()=>setMode('gallery')} className={mode==='gallery'?'font-bold underline':'opacity-60'}>{fr?'Galerie':'Gallery'}</button><button type="button" aria-pressed={mode==='index'} onClick={()=>setMode('index')} className={mode==='index'?'font-bold underline':'opacity-60'}>Index</button></div>
      </div>
      <input aria-label={fr?'Rechercher une œuvre':'Search artworks'} placeholder={fr?'Rechercher une œuvre…':'Search artworks…'} value={search} onChange={e=>setSearch(e.target.value)} className="bg-transparent border-b border-primary/30 py-3 mt-4 w-full max-w-sm outline-offset-4"/>
      {filtered.length===0&&<p className="py-24 text-center text-xl">{fr?'Aucune œuvre à afficher pour le moment.':'No artworks to display yet.'}</p>}
      {mode==='gallery'&&<div className="columns-1 sm:columns-2 lg:columns-3 gap-10 md:gap-16 mt-16">{filtered.map((w,i)=><Link key={w._id} href={`/gallery/${w.slug}`} className="group block break-inside-avoid mb-16 md:mb-24">{image(w)}<div className="mt-3 text-xs tracking-widest uppercase opacity-70">{String(i+1).padStart(3,'0')} — {label(w.medium)}</div><h2 className="font-francoisOne text-xl group-hover:underline">{title(w)}</h2><p className="text-sm opacity-80">{[w.artists,w.year].filter(Boolean).join(' · ')}</p></Link>)}</div>}
      {mode==='index'&&<div className="mt-12">{filtered.map((w,i)=><Link key={w._id} href={`/gallery/${w.slug}`} className="grid grid-cols-[40px_1fr_auto] gap-4 border-b border-primary/20 py-5 items-center hover:bg-primary/5"><span className="text-xs">{String(i+1).padStart(3,'0')}</span><div><h2 className="font-francoisOne text-2xl">{title(w)}</h2><p className="text-sm">{label(w.medium)} · {w.year} · {w.artists}</p></div><span>↗</span></Link>)}</div>}
    </div>
  </main>;
}
