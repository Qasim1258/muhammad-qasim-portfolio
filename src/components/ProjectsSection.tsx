import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, ExternalLink, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { handleCardPointerLeave, handleCardPointerMove } from '../utils/interactiveEffects';

type FilterOption = 'all' | ProjectItem['filterKey'];

const FILTER_TABS: { key: FilterOption; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'web-mobile', label: 'Web & Mobile' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'multi-platform', label: 'Multi-Platform' },
  { key: 'automation', label: 'Automation' },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterKey === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 border-t border-[#F5EBDD]/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FF9A42] uppercase">
              Featured Projects
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#F5EBDD] sm:text-4xl"
            >
              Production products tested across web, mobile, and messaging ecosystems.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by testing scope"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#F5EBDD]/10 bg-[#1D1008]/75 p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#FF6A19] to-[#FF9A42] text-[#100903] font-semibold shadow-sm'
                      : 'text-[#B8A392] hover:text-[#F5EBDD] hover:bg-[#100903]/45'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const isFirstWide = activeFilter === 'all' && index === 0;
            return (
              <article
                key={project.id}
                onMouseMove={(e) => handleCardPointerMove(e, true)}
                onMouseLeave={handleCardPointerLeave}
                className={`gsap-stagger-card spotlight-card group relative flex flex-col overflow-hidden rounded-2xl ${
                  isFirstWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Stretched Card Link (opens primary project URL without blocking interactive buttons) */}
                {project.externalLinks[0] && (
                  <a
                    href={project.externalLinks[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} website in a new tab`}
                    className="absolute inset-0 z-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A19]"
                  />
                )}

                {/* Media Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#F5EBDD]/8 bg-[#100903]">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(project.id)}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1D1008] to-[#100903] p-6 text-center">
                      <Layers className="h-8 w-8 text-[#FF9A42]" aria-hidden="true" />
                      <span className="mt-2 font-display text-lg font-semibold text-[#F5EBDD]">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100903]/85 via-transparent to-transparent"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-xs font-medium text-[#FF9A42]">{project.category}</p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F5EBDD]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8A392]">
                    {project.description}
                  </p>

                  {/* Testing Scope List */}
                  <div className="mt-5 space-y-2">
                    <p className="text-xs font-semibold tracking-wider text-[#F5EBDD]/80 uppercase">
                      Testing Scope
                    </p>
                    <ul className="space-y-1.5">
                      {project.testingScope.map((scope) => (
                        <li
                          key={scope}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#B8A392]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6A19]"
                            aria-hidden="true"
                          />
                          <span>{scope}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Metadata & Modal Trigger */}
                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#F5EBDD]/8 pt-4 text-xs text-[#8D7765]">
                      {project.technologies.map((tech, techIdx) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span className="text-[#B8A392]">{tech}</span>
                          {techIdx < project.technologies.length - 1 && (
                            <span aria-hidden="true" className="text-[#8D7765]/60">·</span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {project.externalLinks.map((ext) => (
                          <a
                            key={ext.url}
                            href={ext.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-amber-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
                          >
                            <span>{ext.label}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9A42] transition-colors hover:text-[#F5EBDD] whitespace-nowrap shrink-0"
                      >
                        <span>View QA Breakdown</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Project Detail Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#FF9A42]/30 p-6 sm:p-8 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#FF9A42]">{selectedProject.category}</p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#F5EBDD] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5EBDD]/15 bg-[#100903] text-[#F5EBDD] transition-colors hover:border-[#FF6A19]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#F5EBDD]/10 bg-[#100903]">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[#B8A392]">
                  {selectedProject.title}
                </div>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#B8A392] sm:text-base">
              {selectedProject.description}
            </p>

            <div className="mt-6 space-y-2.5">
              <h4 className="text-xs font-semibold tracking-wider text-[#F5EBDD] uppercase">
                Verified QA Scope
              </h4>
              <ul className="space-y-2">
                {selectedProject.testingScope.map((scope) => (
                  <li key={scope} className="flex items-start gap-2.5 text-sm text-[#F5EBDD]/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A19]" aria-hidden="true" />
                    <span>{scope}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-[#F5EBDD]/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#8D7765]">
                Tools &amp; Coverage:{' '}
                <span className="text-[#F5EBDD]/90">{selectedProject.technologies.join(' · ')}</span>
              </p>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {selectedProject.externalLinks.map((ext) => (
                  <a
                    key={ext.url}
                    href={ext.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-amber-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    <span>{ext.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
