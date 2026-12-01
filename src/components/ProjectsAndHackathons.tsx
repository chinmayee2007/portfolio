import { useEffect, useState } from 'react';
import { ArrowUpRight, FlaskConical, Github, GraduationCap, Trophy, X } from 'lucide-react';
import { PORTFOLIO_PROFILE, type ProjectItem } from '../data/portfolioData';

type FilterType = 'All' | 'Web' | 'Hackathon';

export default function ProjectsAndHackathons() {
  const [filter, setFilter] = useState<FilterType>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const { projects, hackathon } = PORTFOLIO_PROFILE;

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.addEventListener('keydown', handleKey);
    }
    return () => document.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  return (
    <>
      {/* PROJECTS SECTION */}
      <section id="projects" aria-label="Projects" className="py-20 md:py-28 bg-[#F0ECE4]">
        <div className="max-w-[1140px] mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#96805E] mb-3">
                Selected Work
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#292722] text-balance">
                Projects &amp; <span className="italic font-normal text-[#96805E]">Builds</span>
              </h2>
            </div>

            {/* Interactive Filter Controls */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 p-1 bg-[#E5DED3]/70 rounded-lg self-start md:self-auto"
            >
              {(['All', 'Web', 'Hackathon'] as FilterType[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab
                      ? 'bg-white text-[#292722]'
                      : 'text-[#6A6358] hover:text-[#292722]'
                  }`}
                >
                  {tab === 'All' ? 'All Projects' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {filteredProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={project.id}
                  className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E5DED3] rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Visual Preview Pane */}
                  <div
                    className={`lg:col-span-5 p-8 sm:p-10 flex items-center justify-center ${
                      project.themeVariant === 'scholar'
                        ? 'bg-gradient-to-br from-[#EDE8E0] to-[#DDD5C5]'
                        : 'bg-gradient-to-br from-[#E7E2EE] to-[#D6CEE4]'
                    } ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="w-full max-w-[300px] bg-white rounded-xl border border-[#E5DED3] overflow-hidden">
                      <div className="flex items-center gap-1.5 px-3.5 py-2.5 bg-[#F0ECE4] border-b border-[#E5DED3]">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#E06C65]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#E5B567]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#6AA86D]" />
                        <span className="ml-2 font-mono text-[11px] text-[#6A6358] truncate">
                          {project.browserUrl}
                        </span>
                      </div>
                      <div className="px-6 py-8 flex flex-col items-center text-center">
                        {project.themeVariant === 'scholar' ? (
                          <GraduationCap className="w-9 h-9 text-[#96805E] mb-3" />
                        ) : (
                          <FlaskConical className="w-9 h-9 text-[#6F56A3] mb-3" />
                        )}
                        <div className="font-serif text-base font-bold text-[#292722]">
                          {project.mockupTitle}
                        </div>
                        <div className="text-xs text-[#6A6358] mt-1">
                          {project.mockupSubtitle}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Info Pane */}
                  <div
                    className={`lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A6358] mb-3">
                        <span className="font-mono font-semibold text-[#96805E] tabular-nums">
                          {project.index}.
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#292722]">
                          {project.categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.statusText}</span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#292722] mb-3 leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#6A6358] leading-relaxed mb-5">
                        {project.summary}
                      </p>

                      {/* Clean Hairline Problem Callout (No thick left bar) */}
                      <div className="p-4 rounded-xl bg-[#F8F6F0] border border-[#E5DED3] mb-5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#96805E] mb-1">
                          {project.problemLabel}
                        </p>
                        <p className="text-xs sm:text-sm text-[#6A6358] leading-relaxed">
                          {project.problemText}
                        </p>
                      </div>

                      <p className="text-xs text-[#8C8477] mb-6">{project.stackText}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E5DED3]">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#292722] text-white text-xs font-semibold hover:bg-[#3A3630] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Live Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C9BFB0] text-[#292722] text-xs font-semibold hover:border-[#292722] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>View on GitHub</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#6A6358] hover:text-[#292722] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Project Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HACKATHONS SECTION */}
      <section id="hackathons" aria-label="Hackathons and Innovation" className="py-20 md:py-28 bg-[#F8F6F0]">
        <div className="max-w-[1140px] mx-auto px-6 md:px-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#96805E] mb-3">
              Competitions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#292722] mb-12 text-balance">
              Hackathons &amp; <span className="italic font-normal text-[#96805E]">Innovation</span>
            </h2>

            <article className="bg-white border border-[#E5DED3] rounded-2xl p-7 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 pb-6 border-b border-[#E5DED3]">
                <div>
                  <div className="text-xs text-[#6A6358] mb-2">
                    <span className="font-semibold text-[#96805E] uppercase tracking-wider">
                      {hackathon.role}
                    </span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{hackathon.organizer}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#292722]">
                    {hackathon.title}
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#F0ECE4] border border-[#E5DED3] flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5 text-[#96805E]" />
                </div>
              </div>

              <p className="mt-6 text-sm sm:text-base text-[#6A6358] leading-[1.85]">
                {hackathon.description}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E5DED3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C8477] block">
                    Hackathon Project
                  </span>
                  <span className="text-sm font-semibold text-[#292722]">
                    {hackathon.projectRef}
                  </span>
                </div>
                <p className="text-xs text-[#6A6358]">
                  {hackathon.qualities.join(' · ')}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292722]/60 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white border border-[#E5DED3] rounded-2xl max-w-xl w-full p-7 sm:p-8 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#E5DED3] flex items-center justify-center text-[#292722] hover:bg-[#F0ECE4] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-xs font-medium text-[#96805E] mb-2">
              {selectedProject.categoryLabel} · {selectedProject.statusText}
            </p>
            <h3
              id="project-modal-title"
              className="font-serif text-2xl font-bold text-[#292722] pr-10 mb-4"
            >
              {selectedProject.title}
            </h3>
            <p className="text-sm text-[#6A6358] leading-relaxed mb-5">
              {selectedProject.summary}
            </p>

            <div className="p-4 rounded-xl bg-[#F8F6F0] border border-[#E5DED3] mb-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#96805E] mb-1">
                {selectedProject.problemLabel}
              </p>
              <p className="text-sm text-[#6A6358] leading-relaxed">
                {selectedProject.problemText}
              </p>
            </div>

            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8C8477] mb-2.5">
                Key Highlights
              </p>
              <ul className="space-y-2 text-sm text-[#292722]">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#96805E] font-bold">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[#E5DED3] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#6A6358]">{selectedProject.stackText}</span>
              {selectedProject.liveUrl ? (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#292722] text-white text-xs font-semibold hover:bg-[#3A3630] transition-colors"
                >
                  Open Live Site
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#292722] text-white text-xs font-semibold hover:bg-[#3A3630] transition-colors"
                >
                  View GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
