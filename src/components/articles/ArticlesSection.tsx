'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { Article, ISubject } from '../../../types';
import urlForImage from '../../../sanity/lib/image';
import DateFormat from '../global/DateFormat';
import SectionContainer from '../global/SectionContainer';

interface IProps {
  subjects: ISubject[];
  articles: Article[];
}

function ArticlesSection({ subjects, articles }: IProps) {
  const [theme, setTheme] = useState('');
  const [search, setSearch] = useState('');
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const filtered = [...articles].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).filter(item => (!theme || item.subjects?.some(subject => subject.titleEn === theme)) && (fr ? item.title : item.titleEn).toLowerCase().includes(search.toLowerCase()));
  const featured = !theme && !search ? filtered[0] : undefined;
  const remaining = featured ? filtered.slice(1) : filtered;

  return (
    <div className="bg-primary text-background w-full">
    <SectionContainer className="w-full pt-12 pb-20 font-josefin">
      <header className="rakonto-editorial-enter border-y-2 border-background py-8 md:py-12 text-background">
        <p className="uppercase tracking-[0.25em] text-xs font-bold">Rakonto / {fr ? 'Éditorial' : 'Editorial'}</p>
        <h1 className="font-francoisOne text-[clamp(4rem,13vw,11rem)] leading-none tracking-tight">{fr ? 'Le journal' : 'Journal'}</h1>
        <p className="mt-4 text-base max-w-2xl">{fr ? 'Réflexions, récits et regards sur un monde en transformation.' : 'Reflections, stories and perspectives on a changing world.'}</p>
      </header>
      {featured && (
        <Link href={`/articles/${featured.slug.current}`} className="rakonto-editorial-enter-later group grid md:grid-cols-2 gap-6 md:gap-12 items-center py-10 border-b border-background/30">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={urlForImage(featured.mainImage.asset).width(1200).url()} alt={featured.mainImage.alt || featured.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-background font-bold mb-4">{fr ? 'À la une' : 'Latest story'}</p>
            <div className="text-sm opacity-70"><DateFormat date={featured.publishedAt} /></div>
            <h2 className="font-francoisOne text-3xl md:text-5xl leading-tight mt-3 group-hover:underline">{fr ? featured.title : featured.titleEn}</h2>
            <p className="mt-4 text-base leading-relaxed">{fr ? featured.descriptionFR : featured.descriptionEN}</p>
            <p className="mt-5 text-background font-bold">{fr ? 'Lire l’article' : 'Read the story'} →</p>
          </div>
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-b border-background/30">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setTheme('')} aria-pressed={!theme} className={`border px-3 py-2 text-sm transition-colors ${!theme ? 'bg-[#febe10] border-[#febe10] text-forest-dark font-bold' : 'border-background/50 hover:bg-background/15'}`}>{fr ? 'Tout' : 'All'}</button>
          {subjects.filter(subject => articles.some(article => article.subjects?.some(item => item.titleEn === subject.titleEn))).map(subject => (
            <button key={subject.titleEn} type="button" onClick={() => setTheme(subject.titleEn)} aria-pressed={theme === subject.titleEn} className={`border px-3 py-2 text-sm transition-colors ${theme === subject.titleEn ? 'bg-[#febe10] border-[#febe10] text-forest-dark font-bold' : 'border-background/50 hover:bg-background/15'}`}>{fr ? subject.titleFr : subject.titleEn}</button>
          ))}
        </div>
        <input type="search" aria-label={fr ? 'Rechercher' : 'Search'} placeholder={fr ? 'Rechercher…' : 'Search…'} value={search} onChange={event => setSearch(event.target.value)} className="bg-transparent border border-background/50 px-3 py-2 text-sm placeholder:text-background/70" />
      </div>
      <div className="divide-y divide-background/20">
        {remaining.map(item => (
          <Link key={item._id} href={`/articles/${item.slug.current}`} className="rakonto-editorial-reveal group grid grid-cols-[1fr_100px] md:grid-cols-[140px_1fr_220px] gap-4 md:gap-8 items-center py-7">
            <div className="hidden md:block text-sm opacity-70"><DateFormat date={item.publishedAt} /></div>
            <div>
              <p className="text-xs uppercase tracking-wider text-background">{item.subjects?.map(subject => fr ? subject.titleFr : subject.titleEn).join(' / ')}</p>
              <h2 className="font-francoisOne text-2xl md:text-3xl leading-tight mt-2 group-hover:underline">{fr ? item.title : item.titleEn}</h2>
              <p className="hidden md:block mt-2 opacity-75 line-clamp-2">{fr ? item.descriptionFR : item.descriptionEN}</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden"><Image src={urlForImage(item.mainImage.asset).width(500).url()} alt={item.mainImage.alt || item.title} fill sizes="220px" className="object-cover transition-transform duration-300 group-hover:scale-105" /></div>
          </Link>
        ))}
      </div>
      {!filtered.length && <p className="py-10">{fr ? 'Aucun article trouvé.' : 'No stories found.'}</p>}
    </SectionContainer>
    </div>
  );
}

export default ArticlesSection;
