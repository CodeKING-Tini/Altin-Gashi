import { ArrowUpRight, Cpu } from 'lucide-react';
import { useState } from 'react';
import { EXTERNAL_LINKS, HERO_IMAGE } from '../data/portfolioContent';
import type { Locale, PortfolioCopy } from '../types/portfolio';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeroSectionProps {
  copy: PortfolioCopy;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function HeroSection({ copy, locale, onLocaleChange }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="scroll-mt-16 border-b border-[#E4E4E7] bg-white">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-10 lg:px-8 lg:pb-20 lg:pt-14">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] pb-5">
          <p className="text-sm font-medium text-[#52525B]">
            {copy.hero.institutionLine}
          </p>
          <LanguageSwitcher
            locale={locale}
            onChange={onLocaleChange}
            label={copy.languageSwitcherLabel}
          />
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {copy.hero.headline}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg">
                {copy.hero.subheadline}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {copy.hero.primaryCta}
              </a>
              <a
                href={EXTERNAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-colors duration-150 hover:border-[#0A0A0A] hover:bg-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>{copy.hero.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#F8FAFC] min-h-[280px]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt={copy.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 bg-[#F8FAFC] p-8 text-center">
                  <Cpu className="h-8 w-8 text-[#0A0A0A]" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#0A0A0A]">Altin Gashi</p>
                </div>
              )}
            </div>
            <p className="mt-3 text-xs text-[#52525B]">
              {copy.hero.imageCaption}
            </p>
          </div>
        </div>

        {/* Full-width 4-column metric strip directly below the hero split */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-[#E4E4E7] rounded-xl border border-[#E4E4E7] bg-[#F8FAFC] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {copy.hero.metrics.map((metric, idx) => (
            <div key={idx} className="p-5 sm:p-6">
              <p className="font-mono text-base font-medium text-[#0A0A0A] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm text-[#52525B]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
