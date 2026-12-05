import type { PortfolioCopy } from '../types/portfolio';

interface SkillsSectionProps {
  copy: PortfolioCopy;
}

export function SkillsSection({ copy }: SkillsSectionProps) {
  return (
    <section id="skills" className="scroll-mt-16 border-b border-[#E4E4E7] bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
            {copy.skills.kicker}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
            {copy.skills.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52525B]">
            {copy.skills.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {copy.skills.groups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-sm font-medium text-[#2563EB] tabular-nums">
                  {group.index}.
                </span>
                <h3 className="text-lg font-semibold text-[#0A0A0A]">
                  {group.title}
                </h3>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                {group.description}
              </p>

              <ul className="mt-6 divide-y divide-[#E4E4E7] border-t border-[#E4E4E7]">
                {group.skills.map((skill) => (
                  <li key={skill} className="py-2.5 text-sm font-medium text-[#0A0A0A]">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
