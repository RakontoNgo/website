'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IOffer } from '../../../types';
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
  const searchParams = useSearchParams();
  const [offersFilter, setOffersFilter] = useState('futurOffers');

  useEffect(() => {
    if (searchParams.get('slug') === 'artisticGrant') {
      setOffersFilter('Artistic Offers');
    }
  }, [searchParams]);

  let visibleOffers = offers;
  if (offersFilter === 'pastOffers') visibleOffers = pastOffers;
  if (offersFilter === 'futurOffers') visibleOffers = futurOffers;
  if (offersFilter === 'Artistic Offers') visibleOffers = artisticGrant;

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
    <SectionContainer className="w-full pt-16 pb-20">
      <header className="mb-10">
        <p className="font-josefin uppercase tracking-widest text-primary mb-4">Rakonto</p>
        <h1 className="font-francoisOne uppercase text-4xl md:text-6xl text-primary mb-5">
          {fr ? 'Opportunités' : 'Opportunities'}
        </h1>
        <p className="font-josefin text-lg md:text-xl max-w-3xl leading-relaxed">
          {fr
            ? 'Découvrez nos échanges internationaux, formations, résidences et autres occasions de créer et d’apprendre ensemble.'
            : 'Explore our international exchanges, training courses, residencies and other ways to create and learn together.'}
        </p>
      </header>

      <OffersFilter
        offersFilter={offersFilter}
        setOffersFilter={setOffersFilter}
        futurOffersLength={futurOffers.length}
        pastOffersLength={pastOffers.length}
        offersLength={offers.length}
        artisticGrantLenght={artisticGrant.length}
      />

      {visibleOffers.length === 0 ? (
        <div className="rounded-xl border border-primary/30 p-8 font-josefin">
          {fr
            ? 'Aucune opportunité dans cette catégorie pour le moment. Découvrez les autres catégories ou revenez bientôt !'
            : 'No opportunities in this category right now. Explore another category or check back soon!'}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {visibleOffers.map((item) => {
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
              <article
                key={item._id}
                className="group flex flex-col sm:flex-row overflow-hidden rounded-xl border border-primary/40 bg-background transition-shadow duration-300 hover:shadow-lg"
              >
                {imageSrc && (
                  <div className="relative w-full sm:w-[38%] sm:shrink-0 h-48 sm:h-auto sm:min-h-[260px] overflow-hidden bg-primary/5">
                    <Image
                      src={imageSrc}
                      alt={item.mainImage.alt || (fr ? item.title : item.titleEn)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 38vw, 20vw"
                      className="object-contain p-2 transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
                    />
                  </div>
                )}
                <div className="flex min-w-0 flex-1 flex-col p-5 md:p-6">
                  <h2 className="font-francoisOne text-primary text-xl md:text-2xl leading-tight mb-3">
                    {fr ? item.title : item.titleEn}
                  </h2>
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
              </article>
            );
          })}
        </div>
      )}
    </SectionContainer>
  );
}

export default OffersSection;
