'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import type { IOffer } from '../../../types';
import urlForImage from '../../../sanity/lib/image';

const categories: Record<string, [string, string]> = {
  'youth-exchange': ['Youth exchange', 'Échange de jeunes'],
  training: ['Training course', 'Formation'],
  esc: ['ESC volunteering', 'Volontariat CES'],
  residency: ['Residency', 'Résidence'],
  'open-call': ['Open call', 'Appel à candidatures'],
  other: ['Opportunity', 'Opportunité'],
};

export default function OurOffers({ offers }: { offers: IOffer[] }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const singularLabel = fr ? 'opportunité' : 'opportunity';
  const pluralLabel = fr ? 'opportunités' : 'opportunities';
  const reduced = useReducedMotion();
  const rail = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [immersive, setImmersive] = useState(false);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)');
    const sync = () => setImmersive(media.matches && offers.length > 1);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [offers.length]);
  useEffect(() => {
    if (!immersive) return undefined;
    let frame = 0;
    const update = () => {
      const element = rail.current;
      const wrapper = stage.current;
      if (!element || !wrapper) return;
      const distance = wrapper.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -wrapper.getBoundingClientRect().top / Math.max(1, distance)));
      element.scrollLeft = progress * (element.scrollWidth - element.clientWidth);
      const center = element.getBoundingClientRect().left + element.clientWidth / 2;
      element.querySelectorAll<HTMLElement>('[data-floating-card]').forEach(card => {
        const bounds = card.getBoundingClientRect();
        const offset = (bounds.left + bounds.width / 2 - center) / (bounds.width + 32);
        const angle = offset * 0.85;
        const radius = (bounds.width + 32) / 0.85;
        const arcAngle = Math.max(-1.45, Math.min(1.45, angle));
        const depth = radius * (1 - Math.cos(arcAngle));
        const float = Math.sin(arcAngle * 1.7) * 22;
        const tilt = Math.sin(arcAngle) * -9;
        const shift = radius * Math.sin(arcAngle) - offset * (bounds.width + 32);
        const surface = card.firstElementChild as HTMLElement | null;
        if (surface) {
          surface.style.transform = `perspective(1200px) translate3d(${shift}px, ${-depth * 0.12 + float}px, ${-depth * 1.85}px) rotateZ(${tilt}deg) rotateX(${Math.abs(Math.sin(arcAngle)) * 8}deg)`;
          surface.style.opacity = String(Math.max(0, 1 - Math.max(0, Math.abs(offset) - 1.1) * 1.5));
          card.style.zIndex = String(Math.max(0, 100 - Math.round(Math.abs(offset) * 20)));
        }
      });
      setActive(Math.round(progress * (offers.length - 1)));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      rail.current?.querySelectorAll<HTMLElement>('[data-floating-card] > a').forEach(surface => {
        surface.style.transform = '';
        surface.style.opacity = '';
        if (surface.parentElement) surface.parentElement.style.zIndex = '';
      });
    };
  }, [immersive, offers.length]);
  const move = (direction: number) => {
    const element = rail.current;
    if (immersive && stage.current) {
      const next = Math.max(0, Math.min(offers.length - 1, active + direction));
      const top = window.scrollY + stage.current.getBoundingClientRect().top;
      window.scrollTo({ top: top + next / (offers.length - 1) * (stage.current.offsetHeight - window.innerHeight), behavior: 'smooth' });
      return;
    }
    if (element) element.scrollBy({ left: direction * element.clientWidth, behavior: reduced ? 'auto' : 'smooth' });
  };
  const formatDate = (date: string) => new Intl.DateTimeFormat(fr ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
  return (
    <section id="current-opportunities" className="bg-background text-primary">
      <div ref={stage} style={immersive ? { height: `${100 + (offers.length - 1) * 65}vh` } : undefined}>
      <div className={`max-w-content mx-auto px-5 md:px-10 xl:px-12 py-12 md:py-16 ${immersive ? "sticky top-0 h-screen flex flex-col justify-center" : ""}`}>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-7 md:mb-9">
          <div>
            <p className="font-josefin uppercase tracking-[0.2em] text-xs mb-4">{fr ? 'À vous de jouer' : 'Get involved'}</p>
            <h2 className="font-francoisOne text-4xl md:text-6xl leading-[0.95] tracking-tight">{fr ? 'Opportunités du moment' : 'Current opportunities'}</h2>
          </div>
          <Link href="/offers" className="border-b border-current pb-2 font-bold hover:text-primary/70 transition-colors">{fr ? 'Toutes les opportunités' : 'All opportunities'} ↗</Link>
        </div>
        {offers.length === 0 ? (
          <div className="border-t border-primary/20 py-8 md:py-12">
            <h3 className="font-francoisOne text-3xl md:text-4xl mb-3">{fr ? 'La suite se prépare.' : 'More to come.'}</h3>
            <p className="max-w-xl mb-6">{fr ? 'Aucun appel en cours pour le moment. Rejoignez notre communauté pour suivre les prochaines opportunités.' : 'No calls at the moment. Join our community to keep up with future opportunities.'}</p>
            <Link href="/community" className="inline-block bg-[#febe10] text-primary px-5 py-3 font-bold">{fr ? 'Rejoindre la communauté' : 'Join the community'} ↗</Link>
          </div>
        ) : (
          <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm opacity-80">{offers.length} {offers.length === 1 ? singularLabel : pluralLabel}</p>
            {offers.length > 1 && <div className="flex gap-2">
              <button type="button" aria-label={fr ? 'Précédent' : 'Previous'} onClick={() => move(-1)} className="border border-primary/30 w-10 h-10 hover:bg-[#febe10] hover:text-primary">←</button>
              <button type="button" aria-label={fr ? 'Suivant' : 'Next'} onClick={() => move(1)} className="border border-primary/30 w-10 h-10 hover:bg-[#febe10] hover:text-primary">→</button>
            </div>}
          </div>
          <div ref={rail} className={`flex gap-5 md:gap-8 pb-4 ${immersive ? "overflow-hidden px-[8%] pt-8 pb-12" : "overflow-x-auto snap-x snap-mandatory"}`} style={immersive ? { paddingRight: "12%", paddingLeft: "12%" } : undefined}>
            {offers.map((offer, index) => (
              <motion.article data-floating-card key={offer._id} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : Math.min(index, 3) * 0.08 }} className={`relative min-w-0 shrink-0 snap-start ${immersive ? "w-[76%]" : "w-[92%] sm:w-[80%] lg:w-[70%] max-w-[850px]"}`}>
                <Link href={`/offers/${offer.slug.current}`} className="group grid h-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-3 sm:gap-7 lg:gap-10 bg-primary text-background p-3 sm:p-5 border border-primary/10 shadow-[0_12px_36px_rgba(0,0,0,0.07)] will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#febe10]">
                  {offer.mainImage?.asset && <div className="relative w-full aspect-[1080/1030] max-h-[min(36vh,330px)] overflow-hidden bg-primary"><Image src={urlForImage(offer.mainImage.asset).width(900).url()} alt={offer.mainImage.alt || ''} fill sizes="(min-width: 1024px) 60vw, (min-width: 640px) 50vw, 100vw" className="object-contain transition-transform duration-700 motion-safe:group-hover:scale-[1.045]" /><span aria-hidden="true" className="absolute bottom-0 right-0 grid h-10 w-10 place-items-center bg-[#febe10] text-primary text-3xl transition-all duration-300 group-hover:h-14 group-hover:w-14">↗</span></div>}
                  <div className="flex min-w-0 flex-col justify-center py-2">
                    <p className="text-[10px] sm:text-xs uppercase tracking-widest mb-2 text-[#febe10]">{(categories[offer.opportunityType || (offer.isArtisticGrant ? 'residency' : 'other')] || categories.other)[fr ? 1 : 0]}</p>
                    <h3 className="font-francoisOne text-2xl md:text-3xl leading-[1.05] mb-2 group-hover:text-[#febe10] transition-colors">{fr ? offer.title : offer.titleEn}</h3>
                    <p className="text-xs sm:text-sm mb-1 opacity-80">{offer.location}</p>
                    {offer.startDate && <p className="text-xs sm:text-sm mb-3 opacity-80">{formatDate(offer.startDate)} – {formatDate(offer.endDate)}</p>}
                    <span className="mt-2 pt-3 border-t border-background/30 text-xs sm:text-sm font-bold flex justify-between group-hover:border-[#febe10] transition-colors">{fr ? 'Découvrir l’opportunité' : 'Explore opportunity'} <span aria-hidden="true">↗</span></span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
          {immersive && <div className="flex items-center gap-4 mt-3 text-sm"><span>{String(active + 1).padStart(2, "0")} / {String(offers.length).padStart(2, "0")}</span><div className="h-px flex-1 bg-primary/15"><div className="h-px bg-[#febe10] transition-all" style={{ width: `${(active + 1) / offers.length * 100}%` }} /></div><span>{fr ? "Défiler pour découvrir" : "Scroll to explore"} ↓</span></div>}
          </div>
        )}
      </div>
      </div>
    </section>
  );
}
