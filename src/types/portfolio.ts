export type Locale = 'en' | 'sq' | 'de';

export type ProjectCategory = 'llms' | 'neural' | 'systems';

export type ProjectFilter = 'all' | ProjectCategory;

export interface LocalizedText {
  en: string;
  sq: string;
  de: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  category: ProjectCategory;
  year: string;
  title: string;
  categoryLabel: string;
  summary: string;
  problem: string;
  architecture: string;
  outcome: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  repoUrl?: string;
}

export interface NoteSection {
  heading: string;
  body: string;
  codeSnippet?: string;
}

export interface EngineeringNote {
  id: string;
  index: string;
  topic: string;
  publishedDate: string;
  readTimeMinutes: number;
  title: string;
  excerpt: string;
  keyTakeaway: string;
  sections: NoteSection[];
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface TimelineMilestone {
  period: string;
  title: string;
  institution: string;
  detail: string;
}

export interface GitHubProfile {
  login: string;
  name: string;
  htmlUrl: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  bio: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  updatedAt: string;
  fork: boolean;
}

export type GitHubErrorKind = 'rate_limit' | 'not_found' | 'network';

export interface GitHubFeedState {
  status: 'loading' | 'loaded' | 'empty' | 'error';
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  errorKind?: GitHubErrorKind;
}

export interface PortfolioCopy {
  metaTitle: string;
  nav: {
    about: string;
    projects: string;
    notes: string;
    skills: string;
    connectCta: string;
    menuOpen: string;
    menuClose: string;
  };
  languageSwitcherLabel: string;
  hero: {
    institutionLine: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageCaption: string;
    imageAlt: string;
    metrics: Array<{ value: string; label: string }>;
  };
  about: {
    kicker: string;
    heading: string;
    mottoQuote: string;
    mottoAttribution: string;
    paragraphs: string[];
    milestonesHeading: string;
    milestones: TimelineMilestone[];
  };
  projects: {
    kicker: string;
    heading: string;
    intro: string;
    filters: Array<{ id: ProjectFilter; label: string }>;
    openProjectLabel: string;
    emptyFilterMessage: string;
    resetFilterLabel: string;
    modal: {
      closeLabel: string;
      problemHeading: string;
      architectureHeading: string;
      outcomeHeading: string;
      stackHeading: string;
      viewOnGithub: string;
    };
    items: ProjectItem[];
  };
  github: {
    heading: string;
    subheading: string;
    loadingText: string;
    emptyTitle: string;
    emptyDescription: string;
    errorRateLimit: string;
    errorNotFound: string;
    errorNetwork: string;
    retryLabel: string;
    visitProfileLabel: string;
    reposCountLabel: string;
    followersCountLabel: string;
    noDescriptionFallback: string;
    updatedLabel: string;
  };
  notes: {
    kicker: string;
    heading: string;
    intro: string;
    readArticleLabel: string;
    closeLabel: string;
    takeawayLabel: string;
    items: EngineeringNote[];
  };
  skills: {
    kicker: string;
    heading: string;
    intro: string;
    groups: SkillGroup[];
  };
  connect: {
    kicker: string;
    heading: string;
    description: string;
    linkedinTitle: string;
    linkedinSubtitle: string;
    githubTitle: string;
    githubSubtitle: string;
    emailLabel: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    openProfileLabel: string;
  };
  footer: {
    copyright: string;
    motto: string;
    location: string;
  };
}
