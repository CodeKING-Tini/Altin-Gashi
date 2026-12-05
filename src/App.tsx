import { useCallback, useEffect, useState } from 'react';
import { BiographySection } from './components/BiographySection';
import { ConnectFooter } from './components/ConnectFooter';
import { NoteModal, ProjectModal } from './components/DetailModals';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { NotesSection } from './components/NotesSection';
import { SkillsSection } from './components/SkillsSection';
import { EXTERNAL_LINKS, PORTFOLIO_CONTENT } from './data/portfolioContent';
import type {
  EngineeringNote,
  GitHubFeedState,
  Locale,
  ProjectItem,
} from './types/portfolio';
import {
  mapGitHubErrorKind,
  normalizeGitHubProfile,
  normalizeGitHubRepos,
  resolveLocale,
} from './utils/portfolioLogic';

const LOCALE_STORAGE_KEY = 'altin-gashi-portfolio-locale';

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved) {
      return resolveLocale(saved);
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return 'en';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [githubFeed, setGithubFeed] = useState<GitHubFeedState>({
    status: 'loading',
    profile: null,
    repos: [],
  });

  const copy = PORTFOLIO_CONTENT[locale];

  const handleLocaleChange = useCallback((nextLocale: Locale) => {
    setLocale(nextLocale);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy.metaTitle;
  }, [locale, copy.metaTitle]);

  const fetchGitHub = useCallback(async () => {
    setGithubFeed((prev) => ({ ...prev, status: 'loading', errorKind: undefined }));

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(EXTERNAL_LINKS.githubUserApi, {
          headers: { Accept: 'application/vnd.github+json' },
        }),
        fetch(EXTERNAL_LINKS.githubReposApi, {
          headers: { Accept: 'application/vnd.github+json' },
        }),
      ]);

      if (!userRes.ok) {
        setGithubFeed({
          status: 'error',
          profile: null,
          repos: [],
          errorKind: mapGitHubErrorKind(userRes.status),
        });
        return;
      }

      if (!reposRes.ok) {
        const profile = normalizeGitHubProfile(await userRes.json());
        setGithubFeed({
          status: 'error',
          profile,
          repos: [],
          errorKind: mapGitHubErrorKind(reposRes.status),
        });
        return;
      }

      const [rawUser, rawRepos] = await Promise.all([userRes.json(), reposRes.json()]);
      const profile = normalizeGitHubProfile(rawUser);
      const repos = normalizeGitHubRepos(rawRepos);

      setGithubFeed({
        status: repos.length > 0 ? 'loaded' : 'empty',
        profile,
        repos,
      });
    } catch {
      setGithubFeed({
        status: 'error',
        profile: null,
        repos: [],
        errorKind: 'network',
      });
    }
  }, []);

  useEffect(() => {
    void fetchGitHub();
  }, [fetchGitHub]);

  const activeProject: ProjectItem | null = selectedProjectId
    ? copy.projects.items.find((item) => item.id === selectedProjectId) ?? null
    : null;

  const activeNote: EngineeringNote | null = selectedNoteId
    ? copy.notes.items.find((item) => item.id === selectedNoteId) ?? null
    : null;

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <Navbar copy={copy} locale={locale} onLocaleChange={handleLocaleChange} />

      <main>
        <HeroSection copy={copy} locale={locale} onLocaleChange={handleLocaleChange} />
        <BiographySection copy={copy} />
        <ProjectsSection
          copy={copy}
          locale={locale}
          githubFeed={githubFeed}
          onRetryGithub={() => void fetchGitHub()}
          onSelectProject={(project) => setSelectedProjectId(project.id)}
        />
        <NotesSection
          copy={copy}
          locale={locale}
          onSelectNote={(note) => setSelectedNoteId(note.id)}
        />
        <SkillsSection copy={copy} />
        <ConnectFooter copy={copy} locale={locale} onLocaleChange={handleLocaleChange} />
      </main>

      <ProjectModal
        project={activeProject}
        copy={copy}
        onClose={() => setSelectedProjectId(null)}
      />

      <NoteModal
        note={activeNote}
        locale={locale}
        copy={copy}
        onClose={() => setSelectedNoteId(null)}
      />
    </div>
  );
}
