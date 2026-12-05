import type {
  GitHubErrorKind,
  GitHubProfile,
  GitHubRepo,
  Locale,
  ProjectFilter,
  ProjectItem,
} from '../types/portfolio';

export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'sq', 'de'] as const;

export const LOCALE_LABELS: Record<Locale, { code: string; nativeName: string }> = {
  en: { code: 'EN', nativeName: 'English' },
  sq: { code: 'SQ', nativeName: 'Shqip' },
  de: { code: 'DE', nativeName: 'Deutsch' },
};

export function resolveLocale(candidate?: string | null): Locale {
  if (!candidate) {
    return 'en';
  }
  const normalized = candidate.trim().toLowerCase().slice(0, 2);
  if (normalized === 'sq' || normalized === 'de' || normalized === 'en') {
    return normalized;
  }
  return 'en';
}

export function filterProjects(
  projects: readonly ProjectItem[],
  activeFilter: ProjectFilter,
): ProjectItem[] {
  if (activeFilter === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.category === activeFilter);
}

export function formatReadTime(minutes: number, locale: Locale): string {
  const safeMinutes = Math.max(1, Math.round(minutes));
  if (locale === 'sq') {
    return `${safeMinutes} min lexim`;
  }
  if (locale === 'de') {
    return `${safeMinutes} Min. Lesezeit`;
  }
  return `${safeMinutes} min read`;
}

export function formatShortDate(isoDate: string, locale: Locale): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  const intlLocale = locale === 'sq' ? 'sq-AL' : locale === 'de' ? 'de-DE' : 'en-US';
  return new Intl.DateTimeFormat(intlLocale, {
    year: 'numeric',
    month: 'short',
  }).format(date);
}

export function normalizeGitHubProfile(raw: unknown): GitHubProfile | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const record = raw as Record<string, unknown>;
  if (typeof record.login !== 'string' || typeof record.html_url !== 'string') {
    return null;
  }
  return {
    login: record.login,
    name: typeof record.name === 'string' && record.name.trim() ? record.name : record.login,
    htmlUrl: record.html_url,
    avatarUrl: typeof record.avatar_url === 'string' ? record.avatar_url : '',
    publicRepos: typeof record.public_repos === 'number' ? record.public_repos : 0,
    followers: typeof record.followers === 'number' ? record.followers : 0,
    bio: typeof record.bio === 'string' && record.bio.trim() ? record.bio : null,
  };
}

export function normalizeGitHubRepos(rawRepos: unknown): GitHubRepo[] {
  if (!Array.isArray(rawRepos)) {
    return [];
  }

  const normalized: GitHubRepo[] = [];
  for (const item of rawRepos) {
    if (!item || typeof item !== 'object') {
      continue;
    }
    const r = item as Record<string, unknown>;
    if (typeof r.id !== 'number' || typeof r.name !== 'string' || typeof r.html_url !== 'string') {
      continue;
    }
    normalized.push({
      id: r.id,
      name: r.name,
      description: typeof r.description === 'string' && r.description.trim() ? r.description : null,
      htmlUrl: r.html_url,
      language: typeof r.language === 'string' && r.language.trim() ? r.language : null,
      stars: typeof r.stargazers_count === 'number' ? r.stargazers_count : 0,
      updatedAt: typeof r.updated_at === 'string' ? r.updated_at : '',
      fork: Boolean(r.fork),
    });
  }

  return normalized.sort((a, b) => {
    const timeA = Date.parse(a.updatedAt) || 0;
    const timeB = Date.parse(b.updatedAt) || 0;
    return timeB - timeA;
  });
}

export function mapGitHubErrorKind(status: number): GitHubErrorKind {
  if (status === 403 || status === 429) {
    return 'rate_limit';
  }
  if (status === 404) {
    return 'not_found';
  }
  return 'network';
}
