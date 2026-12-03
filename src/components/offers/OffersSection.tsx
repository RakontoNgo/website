'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IOffer } from '../../../types';
import HoverFadeEffect from '../animated/HoverFadeEffect';
import SectionContainer from '../global/SectionContainer';
import urlForImage from '../../../sanity/lib/image';
import OffersFilter from './OffersFilter';

interface IProps {
  offers: IOffer[];
  futurOffers: IOffer[];
  pastOffers: IOffer[];
  artisticGrant: IOffer[];
}

function OffersSection({ offers, futurOffers, pastOffers, artisticGrant }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const reduceMotion = useReducedMotion();
  const searchParams = useSearchParams();
  const [offersFilter, setOffersFilter] = useState('futurOffers');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    if (searchParams.get('slug') === 'artisticGrant') {
      setOffersFilter('Artistic Offers');
    }
  }, [searchParams]);

  let visibleOffers = offers;
  if (offersFilter === 'pastOffers') visibleOffers = pastOffers;
  if (offersFilter === 'futurOffers') visibleOffers = futurOffers;
  if (offersFilter === 'Artistic Offers') visibleOffers = artisticGrant;

  // Legacy artistic calls are kept alongside the existing offers.
  const categories = [
    { value: 'all', fr: 'Tous les types', en: 'All types' },
    { value: 'youth-exchange', fr: 'Échanges de jeunes', en: 'Youth exchanges' },
    { value: 'training', fr: 'Formations', en: 'Training courses' },
    { value: 'esc', fr: 'Volontariat CES', en: 'ESC volunteering' },
    { value: 'residency', fr: 'Résidences', en: 'Residencies' },
    { value: 'open-call', fr: 'Appels à candidatures', en: 'Open calls' },
    { value: 'other', fr: 'Autres', en: 'Other' },
  ];
  const filteredOffers = visibleOffers.filter((offer) => {
    if (typeFilter === 'all') return true;
    if (typeFilter === 'residency' && offer.isArtisticGrant && !offer.opportunityType) return true;
    return offer.opportunityType === typeFilter;
  });

  const fundingLabels: Record<string, { fr: string; en: string }> = {
    erasmus: { fr: 'Financé par Erasmus+', en: 'Erasmus+ funded' },
    'esc-funded': { fr: 'Financé par le CES', en: 'ESC funded' },
    free: { fr: 'Gratuit', en: 'Free' },
    paid: { fr: 'Payant', en: 'Paid' },
    other: { fr: 'Autre financement', en: 'Other funding' },
  };

  const formatDate = (date?: string) => {
    if (!date) return '';
    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime())
      ? ''
      : new Intl.DateTimeFormat(fr ? 'fr-FR' : 'en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          timeZone: 'UTC',
        }).format(parsed);
  };

  return (
    <SectionContainer className="w-full pt-16 md:pt-20 pb-12 md:pb-20">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="mb-10"
      >
        <p className="font-josefin uppercase tracking-widest text-primary mb-4">Rakonto</p>
        <h1 className="font-francoisOne uppercase text-4xl md:text-6xl text-primary mb-5">
          {fr ? 'Opportunités' : 'Opportunities'}
        </h1>
        <p className="font-josefin text-lg md:text-xl max-w-3xl leading-relaxed">
          {fr
            ? 'Découvrez nos échanges internationaux, formations, résidences et autres occasions de créer et d’apprendre ensemble.'
            : 'Explore our international exchanges, training courses, residencies and other ways to create and learn together.'}
        </p>
      </motion.header>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.12 }}
      >
      <OffersFilter
        offersFilter={offersFilter}
        setOffersFilter={setOffersFilter}
        futurOffersLength={futurOffers.length}
        pastOffersLength={pastOffers.length}
        offersLength={offers.length}
        artisticGrantLenght={artisticGrant.length}
      />

      <div className="mb-8">
        <p className="font-josefin text-sm mb-3 text-primary">
          {fr ? 'Filtrer par type' : 'Filter by type'}
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              onClick={() => setTypeFilter(category.value)}
              aria-pressed={typeFilter === category.value}
              className={`rounded-full border border-primary px-3 py-2 font-josefin text-sm transition-colors ${
                typeFilter === category.value
                  ? 'bg-primary text-background'
                  : 'text-primary hover:bg-primary/10'
              }`}
            >
              {fr ? category.fr : category.en}
            </button>
          ))}
        </div>
      </div>

      </motion.div>

      {filteredOffers.length === 0 ? (
        <div className="rounded-xl border border-primary/30 p-8 font-josefin">
          {fr
            ? 'Aucune opportunité dans cette catégorie pour le moment. Découvrez les autres catégories ou revenez bientôt !'
            : 'No opportunities in this category right now. Explore another category or check back soon!'}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {filteredOffers.map((item) => {
            const available = Math.max(0, item.PlacesAvailable - item.placesOccupied);
            const isPast = new Date(item.endDate).getTime() < Date.now();
            let availabilityLabel = '';
            if (!isPast) {
              if (available === 0) {
                availabilityLabel = fr ? 'Places complètes' : 'Fully booked';
              } else {
                availabilityLabel = fr
                  ? `${available} place(s) disponible(s)`
                  : `${available} place(s) available`;
              }
            }
            let actionLabel = fr ? 'En savoir plus' : 'Learn more';
            if (isPast) actionLabel = fr ? 'Découvrir' : 'Explore';
            else if (available === 0) actionLabel = fr ? 'Voir les détails' : 'View details';
            const imageSrc = item.mainImage?.asset
              ? urlForImage(item.mainImage.asset).width(700).fit('max').url()
              : null;

            return (
              <motion.article
                key={item._id}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="group flex flex-col sm:flex-row overflow-hidden border border-primary/40 bg-background transition-all duration-300 ease-out motion-safe:hover:-translate-y-1 hover:shadow-lg"
              >
                {imageSrc && (
                  <div className="relative w-full sm:w-[38%] sm:shrink-0 h-48 sm:h-auto sm:min-h-[260px] overflow-hidden bg-primary/5">
                    <HoverFadeEffect
                      compact
                      flushCorners
                      spacedStart
                      containImage
                      link={`/offers/${item.slug.current}`}
                      itemId={item._id}
                      backgroundImage={imageSrc}
                      altImage={item.mainImage.alt || (fr ? item.title : item.titleEn)}
                      className="h-full w-full"
                    >
                      <span className="font-francoisOne text-base text-primary text-center">
                        {fr ? item.title : item.titleEn}
                      </span>
                    </HoverFadeEffect>
                  </div>
                )}
                <div className="flex min-w-0 flex-1 flex-col p-5 md:p-6">
                  <h2 className="font-francoisOne text-primary text-xl md:text-2xl leading-tight mb-3">
                    {fr ? item.title : item.titleEn}
                  </h2>
                  <div className="flex flex-wrap gap-2 mb-3 font-josefin text-xs text-primary">
                    {item.opportunityType && (
                      <span className="rounded-full border border-primary/40 px-3 py-1">
                        {fr
                          ? categories.find((category) => category.value === item.opportunityType)?.fr
                          : categories.find((category) => category.value === item.opportunityType)?.en}
                      </span>
                    )}
                    {item.fundingType && fundingLabels[item.fundingType] && (
                      <span className="rounded-full bg-primary/10 px-3 py-1">
                        {fr ? fundingLabels[item.fundingType].fr : fundingLabels[item.fundingType].en}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 mb-4 font-josefin text-sm text-primary">
                    {item.location && <span>📍 {item.location}</span>}
                    {item.startDate && (
                      <span>
                        {formatDate(item.startDate)}
                        {item.endDate && ` – ${formatDate(item.endDate)}`}
                      </span>
                    )}
                  </div>
                  <p className="font-josefin text-sm md:text-base leading-relaxed mb-5 flex-1">
                    {fr ? item.descriptionFR : item.descriptionEN}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
                    {!isPast && (
                      <span className="font-josefin text-sm text-primary">
                        {availabilityLabel}
                      </span>
                    )}
                    <Link
                      href={`/offers/${item.slug.current}`}
                      className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 font-josefin font-bold text-background transition-opacity hover:opacity-85"
                    >
                      {actionLabel}
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </SectionContainer>
  );
}

export default OffersSection;
