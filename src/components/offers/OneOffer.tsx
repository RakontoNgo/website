'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IOffer } from '../../../types';
import urlForImage from '../../../sanity/lib/image';
import DateFormat from '../global/DateFormat';
import Body from '../articles/Body';
import Files from '../projects/Files';

function OneOffer({ offer, link }: { offer: IOffer; link: string }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const available = typeof offer.PlacesAvailable === 'number' ? Math.max(0, offer.PlacesAvailable - (offer.placesOccupied || 0)) : undefined;
  const past = Boolean(offer.endDate && offer.endDate.slice(0, 10) < new Date().toISOString().slice(0, 10));
  const closed = past || available === 0;
  return (
    <article className="pt-20 pb-16 font-josefin">
      <Link href="/offers" className="inline-block mb-6 text-sm text-primary hover:underline">← {fr ? 'Toutes les opportunités' : 'All opportunities'}</Link>
      <h1 className="max-w-4xl font-francoisOne text-3xl md:text-4xl xl:text-5xl leading-tight text-primary mb-8">{fr ? offer.title : offer.titleEn}</h1>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
        <aside className="lg:order-2 lg:sticky lg:top-24">
          {offer.mainImage?.asset && <Image src={urlForImage(offer.mainImage.asset).width(1200).url()} width={1200} height={1144} sizes="(min-width: 1024px) 40vw, 100vw" alt={offer.mainImage.alt || (fr ? offer.title : offer.titleEn)} className="w-full h-auto object-contain mb-5" />}
          <div className="bg-primary text-background p-5 md:p-7">
            <h2 className="font-francoisOne text-2xl mb-5">{fr ? 'Infos pratiques' : 'Practical information'}</h2>
            <dl className="space-y-3 text-sm md:text-base">
              {offer.location && <div><dt className="font-bold text-tertiary">{fr ? 'Lieu' : 'Location'}</dt><dd>{offer.location}</dd></div>}
              {offer.startDate && <div><dt className="font-bold text-tertiary">Dates</dt><dd><DateFormat date={offer.startDate} />{offer.endDate && <> – <DateFormat date={offer.endDate} /></>}</dd></div>}
              {!past && available !== undefined && <div><dt className="font-bold text-tertiary">{fr ? 'Places disponibles' : 'Available places'}</dt><dd>{available}</dd></div>}
            </dl>
            {closed ? <p className="mt-6 border-t border-background/40 pt-4 font-bold">{fr ? 'Les inscriptions sont closes' : 'Registration closed'}</p> : <Link href={offer.googleFormLink || link} target={offer.googleFormLink ? '_blank' : undefined} rel={offer.googleFormLink ? 'noopener noreferrer' : undefined} className="mt-6 flex justify-center bg-tertiary text-primary px-5 py-3 font-bold hover:bg-background transition-colors">{fr ? 'Postuler' : 'Apply'} ↗</Link>}
          </div>
        </aside>
        <div className="min-w-0 lg:order-1">
          <p className="text-base leading-relaxed whitespace-pre-line mb-8">{fr ? offer.descriptionFR : offer.descriptionEN}</p>
          <section className="border-t border-primary/25 pt-6 rakonto-offer-body">
            <h2 className="font-francoisOne text-2xl text-primary">{fr ? 'À propos du projet' : 'About the project'}</h2>
            <Body blockEn={offer.bodyEn} blockFr={offer.bodyFr} />
          </section>
          {offer.files && offer.files.length > 0 && <section className="mt-8 border-t border-primary/25 pt-6"><h2 className="font-francoisOne text-2xl text-primary mb-4">{fr ? 'Documents utiles' : 'Useful documents'}</h2><Files files={offer.files} /><p className="mt-3 text-sm">{fr ? 'Merci de lire ces documents attentivement.' : 'Please read these documents carefully.'}</p></section>}
        </div>
      </div>
    </article>
  );
}

export default OneOffer;
