import { CONFIG, LANGUAGE_COLORS, FALLBACK_REPOS } from './config.js';

const cacheKey = (user) => `arrakis:repos:${user.toLowerCase()}`;
const PLAY_HINT = /\b(game|games|play|playable|arcade|puzzle|platformer|fable|drift|quiz|trainer|runner|arcade-game)\b/i;

export function languageColor(language) {
  return LANGUAGE_COLORS[language] || LANGUAGE_COLORS.default;
}

function validHomepage(value) {
  const raw = typeof value === 'string' ? value.trim() : '';
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  if (/^[\w.-]+\.[a-z]{2,}(?::\d+)?(?:\/.*)?$/i.test(raw)) return `https://${raw}`;
  return '';
}

/* Resolve the live / playable site for a repository:
   explicit homepage → GitHub Pages URL (project page or <user>.github.io root). */
export function liveUrlFor(repo, fallbackUser = CONFIG.githubUsername) {
  const home = validHomepage(repo.homepage);
  if (home) return home;
  if (repo.hasPages || repo.has_pages) {
    const rawOwner = repo.owner;
    const owner =
      (typeof rawOwner === 'string' ? rawOwner : rawOwner && rawOwner.login) ||
      fallbackUser ||
      CONFIG.githubUsername;
    const user = String(owner).toLowerCase();
    const slug = String(repo.name || '');
    if (!slug) return '';
    if (slug.toLowerCase() === `${user}.github.io`) return `https://${user}.github.io/`;
    return `https://${user}.github.io/${encodeURIComponent(slug)}/`;
  }
  return '';
}

function liveKindFor(repo) {
  const hay = [repo.name, repo.description, ...(Array.isArray(repo.topics) ? repo.topics : [])]
    .filter(Boolean)
    .join(' ');
  return PLAY_HINT.test(hay) ? 'play' : 'open';
}

function decorate(repo) {
  const liveUrl = liveUrlFor(repo);
  const liveKind = liveUrl ? liveKindFor(repo) : '';
  return {
    ...repo,
    homepage: repo.homepage || '',
    hasPages: Boolean(repo.hasPages),
    liveUrl,
    liveKind,
    liveLabel: liveKind === 'play' ? 'Play' : liveKind === 'open' ? 'Open' : '',
    color: languageColor(repo.language),
    updatedLabel: repo.updated ? relativeTime(repo.updated) : 'UNKNOWN',
  };
}

export function normalizeRepos(raw, limit = Infinity) {
  if (!Array.isArray(raw)) return [];
  const filtered = raw
    .filter((repo) => repo && repo.name && !repo.fork && !repo.archived)
    .sort((a, b) => new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at));
  const bounded = Number.isFinite(limit) && limit > 0 ? filtered.slice(0, limit) : filtered;

  return bounded.map((repo) =>
    decorate({
      name: repo.name,
      description: repo.description || 'Undocumented manifest. The desert keeps its secrets.',
      language: repo.language || 'Unknown',
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      size: repo.size || 0,
      updated: repo.pushed_at || repo.updated_at,
      url: repo.html_url || `https://github.com/${(repo.owner && repo.owner.login) || CONFIG.githubUsername}/${repo.name}`,
      homepage: repo.homepage || '',
      hasPages: Boolean(repo.has_pages),
      owner: (repo.owner && repo.owner.login) || '',
      topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 6) : [],
    })
  );
}

export function getFallbackRepos(limit = Infinity) {
  return FALLBACK_REPOS.slice(0, Number.isFinite(limit) && limit > 0 ? limit : FALLBACK_REPOS.length).map((repo) =>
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

/* Daily-refreshed archive written by .github/workflows/update-repos.yml. */
export async function fetchArchive(username) {
  try {
    const res = await fetch(`data/repos.json?d=${new Date().toISOString().slice(0, 10)}`, { cache: 'no-cache' });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !Array.isArray(data.repos) || !data.repos.length) return null;
    if (String(data.username || '').toLowerCase() !== String(username).toLowerCase()) return null;
    return normalizeRepos(data.repos);
  } catch {
    return null;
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
 * Fetch every public repository (paged, 100 per page up to CONFIG.maxRepoPages).
 * Returns { repos, source, fetchedAt }.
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
  const timeout = setTimeout(() => controller.abort(), 16000);
  const maxPages = Math.max(1, Math.min(10, Number(CONFIG.maxRepoPages) || 5));
  const perPage = 100;

  try {
    const raw = [];
    for (let page = 1; page <= maxPages; page += 1) {
      let res;
      try {
        res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(clean)}/repos?per_page=${perPage}&sort=updated&page=${page}`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }
        );
      } catch (error) {
        if (page > 1 && raw.length) break; // keep earlier pages if a later one drops
        throw error;
      }

      if (!res.ok) {
        if (page > 1 && raw.length) break;
        if (res.status === 404) throw new Error(`No GitHub outpost found for @${clean}.`);
        if (res.status === 403 || res.status === 429) {
          throw new Error('GitHub rate limit reached. The archive will serve for now.');
        }
        throw new Error(`GitHub answered ${res.status}. Using the archive.`);
      }

      const batch = await res.json();
      if (!Array.isArray(batch)) {
        if (page > 1 && raw.length) break;
        throw new Error('GitHub returned an unexpected answer. Using the archive.');
      }
      raw.push(...batch);
      if (batch.length < perPage) break;
    }

    const seen = new Set();
    const unique = raw.filter((repo) => {
      if (!repo || !repo.name || seen.has(repo.name)) return false;
      seen.add(repo.name);
      return true;
    });
    const repos = normalizeRepos(unique);

    if (!repos.length) {
      throw new Error('No public repositories found — only sand and silence.');
    }

    writeCache(clean, unique);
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
