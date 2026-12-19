import { CONFIG, LANGUAGE_COLORS, FALLBACK_REPOS } from './config.js';

const cacheKey = (user) => `arrakis:repos:${user.toLowerCase()}`;

export function languageColor(language) {
  return LANGUAGE_COLORS[language] || LANGUAGE_COLORS.default;
}

function decorate(repo) {
  return {
    ...repo,
    color: languageColor(repo.language),
    updatedLabel: repo.updated ? relativeTime(repo.updated) : 'UNKNOWN',
  };
}

export function normalizeRepos(raw, limit = CONFIG.maxHarvesters) {
  return raw
    .filter((repo) => repo && !repo.fork && !repo.archived)
    .sort((a, b) => new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at))
    .slice(0, limit)
    .map((repo) =>
      decorate({
        name: repo.name,
        description: repo.description || 'Undocumented manifest. The desert keeps its secrets.',
        language: repo.language || 'Unknown',
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        size: repo.size || 0,
        updated: repo.pushed_at || repo.updated_at,
        url: repo.html_url,
        topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 6) : [],
      })
    );
}

export function getFallbackRepos(limit = CONFIG.maxHarvesters) {
  return FALLBACK_REPOS.slice(0, limit).map((repo) =>
    decorate({
      ...repo,
      topics: repo.topics || [],
    })
  );
}

export function relativeTime(iso) {
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return 'UNKNOWN';
  const diff = Math.max(0, Date.now() - then);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'JUST NOW';
  if (mins < 60) return `${mins}M AGO`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}H AGO`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}D AGO`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}MO AGO`;
  return `${Math.floor(months / 12)}Y AGO`;
}

function readCache(username) {
  try {
    const raw = localStorage.getItem(cacheKey(username));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.repos)) return null;
    if (Date.now() - parsed.fetchedAt > CONFIG.repoCacheTTL) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(username, repos) {
  try {
    localStorage.setItem(
      cacheKey(username),
      JSON.stringify({ repos, fetchedAt: Date.now() })
    );
  } catch {
    /* storage may be full or blocked — the desert still turns */
  }
}

export function clearRepoCache(username) {
  try {
    localStorage.removeItem(cacheKey(username));
  } catch {
    /* noop */
  }
}

/**
 * Fetch public repositories. Returns { repos, source, fetchedAt }.
 * source: 'live' | 'cache' | 'archive'
 */
export async function fetchRepos(username, { force = false } = {}) {
  const clean = String(username || '').trim().replace(/^@/, '');
  if (!/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(clean)) {
    throw new Error('That callsign does not look like a GitHub username.');
  }

  if (!force) {
    const cached = readCache(clean);
    if (cached) {
      return {
        repos: normalizeRepos(cached.repos),
        source: 'cache',
        fetchedAt: cached.fetchedAt,
        username: clean,
      };
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(clean)}/repos?per_page=100&sort=updated`,
      {
        signal: controller.signal,
        headers: { Accept: 'application/vnd.github+json' },
      }
    );

    if (!res.ok) {
      if (res.status === 404) throw new Error(`No GitHub outpost found for @${clean}.`);
      if (res.status === 403 || res.status === 429) {
        throw new Error('GitHub rate limit reached. The archive will serve for now.');
      }
      throw new Error(`GitHub answered ${res.status}. Using the archive.`);
    }

    const raw = await res.json();
    const repos = normalizeRepos(raw);

    if (!repos.length) {
      throw new Error('No public repositories found — only sand and silence.');
    }

    writeCache(clean, raw);
    return { repos, source: 'live', fetchedAt: Date.now(), username: clean };
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('GitHub took too long to answer. The archive will serve.');
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
