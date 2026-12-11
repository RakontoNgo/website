'use client';

import { useEffect, useState } from 'react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

const pieces = [
 {en:'What should we stop calling progress?',fr:'Que devrions-nous cesser d’appeler le progrès ?',x:60,y:70,color:'#febe10'},
 {en:'What would you miss from the world we live in today?',fr:'Qu’est-ce qui vous manquerait dans le monde actuel ?',x:430,y:150,color:'#e4e9c9'},
 {en:'What gives you hope?',fr:'Qu’est-ce qui vous donne de l’espoir ?',x:790,y:45,color:'#f0b99c'},
 {en:'Make room for others.',fr:'Faire de la place aux autres.',x:130,y:400,color:'#e4e9c9'},
 {en:'What could we create together?',fr:'Que pourrions-nous créer ensemble ?',x:690,y:430,color:'#febe10'},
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
 return <main className="w-full min-h-screen pt-24 md:pt-28 bg-background text-primary">
  <header className="max-w-6xl mx-auto px-6 md:px-16 pt-4 pb-8">
   <h1 className="font-francoisOne text-4xl md:text-6xl">{fr?'Expositions en ligne':'Online exhibitions'}</h1>
   <p className="max-w-xl mt-4 text-base">{fr?'Des espaces à explorer librement. Des œuvres, des questions et des traces laissées par les visiteurs.':'Spaces to explore freely. Artworks, questions and traces left by visitors.'}</p>
  </header>
  <section className="max-w-6xl mx-auto px-6 md:px-16 pb-20">
   <button type="button" onClick={()=>setEntered(true)} className="group w-full text-left bg-primary text-background overflow-hidden">
    <div className="relative h-56 md:h-72 bg-[#f3efe4] text-primary overflow-hidden" aria-hidden="true">
     {pieces.slice(0,3).map((piece,i)=><div key={piece.en} className="absolute w-[42%] md:w-[27%] p-4 md:p-6 shadow-md font-francoisOne text-lg md:text-2xl transition-transform group-hover:scale-105" style={{background:piece.color,left:`${[5,35,68][i]}%`,top:`${[16,37,10][i]}%`,transform:`rotate(${[-5,4,-3][i]}deg)`}}>{fr?piece.fr:piece.en}</div>)}
    </div>
    <div className="p-6 md:p-9 flex flex-wrap items-end justify-between gap-6"><div><p className="uppercase text-xs tracking-widest">{fr?'Silent exhibition · Prototype interactif':'Silent exhibition · Interactive prototype'}</p><h2 className="font-francoisOne text-3xl md:text-5xl max-w-3xl mt-3">{fr?'Et si les choses pouvaient être différentes ?':'What if things could be different?'}</h2><p className="mt-3 text-sm">{fr?'5 propositions à explorer · Participation libre':'5 fragments to explore · Open participation'}</p></div><span className="bg-[#febe10] text-primary px-5 py-3 group-hover:bg-background transition-colors">{fr?'Entrer dans l’exposition':'Enter exhibition'} ↗</span></div>
   </button>
  </section>
  {entered&&<section className="fixed inset-0 z-[200] bg-[#f3efe4] text-primary flex flex-col h-[100dvh] overflow-hidden">
   <div className="flex shrink-0 items-center justify-between gap-4 px-4 md:px-8 py-4 border-b border-primary/20"><div><p className="text-[10px] uppercase tracking-widest">Silent exhibition</p><h2 className="font-francoisOne text-lg md:text-2xl">{fr?'Et si les choses pouvaient être différentes ?':'What if things could be different?'}</h2></div><button type="button" className="shrink-0 border border-primary px-4 py-2 hover:bg-primary hover:text-background" onClick={()=>{setEntered(false);setActive(null);}}>{fr?'Quitter':'Exit'} ×</button></div>
   <div className="overflow-auto flex-1 min-h-0">
    <div className="relative w-[1150px] min-w-full h-[760px] min-h-full" style={{backgroundImage:'radial-gradient(#184f3920 1px, transparent 1px)',backgroundSize:'24px 24px'}}>
     {pieces.map((piece,i)=><div key={piece.en} className="absolute w-[260px]" style={{left:piece.x,top:piece.y}}><button type="button" onClick={()=>{setActive(i);setDraft('');}} className="w-full text-left p-7 shadow-sm hover:-translate-y-1 transition-transform" style={{background:piece.color}}><span className="block font-francoisOne text-3xl leading-tight">{fr?piece.fr:piece.en}</span><span className="block mt-6 text-xs">{fr?'Laisser une trace':'Leave a trace'} ↗</span></button>{(notes[i]||[]).slice(-2).map(note=><button type="button" key={note.id} onClick={()=>setActive(i)} className="block bg-white p-3 mt-2 ml-8 text-left text-sm break-words shadow-sm">{note.text}</button>)}</div>)}
    </div>
   </div>
   {active!==null&&<div className="fixed inset-0 z-[210] bg-black/40 flex items-center justify-center p-4"><section role="dialog" aria-modal="true" aria-label={fr?'Contribution':'Contribution'} className="bg-background p-6 md:p-10 w-full max-w-xl max-h-[85vh] overflow-auto"><button type="button" onClick={()=>setActive(null)} className="text-sm underline">{fr?'← Retour à l’exposition':'← Back to exhibition'}</button><h2 className="font-francoisOne text-3xl mt-8">{fr?pieces[active].fr:pieces[active].en}</h2><textarea aria-label={fr?'Votre réponse':'Your response'} value={draft} onChange={e=>setDraft(e.target.value)} maxLength={1000} className="mt-6 w-full border border-primary/30 bg-white p-4 min-h-[120px]" placeholder={fr?'Une pensée, une question…':'A thought, a question…'}/><button type="button" onClick={add} disabled={!draft.trim()} className="bg-primary text-background px-5 py-3 mt-3 disabled:opacity-40">{fr?'Ajouter une trace':'Leave a trace'}</button><p className="text-xs mt-3">{fr?'Les réponses restent dans cette session de démonstration.':'Responses remain in this demo session.'}</p><div className="grid gap-3 mt-6">{(notes[active]||[]).map(note=><p key={note.id} className="bg-white p-4 break-words">{note.text}</p>)}</div></section></div>}
  </section>}
 </main>;
}
