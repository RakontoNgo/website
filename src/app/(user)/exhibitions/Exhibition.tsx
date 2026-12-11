'use client';

import { useState } from 'react';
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
 const add = () => {
  if(active===null || !draft.trim()) return;
  const note = {id:crypto.randomUUID(),text:draft.trim()};
  setNotes(previous=>({...previous,[active]:[...(previous[active]||[]),note]}));
  setDraft('');
 };
 return <main className="w-full min-h-screen pt-28 bg-background text-primary">
  <header className="max-w-6xl mx-auto px-6 md:px-16 py-16">
   <h1 className="font-francoisOne text-5xl md:text-7xl">{fr?'Expositions en ligne':'Online exhibitions'}</h1>
   <p className="max-w-xl mt-6 text-lg">{fr?'Des espaces à explorer librement. Des œuvres, des questions et des traces laissées par les visiteurs.':'Spaces to explore freely. Artworks, questions and traces left by visitors.'}</p>
  </header>
  {!entered&&<section className="bg-primary text-background px-6 md:px-20 py-20">
   <p className="uppercase text-xs tracking-widest">{fr?'Exposition expérimentale · Prototype':'Experimental exhibition · Prototype'}</p>
   <h2 className="font-francoisOne text-5xl md:text-7xl max-w-3xl mt-6">{fr?'Et si les choses pouvaient être différentes ?':'What if things could be different?'}</h2>
   <button type="button" onClick={()=>setEntered(true)} className="mt-10 bg-[#febe10] text-primary px-6 py-4">{fr?'Entrer dans l’exposition':'Enter the exhibition'} ↗</button>
  </section>}
  {entered&&<section className="bg-[#f3efe4] border-y border-primary/20">
   <div className="flex flex-wrap justify-between gap-4 px-6 py-4"><button type="button" onClick={()=>{setEntered(false);setActive(null);}}>{fr?'← Quitter':'← Exit'}</button><span className="text-sm">{fr?'Explorez dans toutes les directions · Prototype local':'Explore in any direction · Local prototype'}</span></div>
   <div className="overflow-auto h-[70vh] border-t border-primary/20">
    <div className="relative w-[1150px] h-[760px]" style={{backgroundImage:'radial-gradient(#184f3920 1px, transparent 1px)',backgroundSize:'24px 24px'}}>
     {pieces.map((piece,i)=><div key={piece.en} className="absolute w-[260px]" style={{left:piece.x,top:piece.y}}><button type="button" onClick={()=>{setActive(i);setDraft('');}} className="w-full text-left p-7 shadow-sm hover:-translate-y-1 transition-transform" style={{background:piece.color}}><span className="block font-francoisOne text-3xl leading-tight">{fr?piece.fr:piece.en}</span><span className="block mt-6 text-xs">{fr?'Laisser une trace':'Leave a trace'} ↗</span></button>{(notes[i]||[]).slice(-2).map(note=><button type="button" key={note.id} onClick={()=>setActive(i)} className="block bg-white p-3 mt-2 ml-8 text-left text-sm break-words shadow-sm">{note.text}</button>)}</div>)}
    </div>
   </div>
   {active!==null&&<div className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center p-4"><section role="dialog" aria-modal="true" aria-label={fr?'Contribution':'Contribution'} className="bg-background p-6 md:p-10 w-full max-w-xl max-h-[85vh] overflow-auto"><button type="button" onClick={()=>setActive(null)} className="text-sm underline">{fr?'← Retour à l’exposition':'← Back to exhibition'}</button><h2 className="font-francoisOne text-3xl mt-8">{fr?pieces[active].fr:pieces[active].en}</h2><textarea aria-label={fr?'Votre réponse':'Your response'} value={draft} onChange={e=>setDraft(e.target.value)} maxLength={1000} className="mt-6 w-full border border-primary/30 bg-white p-4 min-h-[120px]" placeholder={fr?'Une pensée, une question…':'A thought, a question…'}/><button type="button" onClick={add} disabled={!draft.trim()} className="bg-primary text-background px-5 py-3 mt-3 disabled:opacity-40">{fr?'Ajouter une trace':'Leave a trace'}</button><p className="text-xs mt-3">{fr?'Les réponses restent dans cette session de démonstration.':'Responses remain in this demo session.'}</p><div className="grid gap-3 mt-6">{(notes[active]||[]).map(note=><p key={note.id} className="bg-white p-4 break-words">{note.text}</p>)}</div></section></div>}
  </section>}
 </main>;
}
