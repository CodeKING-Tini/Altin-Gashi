import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { EXTERNAL_LINKS } from '../data/portfolioContent';
import type { Locale, PortfolioCopy } from '../types/portfolio';
import { LanguageSwitcher } from './LanguageSwitcher';

interface ConnectFooterProps {
  copy: PortfolioCopy;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function ConnectFooter({ copy, locale, onLocaleChange }: ConnectFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EXTERNAL_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <>
      <section id="connect" className="scroll-mt-16 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                {copy.connect.kicker}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
                {copy.connect.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#52525B]">
                {copy.connect.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:col-span-7">
              <a
                href={EXTERNAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-[#F8FAFC] p-6 transition-colors duration-150 hover:border-[#2563EB] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div>
                  <p className="text-base font-semibold text-[#0A0A0A]">
                    {copy.connect.linkedinTitle}
                  </p>
                  <p className="mt-1 text-sm text-[#52525B]">
                    {copy.connect.linkedinSubtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0">
                  <span>{copy.connect.openProfileLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={EXTERNAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-[#F8FAFC] p-6 transition-colors duration-150 hover:border-[#2563EB] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div>
                  <p className="text-base font-semibold text-[#0A0A0A]">
                    {copy.connect.githubTitle}
                  </p>
                  <p className="mt-1 text-sm text-[#52525B]">
                    {copy.connect.githubSubtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0">
                  <span>{copy.connect.openProfileLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#52525B]">
                    {copy.connect.emailLabel}
                  </p>
                  <a
                    href={`mailto:${EXTERNAL_LINKS.email}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] hover:text-[#2563EB] break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#52525B]" aria-hidden="true" />
                    <span>{EXTERNAL_LINKS.email}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    copied
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#0A0A0A] text-white hover:bg-[#2563EB]'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.connect.copiedEmailLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.connect.copyEmailLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E4E4E7] bg-[#F8FAFC] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-[#52525B]">
            <span className="font-semibold text-[#0A0A0A]">{copy.footer.copyright}</span>
            <span aria-hidden="true">·</span>
            <span>{copy.footer.location}</span>
            <span aria-hidden="true">·</span>
            <span>{copy.footer.motto}</span>
          </div>

          <LanguageSwitcher
            locale={locale}
            onChange={onLocaleChange}
            label={copy.languageSwitcherLabel}
          />
        </div>
      </footer>
    </>
  );
}
