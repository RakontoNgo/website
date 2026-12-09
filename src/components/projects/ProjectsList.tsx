'use client';

import React, { useEffect, useState } from 'react';
import handleAnimate from '@/utils/handleAnimate';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { useProjectSelectedSubjectFromStore } from '@/store/projectSubjectSelected';
import SideBar from './SideBar';
import { IProject, IProjectCategories, IYear, Subject } from '../../../types';
import ProjectCard from './ProjectCard';
import SectionContainer from '../global/SectionContainer';

interface IProps {
  projectCategories: IProjectCategories[];
  subjects: Subject[];
  years: IYear[];
  projects: IProject[];
}

function ProjectsList({
  projectCategories,
  subjects,
  years,
  projects,
}: IProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAnimate, setIsAnimate] = useState(false);
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const [projectsList, setProjectList] = useState(projects);
  const [categorySelected, setCategorySelected] = useState<string | null>(null);
  const [yearSelected, setYearSelected] = useState<number | null>(null);
  const { projectSelectedSuject } = useProjectSelectedSubjectFromStore();

  useEffect(() => {
    handleAnimate(setIsAnimate);
    // The filters must intersect, rather than each replacing the previous result.
    const filteredData = projects.filter((item) => {
      if (categorySelected && !item.categories?.some(
        (category) => category.titleFr === categorySelected
      )) return false;
      if (yearSelected && item.projectYear?.year !== yearSelected) return false;
      if (projectSelectedSuject && !item.subjects?.some(
        (subject) => subject.titleFr === projectSelectedSuject
      )) return false;
      return true;
    });
    setProjectList(filteredData);
  }, [categorySelected, projectSelectedSuject, yearSelected, projects]);

  const [period, setPeriod] = useState('all');
  const filteredData = projectsList.filter((item) => {
    const title = selectedLanguage === 'Fr' ? item.title : item.titleEn;
    if (!(title || '').toLowerCase().includes(searchTerm.trim().toLowerCase())) return false;
    if (period === 'all') return true;
    const end = item.endDate ? new Date(item.endDate).getTime() : NaN;
    if (Number.isNaN(end)) return false;
    return period === 'ongoing' ? end >= Date.now() : end < Date.now();
  });

  return (
    <SectionContainer className="w-full pt-16 md:pt-20 pb-12 md:pb-20 font-josefin">
      <header className="rakonto-editorial-enter mb-10">
        <p className="uppercase tracking-widest text-primary mb-4">Rakonto</p>
        <h1 className="font-francoisOne uppercase text-4xl md:text-5xl xl:text-6xl leading-[1.08] text-primary mb-5">
          {selectedLanguage === 'Fr' ? 'Projets' : 'Projects'}
        </h1>
        <p className="text-lg md:text-xl max-w-3xl">
          {selectedLanguage === 'Fr'
            ? 'Découvrez les projets artistiques, éducatifs et collectifs que nous développons avec nos partenaires.'
            : 'Explore the artistic, educational and collective projects we develop with our partners.'}
        </p>
      </header>
      <div className="flex flex-wrap gap-2 mb-8">
        {[
          { value: 'all', fr: 'Tous les projets', en: 'All projects' },
          { value: 'ongoing', fr: 'En cours', en: 'Ongoing' },
          { value: 'completed', fr: 'Terminés', en: 'Completed' },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={period === option.value}
            onClick={() => setPeriod(option.value)}
            className={`rounded-full border border-primary px-4 py-2 text-sm transition-colors ${
              period === option.value
                ? 'bg-primary text-background'
                : 'text-primary hover:bg-primary/10'
            }`}
          >
            {selectedLanguage === 'Fr' ? option.fr : option.en}
          </button>
        ))}
      </div>
      <div className="flex flex-col lg:flex-row">
        <SideBar
          setIsAnimate={setIsAnimate}
          setCategorySelected={setCategorySelected}
          searchTerm={searchTerm}
          categorySelected={categorySelected}
          yearSelected={yearSelected}
          setSearchTerm={setSearchTerm}
          projectCategories={projectCategories}
          subjects={subjects}
          setYearSelected={setYearSelected}
          years={years}
        />
        {isAnimate && (
          <div className="w-full animate-fadeIn lg:w-10/12 ">
            {filteredData.length === 0 ? (
              <p className="mt-5 text-xl">{selectedLanguage === 'Fr' ? 'Aucun projet ne correspond à ces filtres.' : 'No projects match these filters.'}</p>
            ) : (
              <ul className=" grid grid-cols-1 md:grid-cols-2 items-start gap-6 md:gap-8 mt-6 mb-10">
                {filteredData.map((item) => (
                  <li key={item._id} className="w-full rakonto-editorial-reveal">
                    <ProjectCard item={item} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </SectionContainer>
  );
}

export default ProjectsList;
