import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  formatReadTime,
  mapGitHubErrorKind,
  normalizeGitHubProfile,
  normalizeGitHubRepos,
  resolveLocale,
} from './portfolioLogic';
import type { ProjectItem } from '../types/portfolio';

test('resolveLocale resolves valid language codes and prefixes safely', () => {
  assert.equal(resolveLocale('en'), 'en');
  assert.equal(resolveLocale('sq'), 'sq');
  assert.equal(resolveLocale('de'), 'de');
  assert.equal(resolveLocale('sq-AL'), 'sq');
  assert.equal(resolveLocale('de-CH'), 'de');
  assert.equal(resolveLocale('fr'), 'en');
  assert.equal(resolveLocale(null), 'en');
});

test('filterProjects returns all or category-matched projects', () => {
  const sample: ProjectItem[] = [
    {
      id: 'p1',
      index: '01',
      category: 'llms',
      year: '2026',
      title: 'Agent',
      categoryLabel: 'LLMs',
      summary: 'Summary',
      problem: 'Problem',
      architecture: 'Arch',
      outcome: 'Outcome',
      stack: ['Python'],
    },
    {
      id: 'p2',
      index: '02',
      category: 'systems',
      year: '2026',
      title: 'Firmware',
      categoryLabel: 'Systems',
      summary: 'Summary',
      problem: 'Problem',
      architecture: 'Arch',
      outcome: 'Outcome',
      stack: ['C++'],
    },
  ];

  assert.equal(filterProjects(sample, 'all').length, 2);
  assert.deepEqual(
    filterProjects(sample, 'systems').map((p) => p.id),
    ['p2'],
  );
  assert.equal(filterProjects(sample, 'neural').length, 0);
});

test('formatReadTime outputs localized reading time labels', () => {
  assert.equal(formatReadTime(5, 'en'), '5 min read');
  assert.equal(formatReadTime(5, 'sq'), '5 min lexim');
  assert.equal(formatReadTime(5, 'de'), '5 Min. Lesezeit');
  assert.equal(formatReadTime(0, 'en'), '1 min read');
});

test('normalizeGitHubProfile parses valid API response and rejects malformed payloads', () => {
  const parsed = normalizeGitHubProfile({
    login: 'CodeKING-Tini',
    name: 'Altin Gashi',
    html_url: 'https://github.com/CodeKING-Tini',
    avatar_url: 'https://avatars.githubusercontent.com/u/1',
    public_repos: 0,
    followers: 3,
    bio: null,
  });

  assert.ok(parsed);
  assert.equal(parsed.login, 'CodeKING-Tini');
  assert.equal(parsed.name, 'Altin Gashi');
  assert.equal(parsed.publicRepos, 0);
  assert.equal(parsed.followers, 3);
  assert.equal(normalizeGitHubProfile(null), null);
});

test('normalizeGitHubRepos sorts descending by updated_at and handles empty or malformed items', () => {
  const repos = normalizeGitHubRepos([
    {
      id: 1,
      name: 'older-repo',
      description: 'First experiment',
      html_url: 'https://github.com/CodeKING-Tini/older-repo',
      language: 'Python',
      stargazers_count: 2,
      updated_at: '2026-09-01T10:00:00Z',
      fork: false,
    },
    { invalid: true },
    {
      id: 2,
      name: 'newer-repo',
      description: '   ',
      html_url: 'https://github.com/CodeKING-Tini/newer-repo',
      language: 'C++',
      stargazers_count: 5,
      updated_at: '2026-11-15T10:00:00Z',
      fork: false,
    },
  ]);

  assert.equal(repos.length, 2);
  assert.equal(repos[0].name, 'newer-repo');
  assert.equal(repos[0].description, null);
  assert.equal(repos[1].name, 'older-repo');
});

test('mapGitHubErrorKind classifies HTTP error codes correctly', () => {
  assert.equal(mapGitHubErrorKind(403), 'rate_limit');
  assert.equal(mapGitHubErrorKind(429), 'rate_limit');
  assert.equal(mapGitHubErrorKind(404), 'not_found');
  assert.equal(mapGitHubErrorKind(500), 'network');
});
