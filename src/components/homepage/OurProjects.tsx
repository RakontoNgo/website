'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useProjectSelectedSubjectFromStore } from '@/store/projectSubjectSelected';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IHomeOurProjectSection, IProject, Subject } from '../../../types';
import urlForImage from '../../../sanity/lib/image';
import EditorialHover from '../animated/EditorialHover';
import H1 from '../global/text/H1';
import LinkButton from '../global/buttons/LinkButton';
import BasicText from '../global/text/BasicText';
import SectionContainer from '../global/SectionContainer';

interface IProps {
  data: IHomeOurProjectSection;
  projectsSubjects: Subject[];
  projects: IProject[];
}

function OurProjects({ data, projectsSubjects, projects }: IProps) {
  const { setProjectSelectedSubject } = useProjectSelectedSubjectFromStore();
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const router = useRouter();
  const fr = selectedLanguage === 'Fr';
  const [active, setActive] = useState<string | null>(null);

  return (
    <SectionContainer className="py-12 md:py-20">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <H1 contentEn={data.titleEn} contentFr={data.titleFr} />
        <LinkButton textEn={data.callToAction.nameEn} textFr={data.callToAction.nameFr} link={data.callToAction.link} />
      </div>
      <BasicText className="mt-5 max-w-3xl" contentEn={data.textEn} contentFr={data.textFr} />
      <div className="mt-8 grid gap-8 md:grid-cols-5 md:gap-10">
        {projects.slice(0, 3).map((item, index) => (
          <Link key={item._id} href={`/projects/${item.slug.current}`} onMouseEnter={() => setActive(item._id)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(item._id)} onBlur={() => setActive(null)} className={`group block ${index === 0 ? 'md:col-span-3 md:row-span-2' : 'md:col-span-2'} ${index === 1 ? 'md:mt-12' : ''}`}>
            {item.mainImage?.asset && (
              <div className={`relative overflow-hidden bg-primary/5 ${index === 0 ? 'aspect-[4/5]' : 'aspect-video'}`}>
                <Image src={urlForImage(item.mainImage.asset).width(1200).url()} alt={item.mainImage.alt || item.title} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-125" />
                <EditorialHover active={active === item._id} title={fr ? item.title : item.titleEn} />
              </div>
            )}
            <div className="mt-3 flex flex-wrap gap-2 text-xs uppercase tracking-wider text-primary">
              {item.subjects?.slice(0, 2).map(subject => <span key={subject._id}>{fr ? subject.titleFr : subject.titleEn}</span>)}
            </div>
            <h2 className={`mt-2 font-francoisOne leading-tight text-primary ${index === 0 ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>{fr ? item.title : item.titleEn} <span aria-hidden="true">↗</span></h2>
            {index === 0 && <p className="mt-2 line-clamp-3 font-josefin text-textColor">{fr ? item.descriptionFR : item.descriptionEN}</p>}
          </Link>
        ))}
      </div>
      <div className="mt-10 border-t border-primary/30 pt-6">
        <p className="mb-4 font-josefin font-bold text-primary">{fr ? 'Explorer par thématique' : 'Explore by subject'}</p>
        <ul className="flex flex-wrap gap-2">
          {projectsSubjects.map(item => (
            <li key={item._id}>
              <button type="button" className="border border-primary px-3 py-2 font-josefin text-sm text-primary transition-colors hover:bg-primary hover:text-background" onClick={() => { setProjectSelectedSubject(item.titleFr); router.push('/projects'); }}>
                {fr ? item.titleFr : item.titleEn}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </SectionContainer>
  );
}

export default OurProjects;
