import { ArrowUpRight } from 'lucide-react';
import type { EngineeringNote, Locale, PortfolioCopy } from '../types/portfolio';
import { formatReadTime } from '../utils/portfolioLogic';

interface NotesSectionProps {
  copy: PortfolioCopy;
  locale: Locale;
  onSelectNote: (note: EngineeringNote) => void;
}

export function NotesSection({ copy, locale, onSelectNote }: NotesSectionProps) {
  return (
    <section id="notes" className="scroll-mt-16 border-b border-[#E4E4E7] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
            {copy.notes.kicker}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
            {copy.notes.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52525B]">
            {copy.notes.intro}
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
          {copy.notes.items.map((note) => (
            <article
              key={note.id}
              className="grid grid-cols-1 items-start gap-6 py-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="flex items-center gap-3 text-xs text-[#52525B] lg:col-span-3 lg:pt-1.5">
                <span className="font-mono font-medium text-[#2563EB] tabular-nums">
                  {note.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{note.publishedDate}</span>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-medium text-[#52525B]">
                  {note.topic} · <span className="tabular-nums">{formatReadTime(note.readTimeMinutes, locale)}</span>
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium tracking-tight text-[#0A0A0A] sm:text-2xl">
                  {note.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                  {note.excerpt}
                </p>
              </div>

              <div className="flex lg:col-span-2 lg:justify-end lg:pt-1">
                <button
                  type="button"
                  onClick={() => onSelectNote(note)}
                  aria-label={`${copy.notes.readArticleLabel}: ${note.title}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors duration-150 hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>{copy.notes.readArticleLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
