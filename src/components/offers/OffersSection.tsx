/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable arrow-body-style */
/* eslint-disable no-restricted-syntax */

'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';

import { useSearchParams } from 'next/navigation';
import { IOffer } from '../../../types';
import SectionContainer from '../global/SectionContainer';

import urlForImage from '../../../sanity/lib/image';
import H2 from '../global/text/H2';
import BasicText from '../global/text/BasicText';
import LinkButton from '../global/buttons/LinkButton';
import OffersFilter from './OffersFilter';
import OffersIndicator from './OffersIndicator';

interface IProps {
  offers: IOffer[];
  futurOffers: IOffer[];
  pastOffers: IOffer[];
  artisticGrant: IOffer[];
}

function OffersSection({
  offers,
  futurOffers,
  pastOffers,
  artisticGrant,
}: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const [currentVisibleOfferId, setCurrentVisibleOfferId] = useState<
    string | null
  >(offers[0]._id);
  const searchParams = useSearchParams();

  const [offersFilter, setOffersFilter] = useState('futurOffers');
  const [offersArray, setOffersArray] = useState<IOffer[]>(offers);

  useEffect(() => {
    const query = `${searchParams}`;

    if (query === 'slug=artisticGrant') {
      setOffersFilter('Artistic Offers');
    }
  }, []);

  useEffect(() => {
    if (offersFilter === 'pastOffers') {
      setOffersArray(pastOffers);
    } else if (offersFilter === 'futurOffers') {
      setOffersArray(futurOffers);
    } else if (offersFilter === 'Artistic Offers') {
      setOffersArray(artisticGrant);
    } else {
      setOffersArray(offers);
    }
  }, [offersFilter]);

  function isElementInViewport(el: HTMLElement | null) {
    if (!el) return false;

    const rect = el.getBoundingClientRect();

    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <=
        (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  const handleScroll = () => {
    for (const item of offers) {
      const element = document.getElementById(item._id);

      if (element && isElementInViewport(element)) {
        setCurrentVisibleOfferId(item._id);
        break; // Sortir de la boucle dès qu'une offre est trouvée
      }
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [offers]);

  const ItemArrayPosition = (index: number) => {
    if (index + 1 >= 10 && index + 1 <= 99) {
      return `${index + 1} - `;
    }
    return `0${index + 1} - `;
  };

  return (
    <SectionContainer className=" w-full  pt-16">
      <div className="w-full mb-10">
        <p className="font-josefin uppercase tracking-widest text-primary mb-4">Rakonto</p>
        <h1 className="font-francoisOne uppercase text-4xl md:text-6xl text-primary mb-5">
          {selectedLanguage === 'Fr' ? 'Opportunités' : 'Opportunities'}
        </h1>
        <p className="font-josefin text-lg md:text-xl max-w-3xl leading-relaxed">
          {selectedLanguage === 'Fr'
            ? 'Découvrez nos échanges internationaux, formations, résidences et autres occasions de créer et d’apprendre ensemble.'
            : 'Explore our international exchanges, training courses, residencies and other ways to create and learn together.'}
        </p>
      </div>
      <OffersFilter
        offersFilter={offersFilter}
        setOffersFilter={setOffersFilter}
        futurOffersLength={futurOffers.length}
        pastOffersLength={pastOffers.length}
        offersLength={offers.length}
        artisticGrantLenght={artisticGrant.length}
      />
      <OffersIndicator
        offersArray={offersArray}
        currentVisibleOfferId={currentVisibleOfferId}
      />
      {futurOffers.length === 0 && (
        <p className="mt-20 lg:mt-5 font-josefin">
          {selectedLanguage === 'Fr'
            ? `Vous ne trouverez ci-dessous que les offres passées. De nouvelles offres seront bientôt disponibles....`
            : 'Below you will find only past offers. New offers will be available soon....'}
        </p>
      )}
      {offersArray.map((item, index) => (
        <div
          className="flex flex-col mb-10 lg:flex-row w-full min-h-[60vh] mt-10 lg:mt-5"
          key={item._id}
          id={item._id}
        >
          {' '}
          <div className="lg:w-[45%]">
            <Image
              src={urlForImage(item.mainImage.asset).url()}
              width={1200}
              height={300}
              alt={item.mainImage.alt ? item.mainImage.alt : 'unkown image'}
            />
          </div>
          <div className="mt-10 lg:px-10 lg:w-[55%]">
            <div className="flex items-center">
              <H2
                className="mr-2"
                contentEn={ItemArrayPosition(index)}
                contentFr={ItemArrayPosition(index)}
              />
              <H2
                className="flex"
                contentEn={item.titleEn}
                contentFr={item.title}
              />
            </div>
            <BasicText
              className="mt-2"
              contentEn={item.descriptionEN}
              contentFr={item.descriptionFR}
            />
            <div className="mt-2 flex items-center text-quaternary">
              <BasicText
                contentEn={`${
                  item.PlacesAvailable - item.placesOccupied === 0 ? '' : ''
                }"Place Available"`}
                contentFr="Place disponible"
              />
              <BasicText
                className="ml-2"
                contentEn={JSON.stringify(
                  item.PlacesAvailable - item.placesOccupied
                )}
                contentFr={JSON.stringify(
                  item.PlacesAvailable - item.placesOccupied
                )}
              />
            </div>

            <LinkButton
              className="mt-10 lg:w-6/12"
              textEn={`${
                item.PlacesAvailable - item.placesOccupied === 0
                  ? 'Registration closed'
                  : 'Apply'
              }`}
              textFr={`${
                item.PlacesAvailable - item.placesOccupied === 0
                  ? `Les inscriptions sont closes`
                  : 'Postuler'
              }`}
              link={`${`/offers/${item.slug.current}`}`}
            />
          </div>
        </div>
      ))}
    </SectionContainer>
  );
}

export default OffersSection;
