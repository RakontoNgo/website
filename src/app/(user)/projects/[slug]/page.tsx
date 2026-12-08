import { Slug } from 'sanity';
import { getOneProject, getProjects, getProjectsSlug } from '@/lib/queries';
import SectionContainer from '@/components/global/SectionContainer';
import { Metadata } from 'next';
import PageContainer from '@/components/global/PageContainer';
import ProjectContent from '@/components/projects/ProjectContent';
import { IProject } from '../../../../../types';
import client from '../../../../../sanity/lib/client';

export const revalidate = 60;

type Props = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const slugs: Slug[] = await client.fetch(getProjectsSlug);
  const slugRoute = slugs.map((slug) => slug.current);

  return slugRoute.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params: { slug },
}: Props): Promise<Metadata> {
  const project: IProject = await client.fetch(getOneProject, { slug });

  if (project.keywords) {
    return {
      title: project.title,
      description: project.descriptionEN,
      keywords: project.keywords,
    };
  }
  return {
    title: project.title,
    description: project.descriptionEN,
    keywords: '',
  };
}

async function page({ params: { slug } }: Props) {
  const project: IProject = await client.fetch(getOneProject, { slug });
  const allProjects: IProject[] = await client.fetch(getProjects);

  return (
    <PageContainer>
      <SectionContainer>
        <ProjectContent project={project} allProjects={allProjects} />
      </SectionContainer>
    </PageContainer>
  );
}

export default page;
