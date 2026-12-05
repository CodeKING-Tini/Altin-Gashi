import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/portfolioContent';
import type { PortfolioCopy } from '../types/portfolio';

interface BiographySectionProps {
  copy: PortfolioCopy;
}

export function BiographySection({ copy }: BiographySectionProps) {
  return (
    <section id="biography" className="scroll-mt-16 border-b border-[#E4E4E7] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
              {copy.about.kicker}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
              {copy.about.heading}
            </h2>

            <figure className="mt-8 rounded-xl border border-[#E4E4E7] bg-[#F8FAFC] p-6 sm:p-7">
              <blockquote className="font-serif text-lg leading-relaxed text-[#0A0A0A] sm:text-xl">
                {copy.about.mottoQuote}
              </blockquote>
              <figcaption className="mt-4 flex items-start justify-between gap-3 border-t border-[#E4E4E7] pt-4 text-xs text-[#52525B]">
                <span>{copy.about.mottoAttribution}</span>
                <a
                  href={EXTERNAL_LINKS.inspirationLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Otávio Celestino on LinkedIn"
                  className="inline-flex items-center gap-1 font-medium text-[#0A0A0A] hover:text-[#2563EB] whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-[#52525B]">
              {copy.about.paragraphs.map((paragraph, index) => (
                <p key={index} className="max-w-2xl">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 border-t border-[#E4E4E7] pt-8">
              <h3 className="text-sm font-semibold text-[#0A0A0A]">
                {copy.about.milestonesHeading}
              </h3>

              <div className="mt-6 divide-y divide-[#E4E4E7]">
                {copy.about.milestones.map((milestone, index) => (
                  <div key={index} className="grid grid-cols-1 gap-2 py-5 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6">
                    <p className="font-mono text-xs font-medium text-[#52525B] tabular-nums sm:col-span-3 sm:pt-1">
                      {milestone.period}
                    </p>
                    <div className="sm:col-span-9">
                      <p className="text-base font-semibold text-[#0A0A0A]">
                        {milestone.title}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#2563EB]">
                        {milestone.institution}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                        {milestone.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
