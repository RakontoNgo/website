import React from 'react';
import {
  getAllArticles,
  getAllArticlesSlug,
  getOneArticle,
} from '@/lib/queries';
import { Slug } from 'sanity';
import PageContainer from '@/components/global/PageContainer';
import JournalArticle from '@/components/articles/JournalArticle';
import { Metadata } from 'next';
import client from '../../../../../sanity/lib/client';
import { Article } from '../../../../../types';

type Props = {
  params: {
    slug: string;
  };
};

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs: Slug[] = await client.fetch(getAllArticlesSlug);
  const slugRoute = slugs.map((slug) => slug.current);

  return slugRoute.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params: { slug },
}: Props): Promise<Metadata> {
  const article: Article = await client.fetch(getOneArticle, { slug });

  if (article.keywords) {
    return {
      title: article.title,
      description: article.descriptionEN,
      keywords: article.keywords,
    };
  }
  return {
    title: article.title,
    description: article.descriptionEN,
    keywords: '',
  };
}

async function OneArticle({ params: { slug } }: Props) {
  const article: Article = await client.fetch(getOneArticle, { slug });
  const articles: Article[] = await client.fetch(getAllArticles);

  return (
    <PageContainer>
      <JournalArticle article={article} allArticles={articles} />
    </PageContainer>
  );
}

export default OneArticle;
