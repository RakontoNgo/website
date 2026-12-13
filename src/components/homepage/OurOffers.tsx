'use client';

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
  const reduced = useReducedMotion();
  const formatDate = (date: string) => new Intl.DateTimeFormat(fr ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
  return (
    <section id="current-opportunities" className="bg-primary text-background py-16 md:py-24">
      <div className="max-w-content mx-auto px-5 md:px-10 xl:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <p className="font-josefin uppercase tracking-[0.2em] text-xs mb-4">{fr ? 'À vous de jouer' : 'Get involved'}</p>
            <h2 className="font-francoisOne text-5xl md:text-7xl leading-[0.95] tracking-tight">{fr ? 'Opportunités du moment' : 'Current opportunities'}</h2>
          </div>
          <Link href="/offers" className="border-b border-current pb-2 font-bold hover:text-[#febe10] transition-colors">{fr ? 'Toutes les opportunités' : 'All opportunities'} ↗</Link>
        </div>
        {offers.length === 0 ? (
          <p className="border-t border-background/30 py-8 text-lg">{fr ? 'Aucun appel disponible pour le moment. Revenez bientôt !' : 'No available calls at the moment. Check back soon!'}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 md:gap-x-8">
            {offers.slice(0, 3).map((offer, index) => (
              <motion.article key={offer._id} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : index * 0.08 }} className="min-w-0">
                <Link href={`/offers/${offer.slug.current}`} className="group flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#febe10]">
                  {offer.mainImage?.asset && <div className="relative aspect-[4/5] overflow-hidden bg-background/10"><Image src={urlForImage(offer.mainImage.asset).width(900).url()} alt={offer.mainImage.alt || ''} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain transition-transform duration-700 motion-safe:group-hover:scale-[1.045]" /><span aria-hidden="true" className="absolute bottom-0 right-0 grid h-14 w-14 place-items-center bg-[#febe10] text-primary text-3xl transition-all duration-300 group-hover:h-20 group-hover:w-20">↗</span></div>}
                  <div className="flex flex-1 flex-col pt-5 pb-2">
                    <p className="text-xs uppercase tracking-widest mb-3 text-[#febe10]">{(categories[offer.opportunityType || (offer.isArtisticGrant ? 'residency' : 'other')] || categories.other)[fr ? 1 : 0]}</p>
                    <h3 className="font-francoisOne text-3xl md:text-4xl leading-[1.05] mb-3 group-hover:text-[#febe10] transition-colors">{fr ? offer.title : offer.titleEn}</h3>
                    <p className="text-sm mb-1 opacity-80">{offer.location}</p>
                    {offer.startDate && <p className="text-sm mb-4 opacity-80">{formatDate(offer.startDate)} – {formatDate(offer.endDate)}</p>}
                    <span className="mt-auto pt-4 border-t border-background/30 text-sm font-bold flex justify-between group-hover:border-[#febe10] transition-colors">{fr ? 'Découvrir l’opportunité' : 'Explore opportunity'} <span aria-hidden="true">↗</span></span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
