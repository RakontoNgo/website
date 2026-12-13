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
    <section id="current-opportunities" className="bg-[#febe10] text-primary py-12 md:py-20">
      <div className="max-w-content mx-auto px-5 md:px-10 xl:px-12">
        <div className="flex flex-wrap items-end justify-between gap-5 mb-8">
          <div>
            <p className="font-josefin uppercase tracking-widest text-sm mb-3">{fr ? 'À vous de jouer' : 'Get involved'}</p>
            <h2 className="font-francoisOne text-4xl md:text-6xl leading-tight">{fr ? 'Opportunités du moment' : 'Current opportunities'}</h2>
          </div>
          <Link href="/offers" className="border-b-2 border-current pb-1 font-bold hover:opacity-70">{fr ? 'Toutes les opportunités' : 'All opportunities'} ↗</Link>
        </div>
        {offers.length === 0 ? (
          <p className="border-t border-primary/30 py-8 text-lg">{fr ? 'Aucun appel disponible pour le moment. Revenez bientôt !' : 'No available calls at the moment. Check back soon!'}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {offers.slice(0, 3).map((offer, index) => (
              <motion.article key={offer._id} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : index * 0.08 }} className="bg-background">
                <Link href={`/offers/${offer.slug.current}`} className="group flex h-full flex-col">
                  {offer.mainImage?.asset && <div className="relative aspect-[4/3] overflow-hidden bg-primary/5"><Image src={urlForImage(offer.mainImage.asset).width(900).url()} alt={offer.mainImage.alt || ''} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain transition-transform duration-500 group-hover:scale-[1.03]" /></div>}
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <p className="text-xs uppercase tracking-widest mb-3">{(categories[offer.opportunityType || (offer.isArtisticGrant ? 'residency' : 'other')] || categories.other)[fr ? 1 : 0]}</p>
                    <h3 className="font-francoisOne text-2xl md:text-3xl leading-tight mb-3">{fr ? offer.title : offer.titleEn}</h3>
                    <p className="text-sm mb-2">{offer.location}</p>
                    {offer.startDate && <p className="text-sm mb-4">{formatDate(offer.startDate)} – {formatDate(offer.endDate)}</p>}
                    <span className="mt-auto pt-3 border-t border-primary/20 font-bold flex justify-between">{fr ? 'Découvrir l’opportunité' : 'Explore opportunity'} <span aria-hidden="true">↗</span></span>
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
