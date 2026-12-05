'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

export default function SecretPage() {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduced = useReducedMotion();
  return (
    <main className="relative left-1/2 w-screen -translate-x-1/2 isolate overflow-hidden bg-[#184f39] text-[#fffff8] pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div initial={reduced ? false : { scale: 0.3, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: reduced ? 0 : 2 }} className="absolute -left-[20vw] top-[10%] h-[70vw] w-[70vw] rounded-full border border-[#91c98c]/30" />
        <motion.div initial={reduced ? false : { scale: 0.2 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.8 }} className="absolute -right-[25vw] bottom-0 h-[75vw] w-[75vw] rounded-full border border-[#febe10]/40" />
      </div>
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center gap-6 px-5 py-16 text-center md:flex-row md:gap-12 md:px-12">
        <motion.svg aria-hidden="true" viewBox="0 0 420 420" initial={reduced ? false : { opacity: 0, rotate: -8, y: 25 }} animate={{ opacity: 1, rotate: 0, y: 0 }} transition={{ duration: reduced ? 0 : 1.1 }} className="w-[min(64vw,260px)] md:w-[min(34vw,480px)] shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M37 173 Q75 146 120 116 Q148 98 177 125 Q205 101 230 119 Q267 146 300 169 Q251 236 179 238 Q95 238 37 173Z" fill="#febe10" stroke="#184f39" strokeWidth="5" />
          <path d="M40 173 Q106 185 174 166 Q237 183 298 169" stroke="#184f39" strokeWidth="7" />
          <path d="M108 204 Q136 218 159 215" stroke="#184f39" strokeWidth="4" />
          <path d="M135 409 Q113 370 126 332 Q140 304 166 285 L169 139 Q169 113 188 112 Q209 111 211 138 L215 253 Q231 237 246 252 Q263 243 278 260 Q297 256 308 275 Q324 306 304 349 L278 409Z" fill="#91c98c" stroke="#184f39" strokeWidth="6" />
          <path d="M181 145 Q179 126 190 125 Q201 125 201 145 M215 253 L216 293 M246 252 L249 291 M278 260 L281 298 M154 344 Q183 329 206 346" stroke="#184f39" strokeWidth="4" />
          <path d="M318 120 L347 95 M332 152 L373 145 M325 184 L355 199 M65 101 L47 78" stroke="#febe10" strokeWidth="6" />
          <path d="M69 286 Q32 266 24 231 Q65 234 69 286 M74 289 Q91 252 114 253 Q109 280 74 289" fill="#91c98c" />
        </motion.svg>
        <div className="min-w-0">
        <p className="font-josefin text-xs uppercase tracking-[0.3em]">{fr ? 'Rakonto présente... quelque chose.' : 'Rakonto presents... something.'}</p>
        <motion.h1 initial={reduced ? false : { opacity: 0, scaleX: 0.55 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: reduced ? 0 : 1.5, ease: 'easeOut' }} className="my-10 font-francoisOne text-[clamp(3rem,8vw,9rem)] leading-none text-[#febe10]">{fr ? 'Chuuuuut...' : 'Shhhhhhh...'}</motion.h1>
        <motion.p initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 1 }} className="font-josefin text-xl md:text-3xl">{fr ? 'On ne peut encore rien vous dire.' : 'We can’t tell you anything yet.'}</motion.p>
        </div>
        <span aria-hidden="true" className="absolute bottom-8 text-3xl text-[#91c98c]">↓</span>
      </section>
      <section className="relative flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
        <motion.h2 initial={reduced ? false : { opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1 }} className="max-w-4xl font-francoisOne text-5xl md:text-8xl">{fr ? 'Mais quelque chose se trame.' : 'But something is growing.'}</motion.h2>
        <motion.div initial={reduced ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.35 }} className="mt-12 font-josefin text-xl text-[#febe10] md:text-3xl">{fr ? '2–3 octobre 2027 · Laroin, France' : '2–3 October 2027 · Laroin, France'}</motion.div>
        <motion.p initial={reduced ? false : { opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.9, delay: reduced ? 0 : 0.5 }} className="mt-8 font-francoisOne text-4xl md:text-6xl">{fr ? 'Et tu es invité·e.' : 'And you’re invited.'}</motion.p>
        <p className="mt-16 font-josefin text-sm text-[#91c98c]">{fr ? 'Ça reste entre nous, pour le moment.' : 'Keep it between us, for now.'}</p>
      </section>
    </main>
  );
}
