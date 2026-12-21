/* Harkonnen command deck: every control of the site on the bridge of a black frigate.
   Switches and sliders are sandworms; hardpoints are worm-toothed buttons. */

const KEY = 'arrakis:ship';

const HULL = `
<svg class="ship__hullsvg" viewBox="0 0 760 170" aria-hidden="true">
  <defs>
    <linearGradient id="hk-steel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b2d33"/><stop offset="0.55" stop-color="#14151a"/><stop offset="1" stop-color="#08080b"/>
    </linearGradient>
    <linearGradient id="hk-edge" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5a1410"/><stop offset="0.5" stop-color="#b3281c"/><stop offset="1" stop-color="#5a1410"/>
    </linearGradient>
    <radialGradient id="hk-flame" cx="0.5" cy="0" r="1">
      <stop offset="0" stop-color="#fff3d0"/><stop offset="0.35" stop-color="#ff9a3c"/><stop offset="1" stop-color="rgba(255,80,30,0)"/>
    </radialGradient>
  </defs>
  <!-- thruster flames -->
  <g class="hk-flames">
    <ellipse class="hk-flame" cx="190" cy="140" rx="20" ry="30" fill="url(#hk-flame)"/>
    <ellipse class="hk-flame hk-flame--b" cx="380" cy="146" rx="26" ry="38" fill="url(#hk-flame)"/>
    <ellipse class="hk-flame" cx="570" cy="140" rx="20" ry="30" fill="url(#hk-flame)"/>
  </g>
  <!-- brutalist slab hull -->
  <path d="M8 62 L96 26 H664 L752 62 L728 102 H632 L610 126 H150 L128 102 H32 Z" fill="url(#hk-steel)" stroke="#000" stroke-width="2"/>
  <path d="M8 62 L96 26 H664 L752 62" fill="none" stroke="url(#hk-edge)" stroke-width="3"/>
  <!-- vertical ribs -->
  <g stroke="#000" stroke-opacity="0.55" stroke-width="2">
    <path d="M150 28V120M210 28V122M270 28V124M330 28V125M430 28V125M490 28V124M550 28V122M610 28V120"/>
  </g>
  <g stroke="#3a3c44" stroke-width="1" stroke-opacity="0.7">
    <path d="M152 28V120M212 28V122M272 28V124M332 28V125M432 28V125M492 28V124M552 28V122M612 28V120"/>
  </g>
  <!-- bridge tower and sensor mast -->
  <path d="M330 26 L346 6 H414 L430 26Z" fill="#101116" stroke="#000" stroke-width="2"/>
  <path d="M380 6V-4" stroke="#6b1812" stroke-width="2"/>
  <circle class="hk-beacon" cx="380" cy="-4" r="3.2" fill="#ff3a22"/>
  <!-- red view slits -->
  <g class="hk-slits" fill="#ff3a22">
    <rect x="352" y="12" width="56" height="4" rx="1"/>
    <rect x="60" y="56" width="70" height="3"/><rect x="630" y="56" width="70" height="3"/>
    <rect x="170" y="62" width="14" height="3"/><rect x="196" y="62" width="14" height="3"/><rect x="222" y="62" width="14" height="3"/>
    <rect x="524" y="62" width="14" height="3"/><rect x="550" y="62" width="14" height="3"/><rect x="576" y="62" width="14" height="3"/>
  </g>
  <!-- Harkonnen sigil: a blocky, angular griffin glyph -->
  <g class="hk-sigil" fill="none" stroke="#b3281c" stroke-width="3" stroke-linejoin="miter">
    <path d="M380 44 L362 64 L336 58 L352 78 L338 98 L366 92 L380 112 L394 92 L422 98 L408 78 L424 58 L398 64 Z"/>
    <path d="M380 62 V92" stroke-width="2"/>
  </g>
  <!-- thruster pods -->
  <g fill="#0c0d11" stroke="#000" stroke-width="2">
    <path d="M160 118 H220 L212 138 H168Z"/><path d="M350 124 H410 L402 144 H358Z"/><path d="M540 118 H600 L592 138 H548Z"/>
  </g>
  <g fill="#6b1812"><rect x="170" y="133" width="40" height="3"/><rect x="360" y="139" width="40" height="3"/><rect x="550" y="133" width="40" height="3"/></g>
  <!-- hanging cranes -->
  <g stroke="#1a1b21" stroke-width="3"><path d="M60 100V150M700 100V150"/></g>
  <g fill="#b3281c"><rect x="54" y="150" width="12" height="5"/><rect x="694" y="150" width="12" height="5"/></g>
</svg>`;

const wormSwitch = (id, label, note) => `
  <div class="sh-row">
    <div class="sh-row__txt"><b>${label}</b><small>${note}</small></div>
    <button class="wsw" type="button" role="switch" aria-checked="false" aria-label="${label}" data-sw="${id}"><i class="wsw__body"></i><i class="wsw__head"></i></button>
  </div>`;

const wormSlider = (id, label, note, min, max, val) => `
  <div class="sh-row sh-row--slider">
    <div class="sh-row__txt"><b>${label}</b><small>${note}</small></div>
    <input class="wsl" type="range" min="${min}" max="${max}" value="${val}" aria-label="${label}" data-sl="${id}" />
  </div>`;

const hard = (act, label, icon) => `
  <button class="wbtn" type="button" data-hp="${act}"><svg class="icon"><use href="#${icon}"/></svg><span>${label}</span><i class="wbtn__teeth"></i></button>`;

/* colour presets: accent = [main, soft, deep], tone = sand tint */
const ACCENTS = {
  spice: { name: 'Spice', hex: '#ff7a2f', a: [255, 133, 63], s: [255, 186, 120], css: ['#ff7a2f', '#ffb46e', '#c9521b'] },
  fremen: { name: 'Fremen', hex: '#3a96ff', a: [58, 150, 255], s: [150, 205, 255], css: ['#3a96ff', '#96cdff', '#1d62b8'] },
  harkonnen: { name: 'Harkonnen', hex: '#e0301e', a: [224, 48, 30], s: [255, 120, 100], css: ['#e0301e', '#ff7864', '#9a1a10'] },
  atreides: { name: 'Atreides', hex: '#3fc47a', a: [63, 196, 122], s: [150, 235, 185], css: ['#3fc47a', '#96ebb9', '#1f8a52'] },
  sardaukar: { name: 'Sardaukar', hex: '#a878ff', a: [168, 120, 255], s: [212, 190, 255], css: ['#a878ff', '#d4beff', '#6a3fc4'] },
};
const TONES = {
  gold: { name: 'Gold', hex: '#d9b47c', tone: null },
  ember: { name: 'Ember', hex: '#c0704a', tone: { c: [196, 98, 62], k: 0.34 } },
  ash: { name: 'Ash', hex: '#a7a7b3', tone: { c: [160, 162, 178], k: 0.5 } },
  dusk: { name: 'Dusk', hex: '#8c6fb8', tone: { c: [128, 98, 176], k: 0.4 } },
  jade: { name: 'Jade', hex: '#78a58a', tone: { c: [92, 150, 118], k: 0.38 } },
};
const swatches = (group, map) =>
  Object.entries(map).map(([k, v]) => `<button type="button" class="sw-dot" role="radio" aria-checked="false" aria-label="${v.name}" title="${v.name}" data-${group}="${k}" style="--c:${v.hex}"></button>`).join('');

const TABS = [
  ['key', 'Essentials'], ['look', 'Look'], ['motion', 'Motion'], ['world', 'World'], ['more', 'More'],
];

const MARKUP = `
<div class="modal__scrim" data-close-modal></div>
<div class="ship" role="dialog" aria-modal="true" aria-labelledby="ship-title">
  <div class="ship__hull">${HULL}</div>
  <div class="ship__deck">
    <button class="btn-icon modal__close ship__close" type="button" data-close-modal aria-label="Close the command deck"><svg class="icon"><use href="#i-close"/></svg></button>
    <div class="ship__head">
      <p class="ship__eyebrow">HOUSE HARKONNEN · GIEDI PRIME FRIGATE</p>
      <h2 class="ship__title" id="ship-title">COMMAND DECK</h2>
    </div>

    <div class="ship__tabs" role="tablist" aria-label="Command deck sections">
      ${TABS.map(([id, label], i) => `<button type="button" role="tab" class="ship__tab" id="tab-${id}" aria-selected="${i === 0}" aria-controls="pane-${id}" data-tab="${id}"><i></i>${label}</button>`).join('')}
    </div>

    <div class="ship__panes">
      <div class="ship__pane is-active" role="tabpanel" id="pane-key" aria-labelledby="tab-key">
        ${wormSwitch('night', 'Nightfall', 'Day and night')}
        ${wormSwitch('dune', 'Dune mode', 'Interface melts, worms feast')}
        ${wormSwitch('sound', 'Sound', 'Master mute')}
        ${wormSlider('volume', 'Volume', 'Score and desert', 0, 100, 60)}
        <div class="sh-hard">
          ${hard('music', 'Play / pause', 'i-play')}
          ${hard('thumper', 'Thumper', 'i-thumper')}
          ${hard('worm', 'Call a worm', 'i-worm')}
          ${hard('gust', 'Gust', 'i-wind')}
          ${hard('raid', 'Send a raid', 'i-locate')}
          ${hard('hunt', 'Start a hunt', 'i-harvester')}
          ${hard('survive', 'Survive', 'i-harvester')}
        </div>
      </div>

      <div class="ship__pane" role="tabpanel" id="pane-look" aria-labelledby="tab-look" hidden>
        <div class="sh-row sh-row--stack"><div class="sh-row__txt"><b>Accent colour</b><small>Interface, spice and glow</small></div>
          <div class="sw-row" role="radiogroup" aria-label="Accent colour">${swatches('accent', ACCENTS)}</div></div>
        <div class="sh-row sh-row--stack"><div class="sh-row__txt"><b>Sand tone</b><small>Tint of the whole desert</small></div>
          <div class="sw-row" role="radiogroup" aria-label="Sand tone">${swatches('tone', TONES)}</div></div>
        <div class="sh-row sh-row--stack"><div class="sh-row__txt"><b>Button style</b><small>Shape of every button</small></div>
          <div class="wseg wseg--3" role="radiogroup" aria-label="Button style">
            <button type="button" role="radio" aria-checked="true" data-bstyle="pill">Pill</button>
            <button type="button" role="radio" aria-checked="false" data-bstyle="sharp">Bulkhead</button>
            <button type="button" role="radio" aria-checked="false" data-bstyle="soft">Soft</button>
          </div></div>
        ${wormSwitch('depth', 'Far dunes & haze', 'Layered depth and parallax')}
        ${wormSwitch('flares', 'Machine flares', 'AI text the Jihad strikes out')}
      </div>

      <div class="ship__pane" role="tabpanel" id="pane-motion" aria-labelledby="tab-motion" hidden>
        <div class="sh-row sh-row--stack"><div class="sh-row__txt"><b>Desert detail</b><small>Lower it if the page feels slow</small></div>
          <div class="wseg" role="radiogroup" aria-label="Desert detail">
            <button type="button" role="radio" aria-checked="true" data-q="auto">Auto</button>
            <button type="button" role="radio" aria-checked="false" data-q="2">Light</button>
            <button type="button" role="radio" aria-checked="false" data-q="1">Mid</button>
            <button type="button" role="radio" aria-checked="false" data-q="0">Full</button>
          </div></div>
        ${wormSlider('wind', 'Wind force', 'Sand, smoke and dust', 0, 200, 100)}
        ${wormSlider('wormSpeed', 'Worm speed', 'How fast Shai-Hulud moves', 30, 200, 100)}
        ${wormSlider('harvSpeed', 'Harvester speed', 'Crawler pace', 30, 200, 100)}
        ${wormSwitch('calm', 'Interface motion', 'Navbar, glints and flares animate')}
        ${wormSwitch('grooves', 'Cursor trails', 'Your pointer carves the sand')}
        ${wormSwitch('shake', 'Screen shake', 'Impacts rattle the view')}
      </div>

      <div class="ship__pane" role="tabpanel" id="pane-world" aria-labelledby="tab-world" hidden>
        ${wormSwitch('raids', 'Fremen raids', 'Charges on harvesters')}
        ${wormSwitch('hunts', 'Worm hunts', 'Worms stalk crawlers')}
        <div class="sh-hard sh-hard--3">
          ${hard('ost', 'Zimmer score', 'i-mic')}
          ${hard('drone', 'Desert drone', 'i-wind')}
          ${hard('fullscreen', 'Fullscreen', 'i-arrow-ur')}
        </div>
      </div>

      <div class="ship__pane" role="tabpanel" id="pane-more" aria-labelledby="tab-more" hidden>
        <div class="sh-hard">
          ${hard('sync', 'Sync GitHub', 'i-refresh')}
          ${hard('callsign', 'Callsign', 'i-github')}
          ${hard('manual', 'Manual', 'i-book')}
        </div>
        <div class="sh-way">
          <button type="button" data-go="desert">Desert</button><button type="button" data-go="harvest">Harvest</button>
          <button type="button" data-go="explore">Explore</button><button type="button" data-go="orbit">Orbit</button>
          <button type="button" data-go="transmission">Transmission</button>
        </div>
        <p class="ship__keys"><span>T</span> thumper <span>W</span> worm <span>G</span> gust <span>N</span> night <span>D</span> Dune <span>M</span> mute <span>C</span> deck <span>?</span> manual</p>
      </div>
    </div>
    <div class="ship__foot"><button class="ship__reset" type="button" data-reset>Reset all settings</button></div>
  </div>
</div>`;

export function initShip(ctx) {
  const {
    root, audio, engine, flares, toast, smooth,
    theme, toggleTheme, isDune, setDuneMode, setArmed, summon, gust,
    openModal, closeModal, manualModal, settingsModal, sync,
  } = ctx;

  const DEFAULTS = {
    flares: true, depth: true, raids: true, hunts: true, grooves: true, shake: true, calm: true,
    wind: 100, wormSpeed: 100, harvSpeed: 100, quality: 'auto', accent: 'spice', tone: 'gold', btn: 'pill',
  };
  let st = { ...DEFAULTS };
  try { st = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* defaults */ }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* noop */ } };

  const modal = document.createElement('div');
  modal.className = 'modal modal--ship';
  modal.id = 'ship-modal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = MARKUP;
  document.body.appendChild(modal);

  const q = (sel) => modal.querySelector(sel);
  const setSw = (id, on) => { const b = q(`[data-sw="${id}"]`); if (b) b.setAttribute('aria-checked', on ? 'true' : 'false'); };
  const paintSlider = (el) => { el.style.setProperty('--v', `${((el.value - el.min) / (el.max - el.min)) * 100}%`); };

  const applyAccent = () => {
    const a = ACCENTS[st.accent] || ACCENTS.spice;
    const style = root.style;
    if (st.accent === 'spice') ['--spice', '--spice-soft', '--spice-deep'].forEach((p) => style.removeProperty(p));
    else ['--spice', '--spice-soft', '--spice-deep'].forEach((p, i) => style.setProperty(p, a.css[i]));
    engine.setOption('accent', st.accent === 'spice' ? null : { a: a.a, s: a.s });
  };
  const applyTone = () => engine.setOption('tone', (TONES[st.tone] || TONES.gold).tone);
  const applyBtn = () => { root.dataset.btn = st.btn; };
  const applyCalm = () => root.classList.toggle('is-still', !st.calm);

  const applyAll = () => {
    engine.setOption('depth', st.depth);
    engine.setOption('raids', st.raids);
    engine.setOption('hunts', st.hunts);
    engine.setOption('grooves', st.grooves);
    engine.setOption('shake', st.shake);
    engine.setOption('windScale', st.wind / 100);
    engine.setOption('wormSpeed', st.wormSpeed / 100);
    engine.setOption('harvSpeed', st.harvSpeed / 100);
    engine.setOption('quality', st.quality === 'auto' ? 'auto' : Number(st.quality));
    flares.setEnabled(st.flares);
    applyAccent();
    applyTone();
    applyBtn();
    applyCalm();
  };
  applyAll();

  const refresh = () => {
    const a = audio.getState();
    setSw('night', theme() === 'night');
    setSw('dune', isDune());
    setSw('sound', !a.muted);
    for (const k of ['flares', 'depth', 'raids', 'hunts', 'grooves', 'shake', 'calm']) setSw(k, st[k]);
    modal.querySelectorAll('[data-sl]').forEach((el) => {
      const k = el.dataset.sl;
      el.value = k === 'volume' ? Math.round(a.volume * 100) : st[k];
      paintSlider(el);
    });
    modal.querySelectorAll('[data-q]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.q) === String(st.quality) ? 'true' : 'false'));
    modal.querySelectorAll('[data-accent]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.accent === st.accent)));
    modal.querySelectorAll('[data-tone]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.tone === st.tone)));
    modal.querySelectorAll('[data-bstyle]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.bstyle === st.btn)));
    const music = q('[data-hp="music"] span');
    if (music) music.textContent = a.playing ? 'Pause' : 'Play';
  };

  const showTab = (id) => {
    modal.querySelectorAll('[data-tab]').forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === id)));
    modal.querySelectorAll('.ship__pane').forEach((p) => {
      const on = p.id === `pane-${id}`;
      p.hidden = !on;
      p.classList.toggle('is-active', on);
    });
  };

  const open = () => { refresh(); openModal(modal); };
  const close = () => closeModal(modal);
  const toTop = () => { if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: smooth }); };

  document.getElementById('ship-open')?.addEventListener('click', open);

  modal.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]');
    if (tab) { showTab(tab.dataset.tab); return; }

    if (e.target.closest('[data-reset]')) {
      st = { ...DEFAULTS };
      persist();
      applyAll();
      audio.setVolume(0.6);
      refresh();
      toast('COMMAND DECK RESET TO FACTORY DUNES', 'info');
      return;
    }

    const s = e.target.closest('[data-sw]');
    if (s) {
      const id = s.dataset.sw;
      const on = s.getAttribute('aria-checked') !== 'true';
      if (id === 'night') toggleTheme();
      else if (id === 'dune') setDuneMode(on);
      else if (id === 'sound') { audio.unlock(); audio.setMuted(!on); }
      else if (id === 'flares') { st.flares = on; flares.setEnabled(on); }
      else if (id === 'calm') { st.calm = on; applyCalm(); }
      else if (id in st) { st[id] = on; engine.setOption(id, on); }
      persist();
      setSw(id, id === 'night' ? theme() === 'night' : on);
      return;
    }

    const acc = e.target.closest('[data-accent]');
    if (acc) { st.accent = acc.dataset.accent; applyAccent(); persist(); refresh(); return; }
    const tone = e.target.closest('[data-tone]');
    if (tone) { st.tone = tone.dataset.tone; applyTone(); persist(); refresh(); return; }
    const bs = e.target.closest('[data-bstyle]');
    if (bs) { st.btn = bs.dataset.bstyle; applyBtn(); persist(); refresh(); return; }

    const qb = e.target.closest('[data-q]');
    if (qb) {
      st.quality = qb.dataset.q === 'auto' ? 'auto' : Number(qb.dataset.q);
      engine.setOption('quality', st.quality);
      persist();
      refresh();
      return;
    }

    const go = e.target.closest('[data-go]');
    if (go) {
      close();
      document.getElementById(go.dataset.go)?.scrollIntoView({ behavior: smooth, block: 'start' });
      return;
    }

    const hp = e.target.closest('[data-hp]');
    if (!hp) return;
    const act = hp.dataset.hp;
    if (act === 'music') { audio.unlock(); audio.toggle().then(refresh); return; }
    if (act === 'ost') { audio.unlock(); audio.playOst().then(refresh).catch(() => {}); return; }
    if (act === 'drone') { audio.unlock(); audio.selectTrack('drone').then(refresh).catch(() => {}); return; }
    if (act === 'manual') { openModal(manualModal); return; }
    if (act === 'callsign') { openModal(settingsModal); return; }
    if (act === 'sync') { sync(); toast('SYNCING THE ARCHIVE…', 'info'); return; }
    if (act === 'fullscreen') {
      if (document.fullscreenElement) document.exitFullscreen?.();
      else document.documentElement.requestFullscreen?.().catch(() => toast('Fullscreen was refused by the browser.', 'warn'));
      return;
    }
    close();
    toTop();
    if (act === 'thumper') setArmed(true);
    else if (act === 'worm') summon();
    else if (act === 'gust') gust();
    else if (act === 'raid') engine.raid();
    else if (act === 'hunt') engine.callHunt();
    else if (act === 'survive') ctx.startSurvival();
  });

  modal.addEventListener('input', (e) => {
    const el = e.target.closest('[data-sl]');
    if (!el) return;
    paintSlider(el);
    const k = el.dataset.sl;
    const v = Number(el.value);
    if (k === 'volume') { audio.unlock(); audio.setVolume(v / 100); return; }
    st[k] = v;
    engine.setOption(k === 'wind' ? 'windScale' : k, v / 100);
    persist();
  });

  /* arrow keys move between tabs */
  modal.addEventListener('keydown', (e) => {
    const t = e.target.closest && e.target.closest('[data-tab]');
    if (!t || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    const tabs = [...modal.querySelectorAll('[data-tab]')];
    const next = tabs[(tabs.indexOf(t) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    next.focus();
    showTab(next.dataset.tab);
  });

  const live = () => { if (modal.classList.contains('is-open')) refresh(); };
  audio.addEventListener('change', live);
  new MutationObserver(live).observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  return { open, close };
}
