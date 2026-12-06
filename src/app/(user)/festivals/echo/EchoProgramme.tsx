'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

type Film = { _id: string; title: string; image?: string; director?: string; country?: string; duration?: number; synopsisFr?: string; synopsisEn?: string; selection?: string; language?: string; subtitles?: string; trailer?: string; };
export type ProgrammeEvent = { _id: string; title: string; titleFr?: string; titleEn?: string; category: string; startsAt: string; endsAt?: string; image?: string; descriptionFr?: string; descriptionEn?: string; venue?: {title: string; address?: string}; films?: Film[]; guests?: {title: string}[]; bookingUrl?: string; };
const examples = [
 [3,'14:00','workshop','Le cinéma fait main','Handmade cinema'],[3,'17:30','screening','Regards sur le vivant','Looking at the living world'],[3,'19:00','talk','Peut-on faire du cinéma autrement ?','Can cinema be different?'],
 [4,'10:00','workshop','Expérimentations analogiques','Analogue experiments'],[4,'18:00','screening','Les mondes possibles','Possible worlds'],[4,'20:00','talk','Après les images','Beyond the images'],
 [5,'14:00','screening','Fragments du vivant','Fragments of life'],[5,'16:00','talk','Filmer un territoire','Filming a place'],[5,'19:00','screening','Habiter autrement','Living differently'],
 [6,'10:30','workshop','Un film sans caméra','A film without a camera'],[6,'16:00','screening','Les histoires de demain','Stories of tomorrow'],[6,'18:00','talk','Cinéma et communs','Cinema and the commons'],
 [7,'11:00','workshop','Images collectives','Collective images'],[7,'15:00','screening','Ec(h)os du Lab','Echoes from the Lab'],[7,'17:00','screening','Séance de clôture','Closing screening']
] as const;
const dateKey = (date: string) => new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(date));
const clock = (date: string) => new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit'}).format(new Date(date));
const categories = ['all','screening','talk','workshop','performance','other'];
const labels: Record<string,string[]> = {all:['Tout','All'],screening:['Projections','Screenings'],talk:['Rencontres','Talks'],workshop:['Ateliers','Workshops'],performance:['Performances','Performances'],other:['Autres','Other']};
function demo(photos: string[]): ProgrammeEvent[] {
 return examples.map(([day,time,category,titleFr,titleEn],i) => {
 const startsAt = `2027-03-0${day}T${time}:00+01:00`;
 const image = photos.length ? photos[i%photos.length] : undefined;
 return {_id:`demo-${i}`,title:titleEn,titleFr,titleEn,category,startsAt,endsAt:new Date(new Date(startsAt).getTime()+75*60000).toISOString(),image,venue:{title:'La Ferme Guilhembaqué'},descriptionFr:'Un moment pour explorer collectivement de nouvelles manières de regarder, de créer et de partager le cinéma. Cette activité fictive illustre le futur programme du festival.',descriptionEn:'A space to collectively explore new ways of watching, making and sharing cinema. This fictional activity illustrates the future festival programme.',films:category==='screening'?[{_id:`film-${i}`,title:['Les mondes invisibles','Fragments du vivant','La rivière se souvient'][i%3],director:'Artiste fictif / Fictional artist',country:'France',duration:18,image,synopsisFr:'Une exploration poétique des relations entre les humains et le vivant.',synopsisEn:'A poetic exploration of relationships between humans and the living world.',selection:'competition'},{_id:`film-b-${i}`,title:'Beyond the horizon',duration:12,image,selection:'out-of-competition'}]:[]};
 });
}
export default function EchoProgramme({fr,events,photos,navHeight,pdf}:{fr:boolean;events:ProgrammeEvent[];photos:string[];navHeight:number;pdf?:string}) {
 const reduced = useReducedMotion();
 const tr=(a:string,b:string)=>fr?a:b;
 const items=events.length?events:demo(photos);
 const days=Array.from(new Set(items.map(e=>dateKey(e.startsAt)))).sort();
 const [day,setDay]=useState('');
 const [view,setView]=useState('day');
 const [filter,setFilter]=useState('all');
 const [search,setSearch]=useState('');
 const [saved,setSaved]=useState<string[]>([]);
 const [ready,setReady]=useState(false);
 const [selected,setSelected]=useState<ProgrammeEvent|null>(null);
 const [selectedFilm,setSelectedFilm]=useState<Film|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{try {const raw=localStorage.getItem('echo-favourites-2027');if(raw)setSaved(JSON.parse(raw));}catch { /* storage unavailable */ }setReady(true);},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem('echo-favourites-2027',JSON.stringify(saved));}catch { /* storage unavailable */ }},[saved,ready]);
 useEffect(()=>{if(selected&&!dialog.current?.open)dialog.current?.showModal();if(!selected&&dialog.current?.open)dialog.current.close();},[selected]);
 const toggle=(id:string)=>setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 const title=(e:ProgrammeEvent)=>(fr?e.titleFr:e.titleEn)||e.title;
 const current=day||days[0];
 const shown=items.filter(e=>(view!=='day'||dateKey(e.startsAt)===current)&&(view!=='saved'||saved.includes(e._id))&&(filter==='all'||e.category===filter)&&(!search||[title(e),...(e.films||[]).map(f=>f.title)].join(' ').toLowerCase().includes(search.toLowerCase()))).sort((a,b)=>a.startsAt.localeCompare(b.startsAt));
 const dateLabel=(d:string)=>new Intl.DateTimeFormat(fr?'fr-FR':'en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'Europe/Paris'}).format(new Date(`${d}T12:00:00+01:00`));
 const exportCalendar=(list:ProgrammeEvent[])=>{
 const stamp=(s:string)=>new Date(s).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const esc=(s:string)=>s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Echo//Festival//EN',...list.flatMap(e=>['BEGIN:VEVENT',`UID:${e._id}@rakonto.org`,`DTSTAMP:${stamp(new Date().toISOString())}`,`DTSTART:${stamp(e.startsAt)}`,...(e.endsAt?[`DTEND:${stamp(e.endsAt)}`]:[]),`SUMMARY:${esc(title(e))}`,`LOCATION:${esc(e.venue?.title||'')}`,'END:VEVENT']),'END:VCALENDAR'];
 const url=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='echo-2027.ics';link.click();URL.revokeObjectURL(url);
 };
 const open=(e:ProgrammeEvent,f:Film|null=null)=>{setSelectedFilm(f);setSelected(e);};
 const close=()=>{setSelected(null);setSelectedFilm(null);};
 const button='border border-current px-3 py-2 text-sm transition-colors hover:bg-[#f7eb78] hover:text-[#283225]';
 const picture=(src:string|undefined,label:string)=> <div className="relative aspect-[16/10] overflow-hidden bg-[#aa6028]">{src?<Image src={src} alt="" fill sizes="(min-width: 768px) 33vw, 90vw" className="object-cover"/>:<div className="flex h-full items-center justify-center p-5 text-center text-2xl text-[#f7eb78]">{label}</div>}</div>;
 return <section id="echo-programme" className="min-h-screen">
 <motion.header initial={reduced ? false : {opacity:0,y:55,clipPath:'inset(0 0 100% 0)'}} animate={{opacity:1,y:0,clipPath:'inset(0 0 0% 0)'}} transition={{duration:0.75,ease:[0.22,1,0.36,1]}} className="px-6 py-10 md:px-16 md:py-14"><p className="text-sm uppercase tracking-widest">EC(H)O — 2027 / 03–07.03</p><h1 className="mt-6 text-4xl leading-none md:text-[clamp(2.75rem,5vw,4.75rem)]">{tr('Cinq jours de cinéma autrement.','Five days of cinema, differently.')}</h1><p className="mt-6 max-w-xl text-lg">{tr('Composez votre festival. Découvrez les films, les rencontres et les ateliers.','Make the festival yours. Discover films, talks and workshops.')}</p>{!events.length&&<p className="mt-5 border-l-2 border-current pl-3 text-sm">{tr('Aperçu — programme fictif, non définitif.','Preview — fictional programme, not final.')}</p>}{pdf&&<a className="mt-5 inline-block underline" href={pdf}>PDF ↗</a>}</motion.header>
 <div style={{top:navHeight}} className="sticky z-30 border-y border-[#f7eb78]/40 bg-[#283225] px-4 py-3 md:px-16">
 <div className="grid grid-cols-3 gap-1">{[['day',tr('Par jour','By day')],['explore',tr('Explorer','Explore')],['saved',`${tr('Mon festival','My festival')} (${saved.length})`]].map(([v,label])=><button key={v} type="button" aria-pressed={view===v} onClick={()=>{setView(v);setFilter('all');setSearch('');}} className={view===v?'bg-[#f7eb78] px-2 py-3 text-sm font-bold text-[#283225]':'px-2 py-3 text-sm hover:underline'}>{label}</button>)}</div>
 {view==='day'&&<div className="mt-3 flex gap-1 overflow-x-auto">{days.map(d=><button type="button" key={d} aria-pressed={current===d} onClick={()=>setDay(d)} className={`min-w-[54px] flex-1 border border-current p-2 ${current===d?'bg-[#f7eb78] text-[#283225]':''}`}><span className="block text-xs">{new Intl.DateTimeFormat(fr?'fr-FR':'en-GB',{weekday:'short',timeZone:'Europe/Paris'}).format(new Date(`${d}T12:00:00+01:00`))}</span><span className="text-2xl">{d.slice(-2)}</span></button>)}</div>}
 </div>
 <div className="mx-auto max-w-7xl px-4 py-8 md:px-12">
 <div className="mb-8 flex flex-wrap items-center gap-2">{categories.filter(k=>k==='all'||items.some(e=>e.category===k)).map(k=><button key={k} type="button" aria-pressed={filter===k} onClick={()=>setFilter(k)} className={`${button}${filter===k?' bg-[#f7eb78] text-[#283225]':''}`}>{labels[k][fr?0:1]}</button>)}<input aria-label={tr('Rechercher','Search')} placeholder={tr('Rechercher…','Search…')} value={search} onChange={e=>setSearch(e.target.value)} className="min-w-0 flex-1 border border-current bg-transparent px-3 py-2 text-sm placeholder:text-[#f7eb78]/60"/></div>
 {view==='saved'&&saved.length>0&&<button type="button" onClick={()=>exportCalendar(items.filter(e=>saved.includes(e._id)))} className={`${button} mb-6`}>{tr('Exporter mon programme','Export my schedule')} ↓</button>}
 {view==='day'&&<h2 className="mb-6 text-3xl capitalize">{dateLabel(current)}</h2>}
 {shown.length===0&&<p className="py-12 text-lg">{view==='saved'?tr('Enregistrez les événements qui vous intéressent avec le bouton ☆.','Save events you like using the ☆ button.'):tr('Aucun résultat.','No results.')}</p>}
 {view==='explore'?<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{shown.flatMap<{ e: ProgrammeEvent; f: Film | null }>(e=>e.category==='screening'&&e.films?.length?e.films.map(f=>({e,f})): [{e,f:null}]).map(({e,f})=><motion.article initial={reduced ? false : {opacity:0,y:45,scale:0.94}} animate={{opacity:1,y:0,scale:1}} transition={{duration:0.55,ease:[0.22,1,0.36,1]}} key={`${e._id}-${f?f._id:'event'}`} className="border-b border-current pb-5"><button type="button" onClick={()=>open(e,f)} className="block w-full text-left">{picture(f?.image||e.image,f?.title||title(e))}<p className="mt-3 text-xs uppercase tracking-widest">{f?tr('Film','Film'):labels[e.category]?.[fr?0:1]} {f?.duration?` · ${f.duration} min`:''}</p><h3 className="my-2 text-2xl">{f?.title||title(e)} ↗</h3><p className="text-sm">{dateLabel(dateKey(e.startsAt))} · {clock(e.startsAt)}</p></button><button type="button" aria-pressed={saved.includes(e._id)} onClick={()=>toggle(e._id)} className="mt-3 text-sm underline">{saved.includes(e._id)?'★':'☆'} {tr('Séance','Session')}</button></motion.article>)}</div>:<div>{shown.map((e,i)=><motion.div key={e._id} initial={reduced ? false : {opacity:0,x:35}} animate={{opacity:1,x:0}} transition={{duration:0.45,delay:reduced?0:Math.min(i,5)*0.065,ease:[0.22,1,0.36,1]}}>{view==='saved'&&(i===0||dateKey(shown[i-1].startsAt)!==dateKey(e.startsAt))&&<h2 className="my-6 text-2xl capitalize">{dateLabel(dateKey(e.startsAt))}</h2>}<article className="grid grid-cols-[55px_1fr_auto] items-start gap-3 border-t border-current/30 py-5 md:grid-cols-[100px_1fr_auto] md:gap-6"><div><p className="text-xl font-bold md:text-3xl">{clock(e.startsAt)}</p>{e.endsAt&&<p className="text-xs opacity-70">{clock(e.endsAt)}</p>}</div><button type="button" onClick={()=>open(e)} className="grid gap-3 text-left sm:grid-cols-[150px_1fr] md:grid-cols-[220px_1fr]">{picture(e.image,title(e))}<div><p className="text-xs uppercase tracking-widest">{labels[e.category]?.[fr?0:1]||e.category}</p><h3 className="my-2 text-xl md:text-3xl">{title(e)} ↗</h3><p className="text-sm">{e.venue?.title}</p>{!!e.films?.length&&<p className="mt-2 text-sm">{e.films.length} films</p>}</div></button><button type="button" aria-label={tr('Enregistrer la séance','Save session')} aria-pressed={saved.includes(e._id)} onClick={()=>toggle(e._id)} className="p-1 text-2xl">{saved.includes(e._id)?'★':'☆'}</button></article></motion.div>)}</div>}
 </div>
 <dialog ref={dialog} onClose={close} className="fixed inset-y-0 right-0 left-auto m-0 h-full max-h-none w-full max-w-xl overflow-y-auto bg-[#f1e8d5] p-0 text-[#283225] backdrop:bg-black/60">
 {selected&&<div><div className="sticky top-0 z-10 flex justify-between bg-[#f1e8d5] p-4"><button type="button" onClick={()=>selectedFilm?setSelectedFilm(null):close()}>{selectedFilm?tr('← Séance','← Session'):tr('← Programme','← Programme')}</button><button type="button" aria-label={tr('Fermer','Close')} onClick={close} className="text-2xl">×</button></div>{picture(selectedFilm?.image||selected.image,selectedFilm?.title||title(selected))}<div className="space-y-5 p-6"><p className="text-xs uppercase tracking-widest">{selectedFilm?tr('Film','Film'):labels[selected.category]?.[fr?0:1]}</p><h2 className="text-4xl">{selectedFilm?.title||title(selected)}</h2>{selectedFilm?<><p>{[selectedFilm.director,selectedFilm.country,selectedFilm.duration?`${selectedFilm.duration} min`:'',selectedFilm.language,selectedFilm.subtitles].filter(Boolean).join(' · ')}</p><p className="whitespace-pre-line leading-relaxed">{fr?selectedFilm.synopsisFr:selectedFilm.synopsisEn}</p>{selectedFilm.trailer&&<a href={selectedFilm.trailer} className="underline">{tr('Bande-annonce','Trailer')} ↗</a>}</>:<><p>{dateLabel(dateKey(selected.startsAt))} · {clock(selected.startsAt)}{selected.endsAt?` — ${clock(selected.endsAt)}`:''}</p><p>{selected.venue?.title} {selected.venue?.address}</p><p className="whitespace-pre-line leading-relaxed">{fr?selected.descriptionFr:selected.descriptionEn}</p>{selected.guests?.map(g=><p key={g.title}>{g.title}</p>)}{!!selected.films?.length&&<div><h3 className="mb-3 text-2xl">{tr('Les films de cette séance','Films in this session')}</h3>{selected.films.map(f=><button type="button" key={f._id} onClick={()=>setSelectedFilm(f)} className="block w-full border-t border-current py-3 text-left">{f.title} · {f.duration||'—'} min ↗</button>)}</div>}</>}
 <button type="button" onClick={()=>toggle(selected._id)} className="w-full bg-[#283225] p-3 text-[#f7eb78]">{saved.includes(selected._id)?tr('★ Retirer de mon festival','★ Remove from my festival'):tr('☆ Ajouter à mon festival','☆ Save to my festival')}</button><button type="button" onClick={()=>exportCalendar([selected])} className="w-full border border-current p-3">{tr('Ajouter à mon agenda','Add to calendar')} ↓</button>{selected.bookingUrl&&<a href={selected.bookingUrl} className="block underline">{tr('Réserver','Book')} ↗</a>}</div></div>}
 </dialog>
 </section>;
}
