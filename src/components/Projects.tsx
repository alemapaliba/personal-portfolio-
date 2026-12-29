import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Cloud, ExternalLink, Github, X } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

function ProjectMedia({
  project,
  className = '',
}: {
  project: ProjectItem;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#080B12] bg-arch-grid text-center p-6 ${className}`}
      >
        <Cloud className="w-8 h-8 text-[#3B82F6]/70 mb-2" aria-hidden="true" />
        <p className="text-sm font-medium text-[#F8FAFC]">{project.title}</p>
        <p className="text-xs text-[#94A3B8] mt-1">{project.categoryLabel}</p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

interface ProjectsProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

export function Projects({ selectedProject, onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const [leadProject, ...secondaryProjects] = visibleProjects;

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, onSelectProject]);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 border-t border-white/[0.06]"
    >
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
          <div>
            <p className="text-xs font-medium text-[#22D3EE] mb-2">Selected Work</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#F8FAFC]">
              Featured Projects
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#101725] border border-white/[0.08] w-fit"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#3B82F6] text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Asymmetric Magazine Layout: 1 Wide Lead + Stacked Horizontal Entries */}
      <div key={activeFilter} className="space-y-5 animate-panel-in">
        {leadProject && (
          <Reveal>
            <article className="group interactive-card rounded-3xl bg-[#101725] border border-white/[0.08] hover:border-[#3B82F6]/50 overflow-hidden grid grid-cols-1 md:grid-cols-12">
              <button
                type="button"
                onClick={() => onSelectProject(leadProject)}
                aria-label={`Inspect ${leadProject.title}`}
                className="md:col-span-6 relative aspect-[16/10] md:aspect-auto md:min-h-[300px] overflow-hidden bg-[#080B12] cursor-pointer"
              >
                <ProjectMedia
                  project={leadProject}
                  className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </button>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs text-[#94A3B8]">
                    <span className="font-medium text-[#22D3EE]">
                      {leadProject.categoryLabel}
                    </span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{leadProject.status}</span>
                  </p>
                  <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-semibold text-[#F8FAFC] leading-snug">
                    {leadProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {leadProject.summary}
                  </p>
                  <p className="mt-4 text-xs text-[#94A3B8] leading-relaxed">
                    <span className="font-medium text-[#F8FAFC]">Problem: </span>
                    {leadProject.problem}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#94A3B8] truncate max-w-[240px]">
                    {leadProject.technologies.slice(0, 3).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(leadProject)}
                    className="btn-press inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#080B12] border border-white/15 text-xs font-medium text-[#F8FAFC] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] cursor-pointer whitespace-nowrap"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {secondaryProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {secondaryProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={idx * 70} variant="scale">
                <article className="group interactive-card h-full rounded-2xl bg-[#101725] border border-white/[0.08] hover:border-[#3B82F6]/45 overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#080B12] cursor-pointer"
                  >
                    <ProjectMedia
                      project={project}
                      className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </button>

                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-xs text-[#94A3B8]">
                      <span className="font-medium text-[#22D3EE]">{project.categoryLabel}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{project.status}</span>
                    </p>
                    <h3 className="mt-2 font-display text-base font-semibold text-[#F8FAFC] leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#94A3B8] line-clamp-3">
                      {project.summary}
                    </p>

                    <div className="mt-auto pt-4 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[#94A3B8] truncate">
                        {project.timeframe}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE] hover:text-[#F8FAFC] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#080B12]/85 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto animate-backdrop-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectProject(null);
          }}
        >
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#101725] border border-white/[0.12] shadow-2xl animate-modal-in">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080B12]">
              <ProjectMedia project={selectedProject} className="h-full w-full" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101725] via-[#101725]/35 to-transparent"
              />
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#080B12]/85 border border-white/15 text-[#F8FAFC] hover:border-[#22D3EE] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 -mt-10 relative">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#94A3B8]">
                <span className="font-medium text-[#22D3EE]">{selectedProject.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Status: {selectedProject.status}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.timeframe}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#94A3B8]">{selectedProject.subtitle}</p>

              <p className="mt-5 text-base leading-relaxed text-[#F8FAFC]/90">
                {selectedProject.summary}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/[0.08]">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#F8FAFC] mb-2">
                    Problem Being Addressed
                  </h4>
                  <p className="text-sm leading-relaxed text-[#94A3B8]">
                    {selectedProject.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#F8FAFC] mb-2">
                    Approach &amp; Solution
                  </h4>
                  <p className="text-sm leading-relaxed text-[#94A3B8]">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-white/[0.08]">
                <h4 className="font-display text-sm font-semibold text-[#F8FAFC] mb-3">
                  Key Focus &amp; Planned Scope
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-6 border-t border-white/[0.08]">
                <h4 className="font-display text-sm font-semibold text-[#F8FAFC] mb-2">
                  Technologies &amp; Components
                </h4>
                <p className="text-sm text-[#94A3B8]">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="mt-6 rounded-xl bg-[#080B12] border border-white/[0.08] p-4 text-xs leading-relaxed text-[#94A3B8]">
                <span className="font-medium text-[#F8FAFC]">Documentation note: </span>
                {selectedProject.deliverablesNote}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#080B12] border border-white/15 text-sm font-medium text-[#F8FAFC] hover:border-[#22D3EE] transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3B82F6] text-sm font-medium text-[#F8FAFC] hover:bg-[#2563EB] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Open Demo</span>
                    </a>
                  )}
                  <a
                    href="#contact"
                    onClick={() => onSelectProject(null)}
                    className="btn-press inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-sm font-medium text-[#F8FAFC]"
                  >
                    <span>Discuss This Project</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="px-4 py-2 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
