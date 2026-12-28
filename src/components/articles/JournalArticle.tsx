'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { Article } from '../../../types';
import urlForImage from '../../../sanity/lib/image';
import RichTextComponents from '../global/text/RichTextComponent';
import DateFormat from '../global/DateFormat';
import GalleryImage from '../global/images/GalleryImage';
import Partners from '../global/Partners';
import SectionContainer from '../global/SectionContainer';

const journalComponents: React.ComponentProps<typeof PortableText>['components'] = { ...RichTextComponents, marks: { ...RichTextComponents.marks, link: ({ children, value }) => value?.href ? <a href={value.href} target="_blank" rel="noopener noreferrer" className="inline underline text-background">{children}</a> : children }, block: { ...RichTextComponents.block, normal: ({ children }) => <p className="font-josefin text-base leading-[1.75] mb-5 whitespace-pre-line">{children}</p>, h1: ({ children }) => <h2 className="font-josefin font-bold text-2xl bg-apple-light text-forest-dark px-4 py-3 mt-12 mb-5 leading-snug">{children}</h2>, h2: ({ children }) => <h2 className="font-josefin font-bold text-2xl bg-apple-light text-forest-dark px-4 py-3 mt-12 mb-5 leading-snug">{children}</h2>, h3: ({ children }) => <h3 className="font-josefin font-bold text-xl leading-snug mt-8 mb-4 border-b border-apple-light pb-2">{children}</h3>, h4: ({ children }) => <h4 className="font-josefin text-lg font-bold mt-6 mb-3">{children}</h4>, blockquote: ({ children }) => <blockquote className="border-l-4 border-apple-light pl-5 my-8 font-josefin italic text-lg leading-relaxed text-background">{children}</blockquote> } };

function JournalArticle({ article, allArticles }: { article: Article; allArticles: Article[] }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const body = fr ? article.bodyFr : article.bodyEn;
  const related = allArticles.filter(item => item._id !== article._id && item.subjects?.some(subject => article.subjects?.some(own => own.titleEn === subject.titleEn))).slice(0, 3);
  const more = related.length ? related : allArticles.filter(item => item._id !== article._id).slice(0, 3);

  return (
    <div className="bg-primary text-background w-full font-josefin">
    <SectionContainer className="pt-10 pb-20">
      <article>
        <div className="border-y border-background py-3 flex flex-wrap items-center justify-between gap-3 text-background">
          <Link href="/articles" className="font-francoisOne text-2xl hover:underline">← {fr ? 'Le journal' : 'Journal'}</Link>
          <span className="uppercase text-xs tracking-widest">{article.subjects?.map(subject => fr ? subject.titleFr : subject.titleEn).join(' / ')}</span>
        </div>
        <header className="rakonto-editorial-enter max-w-4xl mx-auto text-center py-12 md:py-20">
          <h1 className="font-francoisOne text-4xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tight">{fr ? article.title : article.titleEn}</h1>
          <p className="mt-6 text-lg leading-relaxed max-w-2xl mx-auto">{fr ? article.descriptionFR : article.descriptionEN}</p>
          <div className="mt-8 flex flex-wrap justify-center items-center gap-3 text-sm text-background">
            {article.author?.name && <span className="font-bold">{fr ? 'Par' : 'By'} {article.author.name}</span>}
            <DateFormat date={article.publishedAt} />
          </div>
        </header>
        <div className="rakonto-editorial-enter-later relative aspect-[16/9] max-h-[65vh] max-w-5xl mx-auto overflow-hidden">
          <Image src={urlForImage((article.banner || article.mainImage).asset).width(1800).url()} alt={article.mainImage.alt || article.title} fill sizes="(max-width: 768px) 100vw, 1024px" className="object-cover" priority />
        </div>
        <div className="max-w-[680px] mx-auto py-10 md:py-16 text-base leading-[1.75]">
          {body && <PortableText value={body} components={journalComponents} />}
          {article.url && <a href={article.url} target="_blank" rel="noreferrer" className="text-background underline">{fr ? 'Voir la vidéo' : 'Watch the video'} ↗</a>}
        </div>
        {article.gallery && <GalleryImage data={article.gallery} />}
        {article.partners && <Partners data={article.partners} />}
      </article>
      {more.length > 0 && <section className="rakonto-editorial-reveal mt-16 border-t-2 border-background pt-8">
        <h2 className="font-francoisOne text-4xl mb-8">{fr ? 'À lire aussi' : 'Further reading'}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {more.map(item => <Link key={item._id} href={`/articles/${item.slug.current}`} className="group">
            <div className="relative aspect-[3/2] overflow-hidden"><Image src={urlForImage(item.mainImage.asset).width(700).url()} alt={item.mainImage.alt || item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform" /></div>
            <div className="text-sm mt-3 opacity-70"><DateFormat date={item.publishedAt} /></div>
            <h3 className="font-francoisOne text-2xl mt-2 group-hover:underline">{fr ? item.title : item.titleEn}</h3>
          </Link>)}
        </div>
      </section>}
    </SectionContainer>
    </div>
  );
}

export default JournalArticle;
