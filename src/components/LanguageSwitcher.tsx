import type { Locale } from '../types/portfolio';
import { LOCALE_LABELS, SUPPORTED_LOCALES } from '../utils/portfolioLogic';

interface LanguageSwitcherProps {
  locale: Locale;
  onChange: (nextLocale: Locale) => void;
  label: string;
}

export function LanguageSwitcher({ locale, onChange, label }: LanguageSwitcherProps) {
  return (
    <div className="inline-flex flex-wrap items-center gap-2.5 sm:gap-3">
      <span className="text-xs font-medium text-[#52525B] whitespace-nowrap shrink-0">
        {label}
      </span>
      <div
        role="group"
        aria-label={label}
        className="inline-flex items-center rounded-lg border border-[#E4E4E7] bg-[#F8FAFC] p-1"
      >
        {SUPPORTED_LOCALES.map((item) => {
          const isActive = locale === item;
          const meta = LOCALE_LABELS[item];
          return (
            <button
              key={item}
              type="button"
              onClick={() => onChange(item)}
              aria-pressed={isActive}
              aria-label={`${meta.nativeName} (${meta.code})`}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 sm:px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                isActive
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#52525B] hover:text-[#0A0A0A]'
              }`}
            >
              <span>{meta.code}</span>
              <span className="hidden sm:inline"> · {meta.nativeName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
