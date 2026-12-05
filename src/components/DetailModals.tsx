import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { EngineeringNote, Locale, PortfolioCopy, ProjectItem } from '../types/portfolio';
import { formatReadTime } from '../utils/portfolioLogic';

interface ProjectModalProps {
  project: ProjectItem | null;
  copy: PortfolioCopy;
  onClose: () => void;
}

export function ProjectModal({ project, copy, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/55 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E4E4E7] bg-white p-6 shadow-xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] pb-5">
          <div>
            <p className="text-xs font-medium text-[#52525B]">
              <span className="font-mono text-[#2563EB] tabular-nums">{project.index}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{project.categoryLabel}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </p>
            <h2 id="project-modal-title" className="mt-2 text-2xl font-bold tracking-tight text-[#0A0A0A]">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.projects.modal.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] text-[#0A0A0A] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#2563EB]">
              {copy.projects.modal.problemHeading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              {project.problem}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#2563EB]">
              {copy.projects.modal.architectureHeading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              {project.architecture}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#2563EB]">
              {copy.projects.modal.outcomeHeading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              {project.outcome}
            </p>
          </div>

          <div className="border-t border-[#E4E4E7] pt-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0A0A0A]">
                {copy.projects.modal.stackHeading}
              </p>
              <p className="mt-1 text-xs text-[#52525B]">
                {project.stack.join(' · ')}
              </p>
            </div>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB] whitespace-nowrap shrink-0"
              >
                <span>{copy.projects.modal.viewOnGithub}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface NoteModalProps {
  note: EngineeringNote | null;
  locale: Locale;
  copy: PortfolioCopy;
  onClose: () => void;
}

export function NoteModal({ note, locale, copy, onClose }: NoteModalProps) {
  useEffect(() => {
    if (!note) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [note, onClose]);

  if (!note) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/55 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E4E4E7] bg-white p-6 shadow-xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E7] pb-5">
          <div>
            <p className="text-xs font-medium text-[#52525B]">
              <span>{note.topic}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{note.publishedDate}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="tabular-nums">{formatReadTime(note.readTimeMinutes, locale)}</span>
            </p>
            <h2
              id="note-modal-title"
              className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#0A0A0A]"
            >
              {note.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.notes.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] text-[#0A0A0A] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <div className="rounded-lg border border-[#E4E4E7] bg-[#F8FAFC] p-5">
            <p className="text-xs font-semibold text-[#2563EB]">
              {copy.notes.takeawayLabel}
            </p>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#0A0A0A]">
              {note.keyTakeaway}
            </p>
          </div>

          {note.sections.map((section, idx) => (
            <div key={idx} className="space-y-3">
              <h3 className="text-base font-semibold text-[#0A0A0A]">
                {section.heading}
              </h3>
              <p className="text-sm leading-relaxed text-[#52525B]">
                {section.body}
              </p>
              {section.codeSnippet && (
                <pre className="overflow-x-auto rounded-lg border border-[#E4E4E7] bg-[#0A0A0A] p-4 font-mono text-xs leading-relaxed text-white">
                  <code>{section.codeSnippet}</code>
                </pre>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
