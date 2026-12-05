import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { Locale, PortfolioCopy } from '../types/portfolio';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  copy: PortfolioCopy;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function Navbar({ copy, locale, onLocaleChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#biography', label: copy.nav.about },
    { href: '#projects', label: copy.nav.projects },
    { href: '#notes', label: copy.nav.notes },
    { href: '#skills', label: copy.nav.skills },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-[#0A0A0A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          Altin Gashi
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#52525B] transition-colors duration-150 hover:text-[#0A0A0A] hover:underline hover:decoration-[#2563EB] hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#connect"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#0A0A0A] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {copy.nav.connectCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E4E7] text-[#0A0A0A] transition-colors hover:bg-[#F8FAFC] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E4E4E7] bg-white px-6 py-5 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-1.5 text-base font-medium text-[#0A0A0A] hover:text-[#2563EB]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#connect"
              onClick={handleLinkClick}
              className="mt-1 inline-flex w-fit items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white"
            >
              {copy.nav.connectCta}
            </a>
          </nav>

          <div className="mt-5 border-t border-[#E4E4E7] pt-4">
            <LanguageSwitcher
              locale={locale}
              onChange={(next) => {
                onLocaleChange(next);
                setMobileOpen(false);
              }}
              label={copy.languageSwitcherLabel}
            />
          </div>
        </div>
      )}
    </header>
  );
}
