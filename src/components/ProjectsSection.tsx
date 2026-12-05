import { AlertCircle, ArrowUpRight, FolderGit2, RefreshCw, Star } from 'lucide-react';
import { useState } from 'react';
import { EXTERNAL_LINKS } from '../data/portfolioContent';
import type {
  GitHubFeedState,
  Locale,
  PortfolioCopy,
  ProjectFilter,
  ProjectItem,
} from '../types/portfolio';
import { filterProjects, formatShortDate } from '../utils/portfolioLogic';

interface ProjectsSectionProps {
  copy: PortfolioCopy;
  locale: Locale;
  githubFeed: GitHubFeedState;
  onRetryGithub: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

function TrilingualVectorDiagram() {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Trilingual semantic retrieval architecture diagram"
      className="h-full w-full bg-[#F8FAFC]"
    >
      <defs>
        <pattern id="grid-lines" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E4E4E7" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#grid-lines)" />
      <line x1="92" y1="86" x2="200" y2="150" stroke="#0A0A0A" strokeWidth="1.5" />
      <line x1="92" y1="150" x2="200" y2="150" stroke="#2563EB" strokeWidth="2" />
      <line x1="92" y1="214" x2="200" y2="150" stroke="#0A0A0A" strokeWidth="1.5" />
      <line x1="200" y1="150" x2="310" y2="150" stroke="#0A0A0A" strokeWidth="1.5" strokeDasharray="4 4" />

      <rect x="44" y="68" width="56" height="36" rx="6" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
      <text x="72" y="91" textAnchor="middle" fill="#0A0A0A" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="500">
        SQ
      </text>

      <rect x="44" y="132" width="56" height="36" rx="6" fill="#2563EB" />
      <text x="72" y="155" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        EN
      </text>

      <rect x="44" y="196" width="56" height="36" rx="6" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
      <text x="72" y="219" textAnchor="middle" fill="#0A0A0A" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="500">
        DE
      </text>

      <circle cx="200" cy="150" r="34" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.75" />
      <circle cx="200" cy="150" r="8" fill="#2563EB" />

      <rect x="292" y="114" width="76" height="72" rx="8" fill="#0A0A0A" />
      <line x1="308" y1="138" x2="352" y2="138" stroke="#FFFFFF" strokeWidth="2" />
      <line x1="308" y1="152" x2="342" y2="152" stroke="#94A3B8" strokeWidth="2" />
      <line x1="308" y1="166" x2="334" y2="166" stroke="#2563EB" strokeWidth="2" />
    </svg>
  );
}

export function ProjectsSection({
  copy,
  locale,
  githubFeed,
  onRetryGithub,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(copy.projects.items, activeFilter);

  return (
    <section id="projects" className="scroll-mt-16 border-b border-[#E4E4E7] bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
            {copy.projects.kicker}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
            {copy.projects.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52525B]">
            {copy.projects.intro}
          </p>
        </div>

        <div className="mt-8">
          <div
            role="group"
            aria-label={copy.projects.kicker}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E4E4E7] bg-white p-1"
          >
            {copy.projects.filters.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isSelected}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isSelected
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#52525B] hover:text-[#0A0A0A]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E4E4E7] bg-white p-10 text-center">
            <p className="text-sm text-[#52525B]">{copy.projects.emptyFilterMessage}</p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB]"
            >
              {copy.projects.resetFilterLabel}
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleProjects.map((project) => {
              const hasPhoto = Boolean(project.image) && !failedImages[project.id];
              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E4E4E7] bg-white transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E4E4E7] bg-[#F8FAFC]">
                    {hasPhoto ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.015]"
                      />
                    ) : (
                      <TrilingualVectorDiagram />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#52525B]">
                        <span className="font-mono font-medium text-[#2563EB] tabular-nums">
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="mt-3 text-xl font-bold tracking-tight text-[#0A0A0A]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#E4E4E7] pt-5 flex items-center justify-between gap-4">
                      <p className="truncate text-xs font-medium text-[#52525B]">
                        {project.stack.join(' · ')}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`${copy.projects.openProjectLabel}: ${project.title}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors duration-150 hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                      >
                        <span>{copy.projects.openProjectLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Live GitHub Activity block */}
        <div
          data-testid="github-feed-panel"
          className="mt-14 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4E7] pb-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-[#0A0A0A]">{copy.github.heading}</h3>
              <p className="mt-1 text-sm text-[#52525B]">{copy.github.subheading}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {githubFeed.profile && (
                <div className="flex items-center gap-5 text-xs text-[#52525B]">
                  <span>
                    <strong className="font-mono font-semibold text-[#0A0A0A] tabular-nums">
                      {githubFeed.profile.publicRepos}
                    </strong>{' '}
                    {copy.github.reposCountLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="font-mono font-semibold text-[#0A0A0A] tabular-nums">
                      {githubFeed.profile.followers}
                    </strong>{' '}
                    {copy.github.followersCountLabel}
                  </span>
                </div>
              )}

              <a
                href={EXTERNAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>{copy.github.visitProfileLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {githubFeed.status === 'loading' && (
            <div className="py-8 text-sm text-[#52525B]" role="status">
              {copy.github.loadingText}
            </div>
          )}

          {githubFeed.status === 'error' && (
            <div className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0A0A0A]" aria-hidden="true" />
                <p className="text-sm text-[#52525B]">
                  {githubFeed.errorKind === 'rate_limit'
                    ? copy.github.errorRateLimit
                    : githubFeed.errorKind === 'not_found'
                      ? copy.github.errorNotFound
                      : copy.github.errorNetwork}
                </p>
              </div>
              <button
                type="button"
                onClick={onRetryGithub}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#E4E4E7] px-4 py-2 text-xs font-semibold text-[#0A0A0A] hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap shrink-0"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.github.retryLabel}</span>
              </button>
            </div>
          )}

          {githubFeed.status === 'empty' && (
            <div className="flex items-start gap-4 py-7">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8FAFC]">
                <FolderGit2 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0A0A0A]">{copy.github.emptyTitle}</p>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#52525B]">
                  {copy.github.emptyDescription}
                </p>
              </div>
            </div>
          )}

          {githubFeed.status === 'loaded' && (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {githubFeed.repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col justify-between rounded-lg border border-[#E4E4E7] bg-[#F8FAFC] p-5 transition-colors duration-150 hover:border-[#2563EB] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-[#0A0A0A]">{repo.name}</p>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B]" aria-hidden="true" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#52525B]">
                      {repo.description || copy.github.noDescriptionFallback}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-3 text-xs text-[#52525B]">
                    {repo.language && <span>{repo.language}</span>}
                    {repo.language && <span aria-hidden="true">·</span>}
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      {repo.stars}
                    </span>
                    {repo.updatedAt && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {copy.github.updatedLabel} {formatShortDate(repo.updatedAt, locale)}
                        </span>
                      </>
                    )}
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
