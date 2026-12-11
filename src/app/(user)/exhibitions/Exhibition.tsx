'use client';

import { useEffect, useState } from 'react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

const pieces = [
 {en:'What should we stop calling progress?',fr:'Que devrions-nous cesser d’appeler le progrès ?',x:90,y:100,color:'#e7e3d9'},
 {en:'What would you miss from the world we live in today?',fr:'Qu’est-ce qui vous manquerait dans le monde actuel ?',x:530,y:220,color:'#d5d0c3'},
 {en:'What gives you hope?',fr:'Qu’est-ce qui vous donne de l’espoir ?',x:1020,y:80,color:'#e7e3d9'},
 {en:'Make room for others.',fr:'Faire de la place aux autres.',x:260,y:570,color:'#c5c0b4'},
 {en:'What could we create together?',fr:'Que pourrions-nous créer ensemble ?',x:920,y:650,color:'#e7e3d9'},
];

export default function Exhibition() {
 const { selectedLanguage } = useSelectedLanguagesFromStore();
 const fr = selectedLanguage === 'Fr';
 const [entered,setEntered] = useState(false);
 const [active,setActive] = useState<number|null>(null);
 const [draft,setDraft] = useState('');
 const [notes,setNotes] = useState<Record<number,{id:string;text:string}[]>>({});
 useEffect(() => {
  if (!entered) return undefined;
  const previous = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  return () => { document.body.style.overflow = previous; };
 }, [entered]);
 const add = () => {
  if(active===null || !draft.trim()) return;
  const note = {id:crypto.randomUUID(),text:draft.trim()};
  setNotes(previous=>({...previous,[active]:[...(previous[active]||[]),note]}));
  setDraft('');
 };
 return <main className="w-full min-h-screen pt-24 md:pt-28 bg-[#111111] text-[#f4f1e8]">
  <header className="max-w-6xl mx-auto px-6 md:px-16 pt-4 pb-8">
   <h1 className="font-francoisOne text-4xl md:text-6xl">{fr?'Expositions en ligne':'Online exhibitions'}</h1>
   <p className="max-w-xl mt-4 text-base">{fr?'Des espaces à explorer librement. Des œuvres, des questions et des traces laissées par les visiteurs.':'Spaces to explore freely. Artworks, questions and traces left by visitors.'}</p>
  </header>
  <section className="max-w-6xl mx-auto px-6 md:px-16 pb-20">
   <button type="button" onClick={()=>setEntered(true)} className="group w-full text-left bg-[#191b19] text-[#e7e3d9] overflow-hidden border border-white/15">
    <div className="relative h-64 md:h-[390px] bg-[#191b19] text-[#e7e3d9] overflow-hidden" aria-hidden="true">
     <div className="absolute inset-0 flex items-center justify-center opacity-40"><svg viewBox="0 0 800 400" className="w-full h-full" fill="none"><ellipse cx="400" cy="200" rx="300" ry="100" stroke="currentColor" strokeWidth=".7" transform="rotate(-25 400 200)"/><ellipse cx="400" cy="200" rx="300" ry="100" stroke="currentColor" strokeWidth=".7" transform="rotate(25 400 200)"/><circle cx="400" cy="200" r="130" stroke="currentColor" strokeWidth=".7"/><path d="M0 200H800M400 0V400" stroke="currentColor" strokeWidth=".4"/></svg></div>
     <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-10"><span className="text-xs tracking-[.3em] uppercase">Rakonto / 001</span><span className="font-serif text-[clamp(2.5rem,7vw,6rem)] leading-[.9] tracking-tight max-w-3xl italic group-hover:translate-x-2 transition-transform duration-700">{fr?'Et si les choses pouvaient être différentes ?':'What if things could be different?'}</span><span className="text-xs tracking-[.25em] uppercase">{fr?'Une exposition participative':'A participatory exhibition'}</span></div>
    </div>
    <div className="p-6 md:p-9 flex flex-wrap items-end justify-between gap-6"><div><p className="uppercase text-xs tracking-widest">{fr?'Silent exhibition · Prototype interactif':'Silent exhibition · Interactive prototype'}</p><h2 className="font-francoisOne text-3xl md:text-5xl max-w-3xl mt-3">{fr?'Et si les choses pouvaient être différentes ?':'What if things could be different?'}</h2><p className="mt-3 text-sm">{fr?'5 propositions à explorer · Participation libre':'5 fragments to explore · Open participation'}</p></div><span className="border border-[#e7e3d9]/60 px-5 py-3 group-hover:bg-[#e7e3d9] group-hover:text-[#191b19] transition-colors">{fr?'Entrer dans l’exposition':'Enter exhibition'} ↗</span></div>
   </button>
  </section>
  {entered&&<section className="fixed inset-0 z-[200] bg-[#191b19] text-[#e7e3d9] flex flex-col h-[100dvh] overflow-hidden">
   <div className="flex shrink-0 items-center justify-between gap-4 px-4 md:px-8 py-4 border-b border-white/20"><div><p className="text-[10px] uppercase tracking-widest">Silent exhibition</p><h2 className="font-francoisOne text-lg md:text-2xl">{fr?'Et si les choses pouvaient être différentes ?':'What if things could be different?'}</h2></div><button type="button" className="shrink-0 border border-white/40 px-4 py-2 hover:bg-white hover:text-black" onClick={()=>{setEntered(false);setActive(null);}}>{fr?'Quitter':'Exit'} ×</button></div>
   <div className="overflow-auto flex-1 min-h-0">
    <div className="relative w-[1500px] min-w-full h-[1050px] min-h-full" style={{backgroundImage:'radial-gradient(ellipse at 40% 30%, #343630 0%, #191b19 65%)'}}>
     {pieces.map((piece,i)=><div key={piece.en} className="absolute w-[330px]" style={{left:piece.x,top:piece.y}}><button type="button" onClick={()=>{setActive(i);setDraft('');}} className="w-full text-left p-8 md:p-10 text-[#191b19] hover:-translate-y-1 transition-transform duration-500" style={{background:piece.color}}><span className="block text-[10px] tracking-[.25em] uppercase mb-10">Fragment 0{i+1}</span><span className="block font-serif text-[2rem] leading-[1.12] tracking-tight">{fr?piece.fr:piece.en}</span><span className="block mt-12 pt-3 border-t border-black/20 text-xs tracking-wide">{fr?'Laisser une trace':'Leave a trace'} ↗</span></button>{(notes[i]||[]).slice(-2).map(note=><button type="button" key={note.id} onClick={()=>setActive(i)} className="block bg-[#d5d0c3] text-[#191b19] p-4 mt-3 ml-8 text-left font-serif italic text-base break-words">{note.text}</button>)}</div>)}
    </div>
   </div>
   {active!==null&&<div className="fixed inset-0 z-[210] bg-black/40 flex items-center justify-center p-4"><section role="dialog" aria-modal="true" aria-label={fr?'Contribution':'Contribution'} className="bg-[#e7e3d9] text-[#191b19] p-6 md:p-10 w-full max-w-xl max-h-[85vh] overflow-auto"><button type="button" onClick={()=>setActive(null)} className="text-sm underline">{fr?'← Retour à l’exposition':'← Back to exhibition'}</button><h2 className="font-serif text-4xl mt-8 tracking-tight">{fr?pieces[active].fr:pieces[active].en}</h2><textarea aria-label={fr?'Votre réponse':'Your response'} value={draft} onChange={e=>setDraft(e.target.value)} maxLength={1000} className="mt-6 w-full border border-primary/30 bg-white p-4 min-h-[120px]" placeholder={fr?'Une pensée, une question…':'A thought, a question…'}/><button type="button" onClick={add} disabled={!draft.trim()} className="bg-[#191b19] text-[#e7e3d9] px-5 py-3 mt-3 disabled:opacity-40">{fr?'Ajouter une trace':'Leave a trace'}</button><p className="text-xs mt-3">{fr?'Les réponses restent dans cette session de démonstration.':'Responses remain in this demo session.'}</p><div className="grid gap-3 mt-6">{(notes[active]||[]).map(note=><p key={note.id} className="bg-white p-4 break-words">{note.text}</p>)}</div></section></div>}
  </section>}
 </main>;
}
