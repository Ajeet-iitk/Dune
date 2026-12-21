import { CONFIG } from './config.js';
import { AudioEngine } from './audio.js';
import { DesertEngine } from './desert.js';
import { SpiceField } from './spice.js';
import { initConsole } from './console.js';
import { initHarvest } from './harvest.js';
import { initFlares } from './flares.js';
import { initShip } from './ship.js';
import { initOrbit } from './orbit.js';

/* ============================================================
   ARRAKIS FIELD TERMINAL — interface controller
   ============================================================ */

const $ = (id) => document.getElementById(id);
const root = document.documentElement;

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SMOOTH = REDUCED ? 'auto' : 'smooth';
const STORE_THEME = 'arrakis:theme';

const pad = (n, len = 2) => String(Math.max(0, Math.floor(Number(n) || 0))).padStart(len, '0');
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

function storeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage can be blocked; the desert still turns */
  }
}

function crawlerClass(kb) {
  if (kb < 1000) return 'SCOUT CLASS';
  if (kb < 12000) return 'CRAWLER CLASS';
  if (kb < 45000) return 'HEAVY CRAWLER';
  return 'CITY-CLASS';
}

/* ---------------- element references ---------------- */

const nav = $('nav');
const cursorEl = $('cursor');
const tip = $('repo-tip');
const tipName = $('repo-tip-name');
const tipMeta = $('repo-tip-meta');
const armBanner = $('arm-banner');
const armCancel = $('arm-cancel');
const wormSign = $('worm-sign');
const wormSignText = $('worm-sign-text');
const toastsEl = $('toasts');
const themeToggle = $('theme-toggle');
const settingsOpen = $('settings-open');
const heroArm = $('hero-arm');
const menu = $('mobile-menu');
const menuOpen = $('menu-open');
const menuClose = $('menu-close');
const menuScrim = $('menu-scrim');
const settingsModal = $('settings-modal');
const manualModal = $('manual-modal');
const yearEl = $('year');
const duneToggle = $('dune-toggle');
const menuDune = $('menu-dune');
const duneExit = $('dune-exit');
const duneVeil = $('dune-veil');
const duneSaved = $('dune-saved');
const duneLost = $('dune-lost');
const duneScoreEl = $('dune-score');
const duneThumperBtn = $('dune-thumper');
const duneThumperLabel = $('dune-thumper-label');
const duneThumperCount = $('dune-thumper-count');
const themeVeil = $('theme-veil');
const duneLabels = document.querySelectorAll('[data-dune-label]');

const stat = {
  spice: $('stat-spice'),
  harvesters: $('stat-harvesters'),
  worms: $('stat-worms'),
  lured: $('stat-lured'),
  thumpers: $('stat-thumpers'),
  wind: $('stat-wind'),
  coords: $('stat-coords'),
  windFill: $('wind-fill'),
};

/* ---------------- shared state ---------------- */

const audio = new AudioEngine();
let consoleUI = null;
let engine = null;
let spiceField = null;
let harvest = null;
let currentTheme = root.dataset.theme === 'night' ? 'night' : 'day';
let duneMode = false;
let duneVeilTimer = 0;
let themeVeilTimer = 0;
let themeReady = false;
let heroArmLabel = null;
let modalReturnFocus = null;
let menuReturnFocus = null;
let wormSignTimer = 0;
let hoverRepo = null;

const pointerPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
const cursor = { x: pointerPos.x, y: pointerPos.y, tx: pointerPos.x, ty: pointerPos.y, shown: false };

/* ---------------- toasts ---------------- */

const TOAST_KINDS = new Set(['info', 'success', 'warn', 'danger']);

function toast(message, kind = 'info') {
  if (!toastsEl) return;
  const tone = TOAST_KINDS.has(kind) ? kind : 'info';
  const el = document.createElement('div');
  el.className = `toast toast--${tone}`;
  el.setAttribute('role', tone === 'danger' || tone === 'warn' ? 'alert' : 'status');
  el.textContent = String(message);
  toastsEl.appendChild(el);

  while (toastsEl.children.length > 4) {
    const oldest = toastsEl.firstElementChild;
    if (oldest) oldest.remove();
    else break;
  }

  window.setTimeout(() => {
    if (!el.isConnected || el.classList.contains('is-out')) return;
    el.classList.add('is-out');
    window.setTimeout(() => el.remove(), 380);
  }, tone === 'danger' ? 4600 : 3800);
}

function sfx(name) {
  if (audio.ctx) audio.sfx(name);
}

/* ---------------- overlays: modals, body lock ---------------- */

function overlayOpen() {
  return Boolean(document.querySelector('.modal.is-open, .repo-drawer.is-open, .mobile-menu.is-open'));
}

function updateBodyLock() {
  if (overlayOpen()) document.body.dataset.locked = 'true';
  else delete document.body.dataset.locked;
}

function openModal(modal) {
  if (!modal) return;
  document.querySelectorAll('.modal.is-open').forEach((other) => {
    if (other !== modal) closeModal(other, false);
  });
  modalReturnFocus = document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  updateBodyLock();
  const focusTarget =
    modal.querySelector('[data-autofocus]') ||
    modal.querySelector('input:not([type="hidden"])') ||
    modal.querySelector('button');
  window.requestAnimationFrame(() => {
    if (modal.classList.contains('is-open') && focusTarget) focusTarget.focus({ preventScroll: true });
  });
}

function closeModal(modal, restore = true) {
  if (!modal || !modal.classList.contains('is-open')) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  updateBodyLock();
  if (restore) {
    const back = modalReturnFocus;
    modalReturnFocus = null;
    if (back && typeof back.focus === 'function' && document.contains(back)) {
      back.focus({ preventScroll: true });
    }
  }
}

/* ---------------- reveal on scroll ---------------- */

const revealObserver =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.06, rootMargin: '0px 0px -5% 0px' }
      )
    : null;

function observeReveal(rootNode = document) {
  const nodes =
    rootNode.matches && rootNode.matches('.reveal')
      ? [rootNode]
      : Array.from(rootNode.querySelectorAll('.reveal:not(.is-in)'));
  for (const node of nodes) {
    if (revealObserver) revealObserver.observe(node);
    else node.classList.add('is-in');
  }
}

/* ---------------- telemetry: collapsed until hover / focus / click ---------------- */

const telemetry = $('telemetry');
const telemetryHead = $('telemetry-head');
if (telemetry && telemetryHead) {
  const setTelemetry = (open) => {
    telemetry.classList.toggle('is-open', open);
    telemetryHead.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  telemetryHead.addEventListener('click', () => setTelemetry(!telemetry.classList.contains('is-open')));
  telemetryHead.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      setTelemetry(!telemetry.classList.contains('is-open'));
    }
  });
  document.addEventListener('pointerdown', (event) => {
    if (!telemetry.contains(event.target)) setTelemetry(false);
  });
}

/* ---------------- theme ---------------- */

function sweepThemeVeil() {
  if (REDUCED || !themeVeil) return;
  window.clearTimeout(themeVeilTimer);
  themeVeil.classList.remove('is-shifting');
  // restart the CSS animation
  void themeVeil.offsetWidth;
  themeVeil.classList.add('is-shifting');
  themeVeilTimer = window.setTimeout(() => themeVeil.classList.remove('is-shifting'), 2800);
}

function applyTheme(theme, { announce = false } = {}) {
  const next = theme === 'night' ? 'night' : 'day';
  const changed = currentTheme !== next;
  currentTheme = next;
  root.dataset.theme = next;
  storeSet(STORE_THEME, next);
  if (engine) engine.setTheme(next, { instant: !themeReady });

  const night = next === 'night';
  themeToggle.setAttribute('aria-label', night ? 'Switch to day mode' : 'Switch to night mode');
  themeToggle.title = night ? 'Day mode (N)' : 'Night mode (N)';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', night ? '#0c0b17' : '#191108');

  if (announce && changed) {
    sweepThemeVeil();
    toast(
      night
        ? 'NIGHTFALL · THE TWO MOONS RISE OVER ARRAKIS'
        : 'DAYBREAK · THE SUN RETURNS TO THE DUNES',
      'info'
    );
    sfx('tick');
  }
}

function toggleTheme() {
  applyTheme(currentTheme === 'night' ? 'day' : 'night', { announce: true });
}

/* ---------------- dune mode ---------------- */

function sweepDuneVeil() {
  if (REDUCED || !duneVeil) return;
  window.clearTimeout(duneVeilTimer);
  duneVeil.classList.remove('is-sweeping');
  void duneVeil.offsetWidth;
  duneVeil.classList.add('is-sweeping');
  duneVeilTimer = window.setTimeout(() => duneVeil.classList.remove('is-sweeping'), 1850);
}

const COARSE = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

function lockLandscape() {
  try {
    const el = document.documentElement;
    const go = el.requestFullscreen && !document.fullscreenElement ? el.requestFullscreen() : Promise.resolve();
    Promise.resolve(go)
      .then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape'))
      .catch(() => {});
  } catch (e) { /* unsupported */ }
}

function unlockLandscape() {
  try {
    if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  } catch (e) { /* unsupported */ }
}

function setDuneMode(on, { announce = true } = {}) {
  const next = Boolean(on);
  if (next === duneMode) return;

  if (next) {
    if (menu.classList.contains('is-open')) closeMenu(false);
    const openModalEl = document.querySelector('.modal.is-open');
    if (openModalEl) closeModal(openModalEl, false);
    if (harvest && harvest.isDrawerOpen()) harvest.closeDrawer(false);
    if (engine && engine.armed) engine.setArmed(false);
    if (hoverRepo) handleHover(null);
  }

  duneMode = next;
  root.classList.toggle('dune-mode', next);
  document.body.classList.toggle('dune-mode', next);
  if (next) document.body.dataset.locked = 'true';
  else updateBodyLock();

  if (engine) engine.setDune(next);
  if (next) sweepDuneVeil();
  if (COARSE && window.innerWidth < 1000) {
    if (next) lockLandscape();
    else unlockLandscape();
  }

  for (const btn of [duneToggle, menuDune]) {
    if (btn) btn.setAttribute('aria-pressed', next ? 'true' : 'false');
  }
  duneLabels.forEach((el) => {
    el.textContent = next ? 'Exit Dune mode' : 'Enter Dune mode';
  });
  if (duneToggle) duneToggle.title = next ? 'Exit Dune mode (D)' : 'Dune mode (D)';

  if (announce) {
    if (!next) toast('THE DESERT RECEDES · INTERFACE RESTORED', 'info');
    sfx('tick');
  }
}

/* ---------------- survival mini-game ---------------- */

const gHud = $('game-hud');
const gOver = $('game-over');
const gEls = {
  reserve: $('g-reserve'), hold: $('g-hold'), spice: $('g-spice'), time: $('g-time'), sky: $('g-sky'),
  noise: $('g-noise'), boost: $('g-boost'), th: $('g-thumpers'), danger: $('g-danger'),
};
let surviving = false;
const fmtTime = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

function setSurviving(on) {
  surviving = on;
  root.classList.toggle('is-surviving', on);
  gHud.hidden = !on;
  if (on) gOver.hidden = true;
}

const gBrief = $('game-brief');

function startSurvival() {
  if (surviving) return;
  gOver.hidden = true;
  gBrief.hidden = false;
  window.setTimeout(() => $('gb-go').focus(), 30);
}

function launchSurvival() {
  gBrief.hidden = true;
  if (!duneMode) {
    setDuneMode(true, { announce: false });
    window.setTimeout(() => { if (duneMode && engine) engine.startGame(); }, 1300);
  } else if (engine) engine.startGame();
}

function handleGame(g) {
  if (!g) { setSurviving(false); return; }
  if (g.over) return;
  if (!surviving) setSurviving(true);
  gEls.reserve.style.width = `${Math.max(0, Math.min(100, g.reserve))}%`;
  gEls.reserve.classList.toggle('is-low', g.reserve < 25);
  setStat(gEls.spice, 'g-spice', `${g.spice}/${g.cap}`);
  gEls.hold.style.width = `${Math.min(100, (g.spice / g.cap) * 100)}%`;
  gEls.hold.classList.toggle('is-full', g.spice >= g.cap);
  setStat(gEls.time, 'g-time', fmtTime(g.time));
  setStat(gEls.th, 'g-th', String(g.thumpers));
  const sky = g.dropping ? 'CARRYALL DELIVERING' : g.stun ? 'STUNNED' : g.extract === 'lift' ? 'HOLD STILL' : g.extract ? 'CARRYALL INBOUND' : g.storm === 'storm' ? 'SANDSTORM' : g.storm === 'warn' ? 'STORM INBOUND' : g.night ? 'NIGHT' : 'DAY';
  setStat(gEls.sky, 'g-sky', sky);
  gEls.sky.classList.toggle('is-alert', g.storm === 'warn' || g.storm === 'storm' || !!g.extract || g.stun);
  const nz = g.noise > 0.66 ? 'LOUD' : g.noise > 0.33 ? 'NOISY' : 'QUIET';
  setStat(gEls.noise, 'g-noise', nz);
  gEls.noise.classList.toggle('is-alert', g.noise > 0.66);
  setStat(gEls.boost, 'g-boost', g.boostReady ? 'BOOST READY' : 'BOOST…');
  gEls.danger.classList.toggle('is-on', g.danger > 0.35);
  gHud.classList.toggle('is-armed', !!g.armed);
}

function handleGameEnd(result) {
  if (!result) { setSurviving(false); return; }
  setSurviving(false);
  const win = result.reason === 'win';
  const score = Math.floor(result.spice);
  let best = 0;
  let fresh = false;
  try {
    if (win) {
      best = Number(localStorage.getItem('arrakis:fastest')) || 0;
      fresh = !best || result.time < best;
      if (fresh) { best = result.time; localStorage.setItem('arrakis:fastest', String(best)); }
    } else {
      best = Number(localStorage.getItem('arrakis:best')) || 0;
      fresh = score > best;
      if (fresh) { best = score; localStorage.setItem('arrakis:best', String(best)); }
    }
  } catch (e) { /* ignore */ }
  const titles = {
    win: ['HOLD FULL · CARRYALL HOME', 'The spice is home', 'The Carryall lifts you clear of the sand. The Guild will remember this run.'],
    devoured: ['DEVOURED BY SHAI-HULUD', 'Shai-Hulud claims the crawler', 'The sand rolled, the maw opened, and the Guild lost another machine.'],
    reserve: ['FUEL EXHAUSTED', 'Dry tanks, silent engines', 'The fuel ran out far from any bloom. The sand keeps what it is given.'],
  };
  const t = titles[result.reason] || titles.reserve;
  $('go-kicker').textContent = t[0];
  $('go-title').textContent = t[1];
  $('go-line').textContent = t[2];
  $('go-time').textContent = fmtTime(result.time);
  $('go-spice').textContent = `${score}/${result.cap || 1000}`;
  $('go-best-l').textContent = win ? 'FASTEST' : 'BEST HOLD';
  $('go-best').textContent = win ? fmtTime(best) : String(best);
  $('go-badge').textContent = win ? 'NEW FASTEST RUN' : 'NEW RECORD';
  $('go-badge').hidden = !(fresh && (win || score > 0));
  gOver.classList.toggle('is-win', win);
  gOver.hidden = false;
}

const CAM_NAMES = { top: 'OVERVIEW', tilt: 'TILTED VIEW', iso: 'ISOMETRIC · CORNER VIEW', low: 'LOW ANGLE · ON THE DUNES', chase: 'CHASE CAM', fpv: 'FIRST PERSON · A/D TURN · W DRIVE · T THUMPER AHEAD', cine: 'CINEMATIC' };
function cycleCamera() {
  if (!engine || !duneMode) return;
  const m = engine.cycleCamera();
  toast(`CAMERA · ${CAM_NAMES[m] || m}`, 'info');
}

function toggleDune() {
  setDuneMode(!duneMode);
}

/* ---------------- stats + worm sign ---------------- */

const statCache = {};

function setStat(el, key, value) {
  if (!el || statCache[key] === value) return;
  statCache[key] = value;
  el.textContent = value;
}

function pulseScore(kind) {
  duneScoreEl.classList.remove('is-saved', 'is-lost');
  void duneScoreEl.offsetWidth;
  duneScoreEl.classList.add(kind === 'saved' ? 'is-saved' : 'is-lost');
}

function updateStats(s) {
  if (!s) return;
  setStat(stat.spice, 'spice', pad(s.spice, 4));
  setStat(stat.harvesters, 'harvesters', pad(s.harvesters, 2));
  setStat(stat.worms, 'worms', pad(s.worms, 2));
  setStat(stat.lured, 'lured', String(s.lured || 0));
  setStat(stat.thumpers, 'thumpers', `${s.thumpers}/${s.maxThumpers}`);
  if (duneThumperCount) setStat(duneThumperCount, 'duneThumpers', `${s.thumpers}/${s.maxThumpers}`);
  setStat(stat.wind, 'wind', String(s.wind));
  if (duneSaved && statCache.saved !== s.saved) {
    if (statCache.saved !== undefined && duneScoreEl) pulseScore('saved');
    setStat(duneSaved, 'saved', pad(s.saved || 0, 2));
  }
  if (duneLost && statCache.lost !== s.lost) {
    if (statCache.lost !== undefined && duneScoreEl) pulseScore('lost');
    setStat(duneLost, 'lost', pad(s.lost || 0, 2));
  }

  const windPct = clamp(Math.round((Number(s.wind) / 70) * 100), 6, 100);
  if (statCache.windPct !== windPct) {
    statCache.windPct = windPct;
    if (stat.windFill) stat.windFill.style.width = `${windPct}%`;
  }

  const cx = pad(clamp(Number(s.x) || 0, 0, 9999), 4);
  const cy = pad(clamp(Number(s.y) || 0, 0, 9999), 4);
  setStat(stat.coords, 'coords', `X:${cx} Y:${cy}`);
}

function showWormSign(text) {
  wormSignText.textContent = text || 'WORM SIGN';
  wormSign.classList.add('is-on');
  wormSign.setAttribute('aria-hidden', 'false');
  window.clearTimeout(wormSignTimer);
  wormSignTimer = window.setTimeout(() => {
    wormSign.classList.remove('is-on');
    wormSign.setAttribute('aria-hidden', 'true');
  }, 2100);
}

/* ---------------- harvester hover tip ---------------- */

function placeTip() {
  if (!hoverRepo) return;
  const margin = 12;
  const tw = tip.offsetWidth || 250;
  const th = tip.offsetHeight || 48;
  let x = pointerPos.x + 18;
  let y = pointerPos.y + 22;
  if (x + tw + margin > window.innerWidth) x = pointerPos.x - tw - 16;
  if (y + th + margin > window.innerHeight) y = pointerPos.y - th - 14;
  tip.style.left = `${Math.max(margin, x)}px`;
  tip.style.top = `${Math.max(margin, y)}px`;
  tip.style.transform = 'none';
}

function handleHover(repo) {
  hoverRepo = repo || null;
  const on = Boolean(repo);
  tip.classList.toggle('is-on', on);
  tip.setAttribute('aria-hidden', on ? 'false' : 'true');
  cursorEl.classList.toggle('is-hover', on);
  if (repo) {
    const list = (engine && engine.repos) || [];
    const idx = Number.isInteger(repo.rosterIndex)
      ? repo.rosterIndex
      : list.findIndex((item) => item.name === repo.name);
    tipName.textContent = repo.name;
    tipMeta.textContent = `H-${pad(idx + 1)} · ${String(repo.language || 'UNKNOWN').toUpperCase()} · ★ ${Number(repo.stars) || 0} · ${crawlerClass(repo.size || 0)}`;
    placeTip();
  }
}

function handleSelectRepo(repo) {
  sfx('tick');
  if (harvest) harvest.openDrawer(repo);
}

/* ---------------- thumper controls ---------------- */

function handleModeChange(armed) {
  const on = Boolean(armed);
  armBanner.classList.toggle('is-armed', on);
  cursorEl.classList.toggle('is-armed', on);
  heroArm.classList.toggle('is-armed', on);
  heroArm.setAttribute('aria-pressed', on ? 'true' : 'false');
  if (duneThumperBtn) {
    duneThumperBtn.classList.toggle('is-armed', on);
    duneThumperBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  if (duneThumperLabel) duneThumperLabel.textContent = on ? 'Click the sand' : 'Plant thumper';
  if (heroArmLabel) heroArmLabel.textContent = on ? 'Armed · click the dunes' : 'Plant a thumper';
}

function handleWarn(on) {
  cursorEl.classList.toggle('is-warn', Boolean(on));
  const label = cursorEl.querySelector('.cursor__label');
  if (label && !cursorEl.classList.contains('is-digging')) label.textContent = on ? 'WORMS NEAR' : 'PLANT';
}

function handleDig(on) {
  cursorEl.classList.toggle('is-digging', Boolean(on));
  const label = cursorEl.querySelector('.cursor__label');
  if (label) label.textContent = on ? 'DIGGING' : 'PLANT';
}

function setArmed(armed, { quiet = false } = {}) {
  if (!engine) return;
  const next = Boolean(armed);
  if (next && window.scrollY > engine.h * 0.9) {
    window.scrollTo({ top: 0, behavior: SMOOTH });
  }
  engine.setArmed(next);
  if (!quiet) {
    toast(next ? 'THUMPER ARMED · CLICK THE DUNES TO PLANT' : 'THUMPER DISARMED', next ? 'warn' : 'info');
    sfx('tick');
  }
}

function toggleArm() {
  setArmed(!engine.armed);
}

const flares = initFlares(document.getElementById('ai-flares'), { isDune: () => duneMode });

function summon() {
  if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: SMOOTH });
  engine.summonWorm();
}

function gust() {
  if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: SMOOTH });
  engine.gust();
}

/* ---------------- harvester locator ---------------- */

function locate(name) {
  if (!name || !engine) return;
  let repo = (engine.repos || []).find((item) => item.name === name);
  if (!repo && engine.roster) repo = engine.roster.find((item) => item.name === name);
  if (!repo && harvest) repo = harvest.findRepo(name);
  if (!repo) return;
  // Repos outside the active cast join the dunes on demand.
  if (!engine.repos.some((item) => item.name === name)) {
    if (typeof engine.addHarvester === 'function') engine.addHarvester(repo);
  }
  window.scrollTo({ top: 0, behavior: SMOOTH });
  engine.setHighlight(name, 6500);
  sfx('tick');
  toast(`HARVESTER ${String(name).toUpperCase()} PINGED · FOLLOW THE BEACON`, 'info');
}

async function exploreAudio() {
  const wasPlaying = audio.playing;
  await consoleUI.togglePlay();
  if (!wasPlaying && audio.playing) {
    const ostMode = audio.mode === 'ost' && audio.loadedOst;
    const title = ostMode ? audio.ostTitle || CONFIG.music.title : CONFIG.music.generatedTitle;
    toast(`SOUND ON · ${String(title).toUpperCase()}`, 'info');
  }
}

/* ---------------- mobile menu ---------------- */

function openMenu() {
  menuReturnFocus = document.activeElement;
  menu.classList.add('is-open');
  menu.setAttribute('aria-hidden', 'false');
  menuOpen.setAttribute('aria-expanded', 'true');
  updateBodyLock();
  window.requestAnimationFrame(() => menuClose.focus({ preventScroll: true }));
}

function closeMenu(restore = true) {
  if (!menu.classList.contains('is-open')) return;
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  menuOpen.setAttribute('aria-expanded', 'false');
  updateBodyLock();
  if (restore) {
    const back = menuReturnFocus;
    menuReturnFocus = null;
    if (back && typeof back.focus === 'function' && document.contains(back)) {
      back.focus({ preventScroll: true });
    }
  }
}

/* ---------------- navigation + scrollspy ---------------- */

const SECTION_IDS = ['desert', 'harvest', 'explore', 'orbit', 'transmission'];
const navLinks = new Map(
  SECTION_IDS.map((id) => [id, document.querySelector(`.nav__link[data-nav="${id}"]`)])
);
let scrollTick = false;

function runScroll() {
  scrollTick = false;
  nav.classList.toggle('is-scrolled', window.scrollY > 24);

  let active = 'desert';
  const probe = window.innerHeight * 0.36;
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= probe) active = id;
  }
  if (Math.ceil(window.innerHeight + window.scrollY) >= root.scrollHeight - 2) {
    active = 'transmission';
  }

  navLinks.forEach((link, id) => {
    if (!link) return;
    const on = id === active;
    link.classList.toggle('is-active', on);
    if (on) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function onScroll() {
  if (scrollTick) return;
  scrollTick = true;
  window.requestAnimationFrame(runScroll);
}

/* ---------------- pointer: custom reticle + tooltip ---------------- */

window.addEventListener(
  'pointermove',
  (event) => {
    pointerPos.x = event.clientX;
    pointerPos.y = event.clientY;
    cursor.tx = event.clientX;
    cursor.ty = event.clientY;
    if (!cursor.shown && event.pointerType !== 'touch') {
      cursor.shown = true;
      cursor.x = event.clientX;
      cursor.y = event.clientY;
      cursorEl.classList.add('is-on');
    }
    if (hoverRepo) placeTip();
  },
  { passive: true }
);

document.addEventListener('mouseout', (event) => {
  if (!event.relatedTarget) {
    cursor.shown = false;
    cursorEl.classList.remove('is-on');
  }
});

window.addEventListener('blur', () => {
  cursor.shown = false;
  cursorEl.classList.remove('is-on');
});

/* ---------------- keyboard ---------------- */

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function activeOverlayContainer() {
  const modal = document.querySelector('.modal.is-open .modal__panel');
  if (modal) return modal;
  if (harvest && harvest.isDrawerOpen()) return document.querySelector('.repo-drawer__panel');
  if (menu.classList.contains('is-open')) return menu.querySelector('.mobile-menu__panel');
  return null;
}

function isTyping(target) {
  if (!target || !target.tagName) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    const container = activeOverlayContainer();
    if (!container) return;
    const nodes = Array.from(container.querySelectorAll(FOCUSABLE)).filter(
      (el) => el.getClientRects().length > 0
    );
    if (!nodes.length) {
      event.preventDefault();
      return;
    }
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    const active = document.activeElement;
    if (event.shiftKey) {
      if (active === first || !container.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !container.contains(active)) {
      event.preventDefault();
      first.focus();
    }
    return;
  }

  if (event.key === 'Escape') {
    const openModalEl = document.querySelector('.modal.is-open');
    if (openModalEl) {
      event.preventDefault();
      closeModal(openModalEl);
      return;
    }
    if (menu.classList.contains('is-open')) {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (harvest && harvest.isDrawerOpen()) {
      event.preventDefault();
      harvest.closeDrawer();
      return;
    }
    if (!gBrief.hidden) { event.preventDefault(); gBrief.hidden = true; return; }
    if (!gOver.hidden) { event.preventDefault(); gOver.hidden = true; return; }
    if (surviving) { event.preventDefault(); if (engine) engine.endGame(); return; }
    if (duneMode) {
      event.preventDefault();
      // first ESC lowers an armed thumper, the next one leaves Dune mode
      if (engine && engine.armed) setArmed(false);
      else setDuneMode(false);
      return;
    }
    if (engine && engine.armed) {
      event.preventDefault();
      setArmed(false);
    }
    return;
  }

  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (isTyping(event.target)) return;

  const key = event.key;

  if (key === ' ' || event.code === 'Space') {
    if (
      event.target.closest &&
      event.target.closest('a, button, input, select, textarea, [role="button"], .repo-card, [contenteditable="true"]')
    ) {
      return;
    }
    event.preventDefault();
    consoleUI.togglePlay();
    return;
  }

  if (key === '?') {
    event.preventDefault();
    const openModalEl = document.querySelector('.modal.is-open');
    if (openModalEl === manualModal) closeModal(manualModal);
    else if (!openModalEl) openModal(manualModal);
    return;
  }

  switch (key.toLowerCase()) {
    case 'v':
      event.preventDefault();
      cycleCamera();
      break;
    case 'c':
      event.preventDefault();
      document.getElementById('ship-open')?.click();
      break;
    case 't':
      event.preventDefault();
      toggleArm();
      break;
    case 'w':
      event.preventDefault();
      summon();
      break;
    case 'g':
      event.preventDefault();
      gust();
      break;
    case 'n':
      event.preventDefault();
      toggleTheme();
      break;
    case 'd':
      event.preventDefault();
      toggleDune();
      break;
    case 'm':
      event.preventDefault();
      audio.unlock();
      audio.toggleMute();
      toast(audio.muted ? 'SOUND MUTED' : 'SOUND RESTORED', 'info');
      break;
    default:
      break;
  }
});

/* ---------------- delegated clicks ---------------- */

document.addEventListener('click', (event) => {
  const duneBtn = event.target.closest('[data-dune-toggle], #dune-exit');
  if (duneBtn) {
    event.preventDefault();
    if (duneBtn.id === 'dune-exit') setDuneMode(false);
    else toggleDune();
    return;
  }

  if (event.target.closest('#dune-cam')) { cycleCamera(); return; }
  if (event.target.closest('#dune-survive')) { startSurvival(); return; }
  if (event.target.closest('#game-thumper')) { if (engine) engine.gameArm(); return; }
  if (event.target.closest('#game-quit')) { if (engine) engine.endGame(); return; }
  if (event.target.closest('#rotate-lock')) { lockLandscape(); return; }
  if (event.target.closest('#gb-go')) { launchSurvival(); return; }
  if (event.target.closest('#gb-cancel')) { gBrief.hidden = true; return; }
  if (event.target.closest('#go-retry')) { gOver.hidden = true; if (engine) engine.startGame({ fresh: true }); return; }
  if (event.target.closest('#go-exit')) { gOver.hidden = true; return; }

  if (event.target.closest('#dune-thumper')) { toggleArm(); return; }
  if (event.target.closest('#dune-worm')) { summon(); return; }
  if (event.target.closest('#dune-gust')) { gust(); return; }

  const modalClose = event.target.closest('[data-close-modal]');
  if (modalClose) {
    closeModal(modalClose.closest('.modal'));
    return;
  }

  if (event.target.closest('[data-close-drawer]')) {
    if (harvest) harvest.closeDrawer();
    return;
  }

  const footerBtn = event.target.closest('[data-footer-action]');
  if (footerBtn) {
    const action = footerBtn.dataset.footerAction;
    if (action === 'manual') openModal(manualModal);
    else if (action === 'settings' && harvest) harvest.openSettings();
    else if (action === 'top') {
      window.scrollTo({ top: 0, behavior: SMOOTH });
      sfx('tick');
    }
    return;
  }

  const exploreBtn = event.target.closest('[data-action]');
  if (exploreBtn) {
    const action = exploreBtn.dataset.action;
    if (action === 'gust') gust();
    else if (action === 'arm') setArmed(true);
    else if (action === 'summon') summon();
    else if (action === 'theme') toggleTheme();
    else if (action === 'harvest') $('harvest').scrollIntoView({ behavior: SMOOTH, block: 'start' });
    else if (action === 'audio') exploreAudio();
    else if (action === 'sync' && harvest) harvest.sync(harvest.getUsername(), { force: true, announce: true });
    else if (action === 'manual') openModal(manualModal);
    else if (action === 'dune') {
      if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: SMOOTH });
      setDuneMode(true);
    } else if (action === 'raid') {
      if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: SMOOTH });
      engine.raid();
    } else if (action === 'hunt') {
      if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: SMOOTH });
      engine.callHunt();
    } else if (action === 'machine') flares.burst(7);
    return;
  }

  if (event.target.closest('[data-menu-link]')) closeMenu(false);
});

/* ---------------- frame loop ---------------- */

let lastFrame = performance.now();

function frame(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
  lastFrame = now;

  if (cursor.shown) {
    const k = 1 - Math.exp(-dt * 24);
    cursor.x += (cursor.tx - cursor.x) * k;
    cursor.y += (cursor.ty - cursor.y) * k;
    cursorEl.style.transform = `translate3d(${cursor.x.toFixed(1)}px, ${cursor.y.toFixed(1)}px, 0)`;
  }

  if (consoleUI) consoleUI.tick(now);
  window.requestAnimationFrame(frame);
}

/* ---------------- explicit control bindings ---------------- */

themeToggle.addEventListener('click', toggleTheme);
heroArm.addEventListener('click', toggleArm);
armCancel.addEventListener('click', () => {
  if (engine && engine.armed) setArmed(false);
});
settingsOpen.addEventListener('click', () => {
  if (harvest) harvest.openSettings();
});

menuOpen.addEventListener('click', () => {
  if (menu.classList.contains('is-open')) closeMenu();
  else openMenu();
});
menuClose.addEventListener('click', () => closeMenu());
menuScrim.addEventListener('click', () => closeMenu());
$('menu-arm').addEventListener('click', () => {
  closeMenu(false);
  window.requestAnimationFrame(() => setArmed(true));
});
$('menu-theme').addEventListener('click', () => {
  closeMenu(false);
  toggleTheme();
});
$('menu-manual').addEventListener('click', () => {
  closeMenu(false);
  openModal(manualModal);
});

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });

/* ---------------- boot ---------------- */

consoleUI = initConsole(audio, { toast });

engine = new DesertEngine($('desert-canvas'), {
  audio,
  onSelectRepo: handleSelectRepo,
  onToast: toast,
  onStats: updateStats,
  onHover: handleHover,
  onModeChange: handleModeChange,
  onWormSign: showWormSign,
  onDig: handleDig,
  onWarn: handleWarn,
  onGame: handleGame,
  onGameEnd: handleGameEnd,
});
spiceField = new SpiceField($('spice-canvas'), { engine });

harvest = initHarvest({
  engine,
  audio,
  toast,
  sfx,
  openModal,
  closeModal,
  updateBodyLock,
  locate,
  smooth: SMOOTH,
  observeReveal,
});

function init() {
  yearEl.textContent = String(new Date().getFullYear());

  const orbit = initOrbit({
    canvas: $('orbit-canvas'),
    getRepos: () => (engine && engine.repos) || [],
    onSelect: handleSelectRepo,
    hud: {
      ships: $('orbit-ships'),
      spice: $('orbit-spice'),
      folds: $('orbit-folds'),
      status: $('orbit-status'),
      fill: $('orbit-fill'),
      manifest: $('orbit-manifest'),
      tip: $('orbit-tip'),
    },
  });
  $('orbit-fold')?.addEventListener('click', () => { sfx('tick'); if (orbit) orbit.fold(); });
  $('orbit-dispatch')?.addEventListener('click', () => { sfx('tick'); if (orbit) orbit.dispatch(); });

  initShip({
    root,
    audio,
    engine,
    flares,
    toast,
    sfx,
    smooth: SMOOTH,
    theme: () => currentTheme,
    toggleTheme,
    isDune: () => duneMode,
    setDuneMode,
    startSurvival,
    setArmed,
    summon,
    gust,
    openModal,
    closeModal,
    manualModal,
    settingsModal,
    sync: () => harvest && harvest.sync(harvest.getUsername(), { force: true, announce: true }),
  });

  // When the site is deployed (CONFIG.siteUrl), make social metadata absolute.
  if (CONFIG.siteUrl) {
    const base = CONFIG.siteUrl.replace(/\/?$/, '/');
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', new URL('assets/screenshots/hero-day.png', base).href);
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', base);
  }

  heroArm.innerHTML =
    '<svg class="icon" aria-hidden="true"><use href="#i-thumper"></use></svg><span class="btn__label">Plant a thumper</span>';
  heroArmLabel = heroArm.querySelector('.btn__label');
  heroArm.setAttribute('aria-pressed', 'false');

  applyTheme(currentTheme, { announce: false });
  themeReady = true;
  observeReveal(document);
  runScroll();
  window.requestAnimationFrame(frame);
}

init();
