'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

export interface Work { _id:string; title:string; titleFr?:string; slug:string; medium:string; year?:number; artists?:string; featured?:boolean; image?:string; alt?:string; ratio?:number }
const translations:Record<string,string> = {'Moving image':'Image en mouvement',Photography:'Photographie','Visual arts':'Arts visuels',Publications:'Publications','Sound art':'Art sonore','Interactive art':'Art interactif',Other:'Autres'};
const placements = ['lg:col-start-1 lg:col-span-5 lg:mt-0','lg:col-start-8 lg:col-span-5 lg:mt-16','lg:col-start-2 lg:col-span-4 lg:mt-4','lg:col-start-7 lg:col-span-6 lg:mt-24','lg:col-start-1 lg:col-span-6','lg:col-start-9 lg:col-span-4 lg:mt-12'];
export default function Collection({works}:{works:Work[]}) {
  const {selectedLanguage}=useSelectedLanguagesFromStore();
  const fr=selectedLanguage==='Fr';
  const reduced=useReducedMotion();
  const allLabel=fr?'Toutes les œuvres':'All works';
  const [medium,setMedium]=useState('All');
  const [mode,setMode]=useState('gallery');
  const [search,setSearch]=useState('');
  const [toolsOpen,setToolsOpen]=useState(false);
  const title=(w:Work)=>fr?(w.titleFr||w.title):w.title;
  const label=(m:string)=>fr?(translations[m]||m):m;
  const filtered=works.filter(w=>(medium==='All'||w.medium===medium)&&[w.title,w.titleFr,w.artists].join(' ').toLowerCase().includes(search.toLowerCase()));
  return <main className="w-full min-h-screen bg-background text-primary pt-20 md:pt-24 px-5 md:px-10 lg:px-16 pb-24">
    <div className="max-w-[1600px] mx-auto">
      <header className="flex items-baseline justify-between gap-4 flex-wrap pb-6">
        <h1 className="text-sm md:text-base font-normal tracking-wide">{fr?'Œuvres sélectionnées':'Selected artworks'} <span className="opacity-50 ml-2">{String(works.length).padStart(2,'0')}</span></h1>
        <div className="flex items-center gap-5 text-sm"><button type="button" aria-expanded={toolsOpen} onClick={()=>setToolsOpen(!toolsOpen)} className="hover:underline underline-offset-4">{fr?'Explorer':'Explore'} {toolsOpen?'−':'+'}</button><button type="button" aria-pressed={mode==='index'} onClick={()=>setMode(mode==='index'?'gallery':'index')} className="hover:underline underline-offset-4">{mode==='index'?'Gallery':'Index'} ↗</button></div>
      </header>
      {toolsOpen&&<div className="border-y border-primary/20 py-5 mb-8 flex flex-wrap items-center gap-5"><div className="flex flex-wrap gap-4">{['All',...Array.from(new Set(works.map(w=>w.medium)))].map(m=><button key={m} type="button" aria-pressed={medium===m} onClick={()=>setMedium(m)} className={medium===m?'underline underline-offset-4 font-bold':'opacity-70 hover:opacity-100'}>{m==='All'?allLabel:label(m)}</button>)}</div><input aria-label={fr?'Rechercher une œuvre':'Search artworks'} placeholder={fr?'Rechercher…':'Search…'} value={search} onChange={e=>setSearch(e.target.value)} className="bg-transparent border-b border-primary/30 py-2 outline-offset-4"/></div>}
      {(medium!=='All'||search)&&<button type="button" className="text-sm underline mb-6" onClick={()=>{setMedium('All');setSearch('');}}>{fr?'Effacer les filtres':'Clear filters'} ×</button>}
      {filtered.length===0&&<p className="py-24 text-center text-xl">{fr?'Aucune œuvre à afficher pour le moment.':'No artworks to display yet.'}</p>}
      {mode==='gallery'&&<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-14 lg:gap-y-24 items-start">{filtered.map((w,i)=><motion.div key={w._id} className={`min-w-0 ${placements[i%placements.length]}`} initial={reduced?false:{opacity:0,y:36}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.12}} transition={{duration:0.85,delay:reduced?0:(i%2)*0.12,ease:[0.22,1,0.36,1]}}><Link href={`/gallery/${w.slug}`} className="group block min-w-0">
        <motion.div className="relative w-full overflow-hidden" style={{aspectRatio:w.ratio||1.5}} initial={reduced?false:{clipPath:"inset(0 0 12% 0)"}} whileInView={{clipPath:"inset(0 0 0% 0)"}} viewport={{once:true,amount:0.12}} transition={{duration:reduced?0:1.05,ease:[0.22,1,0.36,1]}}>{w.image&&<Image src={w.image} alt={w.alt||title(w)} fill sizes="(min-width: 1024px) 50vw, (min-width: 640px) 48vw, 95vw" className="object-contain transition-transform duration-700 motion-safe:group-hover:scale-[1.045]"/>}{w.medium==='Moving image'&&<span aria-hidden="true" className="absolute bottom-3 right-3 bg-background text-primary w-10 h-10 flex items-center justify-center">▶</span>}</motion.div>
        <motion.div className="flex items-baseline justify-between gap-4 mt-3" initial={reduced?false:{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.1}} transition={{duration:reduced?0:0.5,delay:reduced?0:0.2}}><div><h2 className="text-base md:text-lg font-normal group-hover:underline underline-offset-4">{title(w)}</h2><p className="text-xs opacity-70 mt-1">{[label(w.medium),w.artists,w.year].filter(Boolean).join(' · ')}</p></div><span aria-hidden="true" className="text-xl opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all">↗</span></motion.div>
      </Link></motion.div>)}</div>}
      {mode==='index'&&<div className="mt-4">{filtered.map((w,i)=><Link key={w._id} href={`/gallery/${w.slug}`} className="grid grid-cols-[40px_1fr_auto] gap-4 border-b border-primary/20 py-5 items-center hover:bg-primary/5"><span className="text-xs">{String(i+1).padStart(3,'0')}</span><div><h2 className="font-francoisOne text-2xl">{title(w)}</h2><p className="text-sm">{label(w.medium)} · {w.year} · {w.artists}</p></div><span>↗</span></Link>)}</div>}
    </div>
  </main>;
}
