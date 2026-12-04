'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { Article, IHomeOurLastestArticlesSection } from '../../../types';
import urlForImage from '../../../sanity/lib/image';
import EditorialHover from '../animated/EditorialHover';
import H1 from '../global/text/H1';
import LinkButton from '../global/buttons/LinkButton';
import DateFormat from '../global/DateFormat';
import SectionContainer from '../global/SectionContainer';

interface IProps {
  data: IHomeOurLastestArticlesSection;
  articles: Article[];
}

function LastestArticles({ data, articles }: IProps) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const [active, setActive] = useState<string | null>(null);
  const selectedIds = data.featuredArticles?.map(item => item._ref) || [];
  const ordered = [...articles].sort((a, b) => {
    const rank = (id: string) => selectedIds.includes(id) ? selectedIds.indexOf(id) : selectedIds.length;
    return rank(a._id) - rank(b._id);
  });

  const [featured, ...others] = ordered.slice(0, 4);

  return (
    <SectionContainer className="py-12 md:py-20 bg-apple-light/50">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <H1 contentEn={data.titleEn} contentFr={data.titleFr} />
        <LinkButton textEn={data.callToAction.nameEn} textFr={data.callToAction.nameFr} link={data.callToAction.link} />
      </div>
      {featured && (
        <div className="mt-8 grid gap-8 md:grid-cols-5 md:gap-12">
          <Link href={`/articles/${featured.slug.current}`} onMouseEnter={() => setActive(featured._id)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(featured._id)} onBlur={() => setActive(null)} className="group block md:col-span-3">
            {featured.mainImage?.asset && (
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={urlForImage(featured.mainImage.asset).width(1200).url()} alt={featured.mainImage.alt || featured.title} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-125" />
                <EditorialHover active={active === featured._id} title={fr ? featured.title : featured.titleEn} />
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-3 font-josefin text-xs uppercase tracking-wider text-primary">
              {featured.subjects?.slice(0, 2).map(subject => <span key={subject._id}>{fr ? subject.titleFr : subject.titleEn}</span>)}
              <DateFormat date={featured.publishedAt} />
            </div>
            <h2 className="mt-3 font-francoisOne text-3xl leading-tight text-primary md:text-4xl">{fr ? featured.title : featured.titleEn}</h2>
            <p className="mt-3 line-clamp-3 font-josefin text-textColor">{fr ? featured.descriptionFR : featured.descriptionEN}</p>
            <span className="mt-4 inline-block border-b border-primary font-josefin font-bold text-primary">{fr ? "Lire l’article" : 'Read article'} ↗</span>
          </Link>
          <div className="md:col-span-2">
            {others.map(item => (
              <Link key={item._id} href={`/articles/${item.slug.current}`} className="group block border-t border-primary/40 py-6 last:border-b">
                <div className="flex items-start gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="font-josefin text-xs uppercase tracking-wider text-primary"><DateFormat date={item.publishedAt} /></div>
                    <h2 className="mt-2 font-francoisOne text-xl leading-tight text-primary group-hover:underline md:text-2xl">{fr ? item.title : item.titleEn} ↗</h2>
                  </div>
                  {item.mainImage?.asset && (
                    <div className="relative aspect-square w-20 shrink-0 overflow-hidden md:w-24">
                      <Image src={urlForImage(item.mainImage.asset).width(300).url()} alt={item.mainImage.alt || item.title} fill sizes="96px" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </SectionContainer>
  );
}

export default LastestArticles;
