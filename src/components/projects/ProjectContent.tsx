'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useSelectedLanguagesFromStore } from '@/store/selectedLanguages.slice';
import { IProject } from '../../../types';
import urlForImage from '../../../sanity/lib/image';
import ProjectSection from './ProjectSection';
import Partners from './Partners';
import Files from './Files';
import ExternalesLinks from './ExternalesLinks';
import Video from '../videos/Video';
import VideoModal from '../videos/VideoModal';

export default function ProjectContent({ project, allProjects = [] }: { project: IProject; allProjects?: IProject[] }) {
  const { selectedLanguage } = useSelectedLanguagesFromStore();
  const fr = selectedLanguage === 'Fr';
  const [modal, setModal] = useState({ isOpen: false, url: '' });
  const sections = project.content || [];
  const resources = !!(project.files?.length || project.externalsLinks?.length);
  const index = allProjects.findIndex(p => p._id === project._id);
  const next = index >= 0 ? allProjects[index + 1] || allProjects.find(p => p._id !== project._id) : undefined;
  const cover = project.banner || project.mainImage;
  const title = fr ? project.title : project.titleEn;
  const label = (en: string, french: string) => fr ? french : en;
  return (
    <article className="pb-16 md:pb-24">
      {modal.isOpen && <VideoModal isModalOpen={modal} setIsModalOpen={setModal}/>}
      <header className="rakonto-editorial-enter pt-8 md:pt-14 pb-8 md:pb-12">
        <Link href="/projects" className="text-sm text-primary hover:underline">← {label('All projects','Tous les projets')}</Link>
        <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase tracking-widest text-primary font-bold">
          {project.projectYear?.year && <span>{project.projectYear.year}</span>}
          {project.categories?.map(c => <span key={c._id}>{fr ? c.titleFr : c.titleEn}</span>)}
        </div>
        <h1 className="mt-4 w-full font-francoisOne text-primary text-[clamp(2.8rem,7vw,7rem)] leading-[0.98] tracking-tight">{title}</h1>
        <p className="mt-6 w-full text-base md:text-lg leading-relaxed whitespace-pre-line">{fr ? project.descriptionFR : project.descriptionEN}</p>
      </header>
      {project.url ? <Video url={project.url} setIsModalOpen={setModal} className="w-full aspect-video" /> : (
        <div className="rakonto-editorial-enter-later relative w-full aspect-[4/3] md:aspect-[16/8] overflow-hidden">
          <Image src={urlForImage(cover.asset).url()} alt={cover.alt || title} fill priority sizes="100vw" className="object-cover"/>
        </div>
      )}
      {(sections.length > 0 || resources || !!project.partners?.length) && (
        <nav aria-label={label('On this page','Sur cette page')} className="sticky top-16 z-30 mt-5 bg-primary text-white px-4 md:px-6 py-3 flex items-center gap-3 overflow-x-auto whitespace-nowrap text-sm shadow-sm">
          <span className="shrink-0 text-xs font-bold mr-2">{label('Jump to:', 'Aller à :')}</span>
          {sections.map((s,i) => <a key={s._key} href={`#${s._key}`} className="shrink-0 border border-white/50 px-3 py-2 hover:bg-background hover:text-primary transition-colors"><span className="opacity-60 mr-2">{String(i+1).padStart(2,'0')}</span>{fr?s.title:s.titleEn}</a>)}
          {resources && <a href="#project-resources" className="shrink-0 border border-white/50 px-3 py-2 hover:bg-background hover:text-primary transition-colors">{label('Resources','Ressources')}</a>}
          {!!project.partners?.length && <a href="#project-partners" className="shrink-0 border border-white/50 px-3 py-2 hover:bg-background hover:text-primary transition-colors">{label('Partners','Partenaires')}</a>}
        </nav>
      )}
      <div className="mt-14 md:mt-20 space-y-16 md:space-y-24">
        {sections.map((item,i) => <section key={item._key} id={item._key} className="rakonto-editorial-reveal scroll-mt-36"><ProjectSection item={item} index={i}/></section>)}
      </div>
      {resources && <section id="project-resources" className="rakonto-editorial-reveal mt-16 md:mt-24 scroll-mt-36 border-t border-primary/25 pt-10">
        <h2 className="font-francoisOne text-primary text-3xl md:text-5xl mb-8">{label('Go further','Pour aller plus loin')}</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {!!project.files?.length && <div className="border border-primary/25 p-6"><h3 className="font-bold text-primary mb-4">{label('Documents','Documents')}</h3><Files files={project.files}/></div>}
          {!!project.externalsLinks?.length && <div className="border border-primary/25 p-6"><h3 className="font-bold text-primary mb-4">{label('External links','Liens externes')}</h3><ExternalesLinks links={project.externalsLinks}/></div>}
        </div>
      </section>}
      {!!project.partners?.length && <section id="project-partners" className="rakonto-editorial-reveal mt-16 scroll-mt-36 border-t border-primary/25 pt-10"><h2 className="font-francoisOne text-primary text-3xl">{label('Our partners','Nos partenaires')}</h2><Partners partners={project.partners}/></section>}
      {!!project.subjects?.length && <div className="mt-12 flex flex-wrap gap-2">{project.subjects.map(s => <span key={s._id} className="border border-primary/25 px-3 py-1 text-xs text-primary">{fr?s.titleFr:s.titleEn}</span>)}</div>}
      {next && <Link href={`/projects/${next.slug.current}`} className="group mt-16 grid md:grid-cols-2 bg-apple-light text-forest-dark overflow-hidden">
        <div className="p-8 md:p-12 flex flex-col justify-center gap-4"><span className="text-xs uppercase tracking-widest">{label('Discover another project','Découvrir un autre projet')}</span><h2 className="font-francoisOne text-3xl md:text-5xl">{fr?next.title:next.titleEn}</h2><span className="text-3xl group-hover:translate-x-2 transition-transform">↗</span></div>
        <div className="relative aspect-[16/10] overflow-hidden"><Image src={urlForImage(next.mainImage.asset).url()} alt={next.mainImage.alt || (fr?next.title:next.titleEn)} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105"/></div>
      </Link>}
    </article>
  );
}
