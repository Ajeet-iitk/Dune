import { CONFIG } from './config.js';
import { fetchRepos, fetchArchive, getFallbackRepos, relativeTime } from './github.js';

/* ============================================================
   ARRAKIS FIELD TERMINAL — harvesters, archive sync, manifests
   ============================================================ */

const $ = (id) => document.getElementById(id);
const USER_RE = /^[a-z\d](?:[a-z\d-]{0,38})$/i;
const STORE_USER = 'arrakis:username';

const esc = (value = '') =>
  String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const pad = (n, len = 2) => String(Math.max(0, Math.floor(Number(n) || 0))).padStart(len, '0');
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

function storeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage can be blocked; the desert still turns */
  }
}

function cleanUser(value) {
  return String(value || '').trim().replace(/^@+/, '');
}

function fmtSize(kb) {
  if (!Number.isFinite(kb)) return '0 KB';
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`;
  return `${Math.round(kb)} KB`;
}

function crawlerClass(kb) {
  if (kb < 1000) return 'SCOUT CLASS';
  if (kb < 12000) return 'CRAWLER CLASS';
  if (kb < 45000) return 'HEAVY CRAWLER';
  return 'CITY-CLASS';
}

function yieldScore(repo) {
  const footprint = clamp((Math.log10(1 + (repo.size || 0)) - 2) / 3.2, 0, 1);
  const score = 10 + footprint * 62 + (repo.stars || 0) * 14;
  return Math.round(clamp(score, 8, 100));
}

const CLASS_SCALE = { 'SCOUT CLASS': 0.84, 'CRAWLER CLASS': 0.95, 'HEAVY CRAWLER': 1.06, 'CITY-CLASS': 1.16 };

/* Top-down spice harvester, drawn like the ones crawling the dunes:
   twin treads, hull, livery-coloured hopper that fills with the repo's yield,
   cab and a spinning intake rotor. */
function machineSvg(fraction) {
  const f = clamp(fraction, 0.06, 1);
  const hopperH = 30;
  const fillH = Math.round(hopperH * f);
  const dust = [0, 1, 2, 3].map((i) => `<circle class="machine__dust machine__dust--${i}" cx="${24 - i * 8}" cy="${42 + (i % 2) * 14}" r="${3 - i * 0.4}"/>`).join('');
  return `<svg class="machine" viewBox="0 0 244 100" aria-hidden="true">
    <ellipse class="machine__shadow" cx="112" cy="92" rx="98" ry="6"/>
    ${dust}
    <g class="machine__rig">
      <g class="machine__tread">
        <rect class="tread__body" x="24" y="10" width="152" height="20" rx="10"/>
        <path class="tread__ticks" d="M36 20H164"/>
      </g>
      <g class="machine__tread">
        <rect class="tread__body" x="24" y="70" width="152" height="20" rx="10"/>
        <path class="tread__ticks" d="M36 80H164"/>
      </g>
      <rect class="machine__hull" x="34" y="24" width="126" height="52" rx="13"/>
      <rect class="machine__hopper-well" x="44" y="35" width="48" height="30" rx="7"/>
      <rect class="machine__hopper-fill" x="44" y="${35 + hopperH - fillH}" width="48" height="${fillH}" rx="6"/>
      <path class="machine__hopper-lines" d="M56 35v30M68 35v30M80 35v30"/>
      <rect class="machine__cab" x="102" y="37" width="38" height="26" rx="8"/>
      <rect class="machine__glass" x="124" y="41" width="12" height="18" rx="4"/>
      <path class="machine__pipe" d="M144 50h18"/>
      <rect class="machine__arm" x="158" y="41" width="28" height="18" rx="5"/>
      <g class="machine__rotor">
        <circle class="machine__rotor-ring" cx="200" cy="50" r="17"/>
        <path class="machine__rotor-blades" d="M200 33v34M183 50h34M188 38l24 24M212 38l-24 24"/>
        <circle class="machine__rotor-hub" cx="200" cy="50" r="4"/>
      </g>
    </g>
  </svg>`;
}

function cardHTML(repo, idx) {
  const color = repo.color || '#ff7a2f';
  const lang = repo.language || 'Unknown';
  const label = repo.updatedLabel || relativeTime(repo.updated);
  const liveKind = repo.liveKind === 'play' ? 'play' : 'open';
  const cls = crawlerClass(repo.size || 0);
  const yieldPct = yieldScore(repo);
  const cells = Array.from({ length: 10 }, (_, i) => `<i${i < Math.round(yieldPct / 10) ? ' class="on"' : ''}></i>`).join('');
  const liveAction = repo.liveUrl
    ? `<a class="repo-card__play" href="${esc(repo.liveUrl)}" target="_blank" rel="noopener" title="${liveKind === 'play' ? 'Play the live site' : 'Open the live site'}">
        <svg class="icon"><use href="#i-play"/></svg>${repo.liveLabel || (liveKind === 'play' ? 'Play' : 'Open')}
      </a>`
    : `<span class="repo-card__play is-off" aria-disabled="true" title="No live build published for this repository yet">
        <svg class="icon"><use href="#i-play"/></svg>Play
      </span>`;
  return `<article class="repo-card reveal" tabindex="0" role="group" aria-label="${esc(repo.name)} · GitHub repository harvester" data-repo="${esc(repo.name)}" style="--card-accent:${esc(color)};--machine-scale:${CLASS_SCALE[cls] || 1}">
    <div class="repo-card__bay">
      <span class="bay__id">H-<b>${pad(idx + 1)}</b></span>
      <span class="bay__class">${esc(cls)}</span>
      ${machineSvg(yieldPct / 100)}
    </div>
    <button class="repo-card__title" type="button" data-open>${esc(repo.name)}</button>
    <p class="repo-card__desc">${esc(repo.description || 'Undocumented manifest. The desert keeps its secrets.')}</p>
    <div class="repo-card__meta">
      <span class="lang-chip" style="--lang:${esc(color)}"><i></i>${esc(lang)}</span>
      <span class="repo-card__stat repo-card__stat--spice" title="Stars">★ ${Number(repo.stars) || 0}</span>
      <span class="repo-card__stat" title="Forks">FORKS ${Number(repo.forks) || 0}</span>
      <span class="repo-card__stat" title="Last push">${esc(label)}</span>
    </div>
    <div class="repo-card__gauge" title="Estimated spice yield: ${yieldPct}%" aria-label="Estimated spice yield ${yieldPct} percent">
      <span>HOPPER</span><span class="gauge__cells">${cells}</span><b>${yieldPct}%</b>
    </div>
    <div class="repo-card__actions">
      <span class="repo-card__links">
        ${liveAction}
        <a class="repo-card__open" href="${esc(repo.url)}" target="_blank" rel="noopener">GitHub <svg class="icon"><use href="#i-arrow-ur"/></svg></a>
      </span>
      <button class="repo-card__locate" type="button" data-locate="${esc(repo.name)}" title="Show this harvester in the desert">
        <svg class="icon"><use href="#i-locate"/></svg>Locate
      </button>
    </div>
  </article>`;
}

/* Pick a fresh random cast for the hero dunes; the gallery always shows every repo. */
function pickHomeRepos(repos) {
  const pool = repos.slice();
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const size = Math.max(1, Number(CONFIG.homeHarvesters) || 6);
  return pool.slice(0, size);
}

export function initHarvest({
  engine,
  audio,
  toast,
  sfx,
  openModal,
  closeModal,
  updateBodyLock,
  locate,
  smooth = 'smooth',
  observeReveal = () => {},
}) {
  const grid = $('repo-grid');
  const empty = $('harvest-empty');
  const filtersEl = $('lang-filters');
  const moreWrap = $('harvest-more');
  const moreBtn = $('harvest-more-btn');
  const moreMeta = $('harvest-more-meta');
  const batchSize = Math.max(3, Number(CONFIG.repoBatchSize) || 9);

  const syncWrap = document.querySelector('.sync');
  const syncBtn = $('sync-btn');
  const syncDot = $('sync-dot');
  const syncLabel = $('sync-label');

  const archiveChip = $('archive-chip');
  const archiveSource = $('archive-source');
  const archiveTime = $('archive-time');
  const archiveProfile = $('archive-profile');
  const archiveRefresh = $('archive-refresh');
  const footerGithub = $('footer-github');
  const githubForm = $('github-form');
  const githubInput = $('github-input');

  const settingsModal = $('settings-modal');
  const settingsForm = $('settings-form');
  const settingsUsername = $('settings-username');
  const settingsHint = $('settings-hint');
  const settingsReset = $('settings-reset');

  const drawer = $('repo-drawer');
  const drawerScrim = drawer.querySelector('.repo-drawer__scrim');
  const drawerCloseBtn = drawer.querySelector('.repo-drawer__head .btn-icon');
  const d = {
    id: $('drawer-id'),
    title: $('drawer-title'),
    desc: $('drawer-desc'),
    topics: $('drawer-topics'),
    livery: $('bp-livery'),
    liveryLabel: $('bp-label-livery'),
    stars: $('drawer-stars'),
    forks: $('drawer-forks'),
    size: $('drawer-size'),
    updated: $('drawer-updated'),
    language: $('drawer-language'),
    klass: $('drawer-class'),
    yieldLabel: $('drawer-yield-label'),
    yieldFill: $('drawer-yield-fill'),
    link: $('drawer-link'),
    live: $('drawer-live'),
    locate: $('drawer-locate'),
  };

  const initialUser = cleanUser(storeGet(STORE_USER) || CONFIG.githubUsername);
  const state = {
    repos: [],
    homeRepos: [],
    filter: 'all',
    visible: 0,
    source: 'archive',
    username: USER_RE.test(initialUser) ? initialUser : CONFIG.githubUsername,
    drawerRepo: null,
    syncSeq: 0,
  };
  let lastError = '';
  let drawerReturnFocus = null;
  let drawerFocusTimer = 0;

  /* ---------------- archive status ---------------- */

  function setChip(el, label, cls) {
    el.textContent = label;
    el.className = cls ? `chip ${cls}` : 'chip';
  }

  function setProfileLinks(user) {
    const url = `https://github.com/${user}`;
    archiveProfile.href = url;
    const span = archiveProfile.querySelector('span');
    if (span) span.textContent = `github.com/${user}`;
    footerGithub.href = url;
  }

  function setSyncBusy(user) {
    syncWrap.classList.add('is-busy');
    syncDot.className = 'sync__dot';
    syncLabel.textContent = `SYNCING @${String(user).toUpperCase()}…`;
    syncBtn.disabled = true;
    archiveRefresh.disabled = true;
    setChip(archiveChip, 'SYNCING', 'is-warn');
    archiveSource.textContent = `CONTACTING GITHUB API · @${user}`;
    archiveTime.textContent = 'PLEASE STAND BY';
    archiveTime.removeAttribute('title');
    archiveSource.removeAttribute('title');
  }

  function setSyncState(kind, extra = {}) {
    const count = extra.count ?? state.repos.length;
    const user = extra.user || state.username;
    const noun = `HARVESTER${count === 1 ? '' : 'S'}`;

    syncWrap.classList.remove('is-busy');
    syncBtn.disabled = false;
    archiveRefresh.disabled = false;
    archiveTime.removeAttribute('title');
    archiveSource.removeAttribute('title');

    if (kind === 'live') {
      syncDot.className = 'sync__dot is-live';
      syncLabel.textContent = `LIVE GITHUB · ${count} ${noun}`;
      setChip(archiveChip, 'LIVE', 'is-live');
      archiveSource.textContent = `LIVE FROM @${user} · ${count} PUBLIC REPO${count === 1 ? '' : 'S'}`;
      archiveTime.textContent = extra.fetchedAt
        ? `SYNCED ${relativeTime(new Date(extra.fetchedAt).toISOString())}`
        : 'JUST NOW';
    } else if (kind === 'cache') {
      syncDot.className = 'sync__dot is-live';
      syncLabel.textContent = `CACHED GITHUB · ${count} ${noun}`;
      setChip(archiveChip, 'CACHED', 'is-live');
      archiveSource.textContent = `LOCAL CACHE · @${user} · ${count} REPO${count === 1 ? '' : 'S'}`;
      archiveTime.textContent = extra.fetchedAt
        ? `FETCHED ${relativeTime(new Date(extra.fetchedAt).toISOString())}`
        : 'FROM CACHE';
    } else if (kind === 'error') {
      syncDot.className = 'sync__dot is-error';
      syncLabel.textContent = `ARCHIVE FALLBACK · ${count} ${noun}`;
      setChip(archiveChip, 'FALLBACK', 'is-error');
      archiveSource.textContent = `CACHED REPOS HOLDING · @${user}`;
      archiveTime.textContent = 'GITHUB UNREACHABLE';
      if (extra.error) {
        archiveTime.title = extra.error;
        archiveSource.title = extra.error;
      }
    } else if (kind === 'archive') {
      syncDot.className = 'sync__dot';
      syncLabel.textContent = `OFFLINE ARCHIVE · ${count} ${noun}`;
      setChip(archiveChip, 'ARCHIVE', 'is-warn');
      archiveSource.textContent = `OFFLINE ARCHIVE SERVING · @${extra.archiveUser || CONFIG.githubUsername}`;
      archiveTime.textContent = 'AWAITING SYNC';
    } else {
      syncDot.className = 'sync__dot';
      syncLabel.textContent = 'ARCHIVE READY · AWAITING SYNC';
      setChip(archiveChip, 'IDLE', '');
      archiveSource.textContent = 'NOT YET SYNCED';
      archiveTime.textContent = '—';
    }

    setProfileLinks(user);
    if (document.activeElement !== githubInput) githubInput.value = state.username;
  }

  /* ---------------- filters + cards ---------------- */

  function renderFilters() {
    const counts = new Map();
    for (const repo of state.repos) {
      const lang = repo.language || 'Unknown';
      counts.set(lang, (counts.get(lang) || 0) + 1);
    }
    const langs = Array.from(counts.keys()).sort(
      (a, b) => counts.get(b) - counts.get(a) || a.localeCompare(b)
    );

    const make = (value, label, count) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter${state.filter === value ? ' is-active' : ''}`;
      btn.dataset.lang = value;
      btn.setAttribute('aria-pressed', state.filter === value ? 'true' : 'false');
      btn.innerHTML = `${esc(label)}<span class="filter__count">${count}</span>`;
      return btn;
    };

    filtersEl.textContent = '';
    filtersEl.appendChild(make('all', 'ALL', state.repos.length));
    for (const lang of langs) {
      filtersEl.appendChild(make(lang, String(lang).toUpperCase(), counts.get(lang)));
    }
  }

  function filteredRepos() {
    return state.repos.filter(
      (repo) => state.filter === 'all' || (repo.language || 'Unknown') === state.filter
    );
  }

  function updateMoreButton(total) {
    if (!moreWrap || !moreBtn) return;
    const shown = Math.min(state.visible, total);
    const remaining = Math.max(0, total - shown);
    if (!total || remaining <= 0) {
      moreWrap.hidden = true;
      moreBtn.setAttribute('aria-expanded', 'true');
      return;
    }
    moreWrap.hidden = false;
    moreBtn.setAttribute('aria-expanded', 'false');
    if (moreMeta) moreMeta.textContent = `${shown} OF ${total} SHOWN · ${remaining} MORE`;
    moreBtn.setAttribute('aria-label', `See more harvesters, ${remaining} remaining`);
  }

  function renderCards() {
    const list = filteredRepos();
    state.visible = Math.min(batchSize, list.length);
    empty.hidden = list.length > 0;
    grid.innerHTML = '';
    if (!list.length) {
      updateMoreButton(0);
      return;
    }
    grid.innerHTML = list
      .slice(0, state.visible)
      .map((repo) => cardHTML(repo, state.repos.indexOf(repo)))
      .join('');
    observeReveal(grid);
    updateMoreButton(list.length);
  }

  function showMore() {
    const list = filteredRepos();
    const total = list.length;
    const prev = state.visible;
    if (prev >= total) return;
    state.visible = Math.min(total, prev + batchSize);
    const next = list.slice(prev, state.visible);
    if (next.length) {
      grid.insertAdjacentHTML(
        'beforeend',
        next.map((repo) => cardHTML(repo, state.repos.indexOf(repo))).join('')
      );
      observeReveal(grid);
    }
    updateMoreButton(total);
    sfx('tick');
  }

  const signature = (list) =>
    list.map((r) => `${r.name}|${r.updated}|${r.liveUrl}|${r.stars}`).join(';');

  function applyRepos(repos, kind, extra = {}) {
    state.repos = repos;
    state.source = kind;
    if (
      state.filter !== 'all' &&
      !repos.some((repo) => (repo.language || 'Unknown') === state.filter)
    ) {
      state.filter = 'all';
    }
    // Stable roster index (H-01…) shared by cards, drawer, tooltip and canvas labels.
    repos.forEach((repo, index) => {
      repo.rosterIndex = index;
    });
    state.homeRepos = pickHomeRepos(repos);
    engine.setRepos(state.homeRepos, repos);
    renderFilters();
    renderCards();
    setSyncState(kind, { ...extra, count: repos.length, user: extra.user || state.username });

    if (state.drawerRepo) {
      const still = repos.find((repo) => repo.name === state.drawerRepo.name);
      if (still) fillDrawer(still);
      else closeDrawer(false);
    }
    updateSettingsHint();
  }

  /* ---------------- GitHub sync ---------------- */

  async function sync(rawUser, { force = false, announce = false } = {}) {
    const clean = cleanUser(rawUser);
    if (!USER_RE.test(clean)) {
      lastError = 'That callsign does not look like a GitHub username.';
      if (announce) toast(lastError, 'warn');
      return false;
    }

    const seq = ++state.syncSeq;
    setSyncBusy(clean);

    try {
      const result = await fetchRepos(clean, { force });
      if (seq !== state.syncSeq) return false;
      const repos = result.repos || [];
      if (!repos.length) throw new Error(`No public repositories found for @${clean}.`);

      state.username = clean;
      storeSet(STORE_USER, clean);
      lastError = '';
      applyRepos(repos, result.source === 'live' ? 'live' : 'cache', {
        fetchedAt: result.fetchedAt,
        user: clean,
      });

      if (result.source === 'live') {
        toast(
          `GITHUB SYNC COMPLETE · ${repos.length} HARVESTER${repos.length === 1 ? '' : 'S'} UNLEASHED`,
          'success'
        );
        if (announce) sfx('spice');
      } else if (announce) {
        toast(`LOCAL CACHE LOADED · ${repos.length} HARVESTERS · @${clean}`, 'info');
      }
      return true;
    } catch (error) {
      if (seq !== state.syncSeq) return false;
      lastError = (error && error.message) || 'GitHub could not be reached.';

      if (!state.repos.length) {
        state.username = CONFIG.githubUsername;
        applyRepos(getFallbackRepos(), 'archive', { archiveUser: CONFIG.githubUsername });
      } else {
        setSyncState('error', { error: lastError, count: state.repos.length, user: state.username });
      }
      updateSettingsHint();
      toast(`${lastError} The archive holds the dunes.`, 'danger');
      return false;
    }
  }

  $('sync-btn').addEventListener('click', () => {
    audio.unlock();
    sync(state.username, { force: true, announce: true });
  });

  archiveRefresh.addEventListener('click', () => {
    audio.unlock();
    sync(state.username, { force: true, announce: true });
  });

  githubForm.addEventListener('submit', (event) => {
    event.preventDefault();
    audio.unlock();
    const next = cleanUser(githubInput.value);
    if (!USER_RE.test(next)) {
      toast('THAT CALLSIGN DOES NOT LOOK LIKE A GITHUB USERNAME.', 'warn');
      githubInput.focus();
      return;
    }
    githubInput.blur();
    sync(next, { force: true, announce: true }).then((ok) => {
      if (ok) githubInput.value = state.username;
    });
  });

  filtersEl.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter');
    if (!btn) return;
    state.filter = btn.dataset.lang || 'all';
    renderFilters();
    renderCards();
    sfx('tick');
    const active = filtersEl.querySelector('.filter.is-active');
    if (active) active.focus({ preventScroll: true });
  });

  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      audio.unlock();
      showMore();
    });
  }

  /* ---------------- card interactions ---------------- */

  function findRepo(name) {
    return state.repos.find((repo) => repo.name === name) || null;
  }

  grid.addEventListener('mouseover', (event) => {
    const card = event.target.closest('.repo-card');
    if (card && card.dataset.repo) engine.setHighlight(card.dataset.repo, 4200);
  });

  grid.addEventListener('focusin', (event) => {
    const card = event.target.closest('.repo-card');
    if (card && card.dataset.repo) engine.setHighlight(card.dataset.repo, 5200);
  });

  grid.addEventListener('click', (event) => {
    const card = event.target.closest('.repo-card');
    if (!card) return;
    const name = card.dataset.repo;
    if (event.target.closest('[data-locate]')) {
      locate(name);
      return;
    }
    if (event.target.closest('a')) return; // let GitHub links open
    const repo = findRepo(name);
    if (repo) {
      sfx('tick');
      openDrawer(repo);
    }
  });

  grid.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('.repo-card');
    if (!card || event.target !== card) return;
    event.preventDefault();
    const repo = findRepo(card.dataset.repo);
    if (repo) {
      sfx('tick');
      openDrawer(repo);
    }
  });

  /* ---------------- harvester manifest drawer ---------------- */

  function fitDrawerTitle() {
    const el = d.title;
    const avail = el.clientWidth;
    if (!avail || !el.textContent) return;
    const previous = el.style.cssText;
    el.style.whiteSpace = 'nowrap';
    el.style.fontSize = '100px';
    const width100 = el.scrollWidth || 1;
    el.style.cssText = previous;
    if (width100 <= avail) return;
    const ideal = Math.min(43.2, (100 * avail) / width100);
    // Dune Rise is a wide display face: shrink long repo names so they stay on one line.
    if (ideal >= 17) {
      el.style.fontSize = `${(Math.floor(ideal * 100) / 100).toFixed(2)}px`;
      el.style.whiteSpace = 'nowrap';
    } else {
      el.style.fontSize = '17px';
      el.style.whiteSpace = '';
    }
  }

  function fillDrawer(repo) {
    const idx = state.repos.indexOf(repo);
    const color = repo.color || '#ff7a2f';
    const lang = repo.language || 'Unknown';
    const score = yieldScore(repo);

    d.id.textContent = `HARVESTER H-${pad(idx + 1)} // ${String(lang).toUpperCase()}`;
    d.title.textContent = repo.name;
    d.title.style.cssText = '';
    fitDrawerTitle();
    d.desc.textContent = repo.description || 'Undocumented manifest. The desert keeps its secrets.';
    d.link.href = repo.url || '#';

    const hasLive = Boolean(repo.liveUrl);
    d.live.hidden = !hasLive;
    if (hasLive) {
      d.live.href = repo.liveUrl;
      const play = repo.liveKind === 'play';
      const verb = play ? 'Play' : 'Open';
      const labelEl = d.live.querySelector('[data-live-label]');
      if (labelEl) labelEl.textContent = play ? 'Play live' : 'Open live site';
      d.live.setAttribute('aria-label', `${verb} ${repo.name} live site`);
    }
    d.link.classList.toggle('btn--primary', !hasLive);
    d.link.classList.toggle('btn--ghost', hasLive);

    d.topics.textContent = '';
    const topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 6) : [];
    const topicList = topics.length ? topics : ['no topics filed'];
    for (const topic of topicList) {
      const chip = document.createElement('span');
      chip.className = 'chip chip--tag';
      chip.textContent = topic;
      d.topics.appendChild(chip);
    }

    d.livery.setAttribute('fill', color);
    d.livery.setAttribute('fill-opacity', '0.36');
    d.liveryLabel.textContent = String(lang).toUpperCase().slice(0, 14);
    d.liveryLabel.setAttribute('fill', color);

    d.stars.textContent = String(Number(repo.stars) || 0);
    d.forks.textContent = String(Number(repo.forks) || 0);
    d.size.textContent = fmtSize(repo.size);
    d.updated.textContent = relativeTime(repo.updated);
    d.updated.title = repo.updated ? new Date(repo.updated).toUTCString() : '';
    d.language.textContent = lang;
    d.klass.textContent = crawlerClass(repo.size);
    d.yieldLabel.textContent = `${score}% EST. YIELD`;

    d.yieldFill.style.transition = 'none';
    d.yieldFill.style.width = '0%';
    requestAnimationFrame(() => {
      d.yieldFill.style.transition = '';
      d.yieldFill.style.width = `${score}%`;
    });

    d.locate.dataset.repo = repo.name;
  }

  function openDrawer(repo, { keepFocus = false } = {}) {
    if (!repo) return;
    const wasOpen = drawer.classList.contains('is-open');
    state.drawerRepo = repo;
    fillDrawer(repo);

    if (!wasOpen) {
      drawerReturnFocus = document.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      updateBodyLock();
    }
    // Re-fit once fonts/metrics settle (Dune Rise may finish loading after boot).
    window.requestAnimationFrame(() => {
      if (state.drawerRepo === repo) fitDrawerTitle();
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (state.drawerRepo === repo) fitDrawerTitle();
      });
    }
    if (!keepFocus) {
      window.clearTimeout(drawerFocusTimer);
      drawerFocusTimer = window.setTimeout(() => {
        if (drawer.classList.contains('is-open')) drawerCloseBtn.focus({ preventScroll: true });
      }, 60);
    }
  }

  function closeDrawer(restoreFocus = true) {
    if (!drawer.classList.contains('is-open')) return;
    window.clearTimeout(drawerFocusTimer);
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    state.drawerRepo = null;
    updateBodyLock();
    if (restoreFocus && drawerReturnFocus && typeof drawerReturnFocus.focus === 'function') {
      drawerReturnFocus.focus({ preventScroll: true });
    }
    if (restoreFocus) drawerReturnFocus = null;
  }

  drawerScrim.addEventListener('click', () => closeDrawer());

  window.addEventListener(
    'resize',
    () => {
      if (state.drawerRepo && drawer.classList.contains('is-open')) fitDrawerTitle();
    },
    { passive: true }
  );

  d.locate.addEventListener('click', () => {
    const name = d.locate.dataset.repo;
    closeDrawer(false);
    if (name) locate(name);
  });

  /* ---------------- settings modal ---------------- */

  function defaultSettingsHint() {
    return `Currently harvesting <b>@${esc(state.username)}</b>. Cached locally for 30 minutes.`;
  }

  function setSettingsHint(html, isError = false) {
    settingsHint.innerHTML = html;
    settingsHint.classList.toggle('is-error', Boolean(isError));
  }

  function updateSettingsHint() {
    if (!settingsModal.classList.contains('is-open')) return;
    if (lastError) {
      setSettingsHint(
        `Still harvesting <b>@${esc(state.username)}</b>. ${esc(lastError)}`,
        true
      );
    } else {
      setSettingsHint(defaultSettingsHint(), false);
    }
  }

  function openSettings() {
    settingsUsername.value = state.username;
    setSettingsHint(defaultSettingsHint(), false);
    openModal(settingsModal);
  }

  settingsUsername.addEventListener('input', () => {
    const typed = cleanUser(settingsUsername.value);
    if (!typed) {
      setSettingsHint(defaultSettingsHint(), false);
      return;
    }
    setSettingsHint(
      `Press <b>Sync harvesters</b> to summon <b>@${esc(typed)}</b>. Currently harvesting <b>@${esc(state.username)}</b>.`,
      false
    );
  });

  settingsReset.addEventListener('click', () => {
    settingsUsername.value = CONFIG.githubUsername;
    setSettingsHint(`Set to <b>@${esc(CONFIG.githubUsername)}</b>. Press Sync harvesters to reload.`, false);
    settingsUsername.focus();
  });

  settingsForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    audio.unlock();
    const next = cleanUser(settingsUsername.value);
    if (!USER_RE.test(next)) {
      setSettingsHint(
        'That callsign does not look like a GitHub username. Use letters, digits and hyphens.',
        true
      );
      settingsUsername.focus();
      return;
    }
    settingsUsername.value = next;
    setSettingsHint(`Contacting GitHub for <b>@${esc(next)}</b>…`, false);
    const submit = settingsForm.querySelector('button[type="submit"]');
    if (submit) submit.disabled = true;
    const ok = await sync(next, { force: true, announce: true });
    if (submit) submit.disabled = false;
    if (ok) {
      setSettingsHint(`Now harvesting <b>@${esc(state.username)}</b>.`, false);
      closeModal(settingsModal);
    } else {
      updateSettingsHint();
    }
  });

  /* ---------------- boot ---------------- */

  const boot = getFallbackRepos();
  applyRepos(boot, 'archive', { archiveUser: CONFIG.githubUsername, user: state.username });

  // Daily archive (kept fresh by a GitHub Action) beats the baked-in list if live GitHub is slow.
  fetchArchive(state.username).then((repos) => {
    if (repos && state.source === 'archive' && signature(repos) !== signature(state.repos)) {
      applyRepos(repos, 'archive', { archiveUser: state.username, user: state.username });
    }
  });
  sync(state.username, { force: false, announce: false });

  // Keep a long-open tab current: re-check every 30 min; only touch the desert if something changed.
  async function backgroundSync() {
    if (document.hidden) return;
    try {
      const result = await fetchRepos(state.username, { force: false });
      const repos = result.repos || [];
      if (repos.length && signature(repos) !== signature(state.repos)) {
        applyRepos(repos, 'live', { fetchedAt: result.fetchedAt, user: state.username });
        toast('NEW REPOSITORIES DETECTED · HARVESTERS UPDATED', 'success');
      }
    } catch {
      /* stay quiet; the next tick tries again */
    }
  }
  window.setInterval(backgroundSync, Math.max(60000, Number(CONFIG.repoCacheTTL) || 1800000));
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) backgroundSync();
  });

  return {
    openDrawer,
    closeDrawer,
    sync,
    openSettings,
    findRepo,
    getRepos: () => state.repos,
    getHomeRepos: () => state.homeRepos,
    getUsername: () => state.username,
    isDrawerOpen: () => drawer.classList.contains('is-open'),
  };
}
