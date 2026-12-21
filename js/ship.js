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

const hard = (act, label, icon, tone = '') => `
  <button class="wbtn ${tone}" type="button" data-hp="${act}"><svg class="icon"><use href="#${icon}"/></svg><span>${label}</span><i class="wbtn__teeth"></i></button>`;

const MARKUP = `
<div class="modal__scrim" data-close-modal></div>
<div class="ship" role="dialog" aria-modal="true" aria-labelledby="ship-title">
  <div class="ship__hull">${HULL}</div>
  <div class="ship__deck">
    <button class="btn-icon modal__close ship__close" type="button" data-close-modal aria-label="Close the command deck"><svg class="icon"><use href="#i-close"/></svg></button>
    <p class="ship__eyebrow">HOUSE HARKONNEN · GIEDI PRIME FRIGATE</p>
    <h2 class="ship__title" id="ship-title">COMMAND DECK</h2>
    <p class="ship__lede">Every control of Arrakis, on one bridge. The worms are the switches. Be careful what you wake.</p>

    <div class="ship__grid">
      <section class="sh-card">
        <h3 class="sh-card__t"><span>01</span> SYSTEMS</h3>
        ${wormSwitch('night', 'Nightfall', 'Two moons over indigo dunes')}
        ${wormSwitch('dune', 'Dune mode', 'Interface melts, worms feast')}
        ${wormSwitch('sound', 'Sound', 'Master mute')}
        ${wormSwitch('flares', 'Machine flares', 'AI text the Jihad strikes out')}
        ${wormSwitch('depth', 'Far dunes & haze', 'Layered depth, parallax')}
        ${wormSwitch('raids', 'Fremen raids', 'Charges on harvesters')}
        ${wormSwitch('hunts', 'Worm hunts', 'Worms stalk crawlers')}
      </section>

      <section class="sh-card">
        <h3 class="sh-card__t"><span>02</span> LEVELS</h3>
        ${wormSlider('volume', 'Volume', 'Score and desert', 0, 100, 60)}
        ${wormSlider('wind', 'Wind force', 'Sand, smoke and dust', 0, 200, 100)}
        <div class="sh-row sh-row--stack">
          <div class="sh-row__txt"><b>Desert detail</b><small>Auto tunes itself to your frame rate</small></div>
          <div class="wseg" role="radiogroup" aria-label="Desert detail">
            <button type="button" role="radio" aria-checked="true" data-q="auto">Auto</button>
            <button type="button" role="radio" aria-checked="false" data-q="2">Light</button>
            <button type="button" role="radio" aria-checked="false" data-q="1">Mid</button>
            <button type="button" role="radio" aria-checked="false" data-q="0">Full</button>
          </div>
        </div>
        <h3 class="sh-card__t sh-card__t--sub"><span>03</span> WAYPOINTS</h3>
        <div class="sh-way">
          <button type="button" data-go="desert">Desert</button>
          <button type="button" data-go="harvest">Harvest</button>
          <button type="button" data-go="explore">Explore</button>
          <button type="button" data-go="transmission">Transmission</button>
        </div>
      </section>

      <section class="sh-card sh-card--wide">
        <h3 class="sh-card__t"><span>04</span> HARDPOINTS</h3>
        <div class="sh-hard">
          ${hard('thumper', 'Plant thumper', 'i-thumper')}
          ${hard('worm', 'Call a worm', 'i-worm')}
          ${hard('gust', 'Stir a gust', 'i-wind')}
          ${hard('raid', 'Send a raid', 'i-locate')}
          ${hard('hunt', 'Start a hunt', 'i-harvester')}
          ${hard('music', 'Play / pause score', 'i-play')}
          ${hard('sync', 'Sync GitHub', 'i-refresh')}
          ${hard('callsign', 'Callsign', 'i-github')}
          ${hard('manual', 'Field manual', 'i-book')}
          ${hard('fullscreen', 'Fullscreen', 'i-arrow-ur')}
        </div>
      </section>
    </div>

    <p class="ship__keys"><span>T</span> thumper <span>W</span> worm <span>G</span> gust <span>N</span> night <span>D</span> Dune <span>M</span> mute <span>C</span> this deck <span>?</span> manual</p>
  </div>
</div>`;

export function initShip(ctx) {
  const {
    root, audio, engine, flares, toast, sfx, smooth,
    theme, toggleTheme, isDune, setDuneMode, setArmed, summon, gust,
    openModal, closeModal, manualModal, settingsModal, sync,
  } = ctx;

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { saved = {}; }
  const st = { flares: true, depth: true, raids: true, hunts: true, wind: 100, quality: 'auto', ...saved };
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* noop */ } };

  const modal = document.createElement('div');
  modal.className = 'modal modal--ship';
  modal.id = 'ship-modal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = MARKUP;
  document.body.appendChild(modal);

  const q = (sel) => modal.querySelector(sel);
  const sw = (id) => q(`[data-sw="${id}"]`);
  const setSw = (id, on) => { const b = sw(id); if (b) b.setAttribute('aria-checked', on ? 'true' : 'false'); };
  const slider = (id) => q(`[data-sl="${id}"]`);
  const paintSlider = (el) => { el.style.setProperty('--v', `${((el.value - el.min) / (el.max - el.min)) * 100}%`); };

  /* apply persisted options to the engine and flares */
  const applyOptions = () => {
    engine.setOption('depth', st.depth);
    engine.setOption('raids', st.raids);
    engine.setOption('hunts', st.hunts);
    engine.setOption('windScale', st.wind / 100);
    engine.setOption('quality', st.quality === 'auto' ? 'auto' : Number(st.quality));
    flares.setEnabled(st.flares);
  };
  applyOptions();

  const refresh = () => {
    const a = audio.getState();
    setSw('night', theme() === 'night');
    setSw('dune', isDune());
    setSw('sound', !a.muted);
    setSw('flares', st.flares);
    setSw('depth', st.depth);
    setSw('raids', st.raids);
    setSw('hunts', st.hunts);
    const vol = slider('volume');
    vol.value = Math.round(a.volume * 100);
    paintSlider(vol);
    const wind = slider('wind');
    wind.value = st.wind;
    paintSlider(wind);
    modal.querySelectorAll('[data-q]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.q) === String(st.quality) ? 'true' : 'false'));
    const music = q('[data-hp="music"] span');
    if (music) music.textContent = a.playing ? 'Pause score' : 'Play score';
  };

  const open = () => { refresh(); openModal(modal); };
  const close = () => closeModal(modal);
  const toTop = () => { if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: smooth }); };

  document.getElementById('ship-open')?.addEventListener('click', open);

  modal.addEventListener('click', (e) => {
    const s = e.target.closest('[data-sw]');
    if (s) {
      const id = s.dataset.sw;
      const on = s.getAttribute('aria-checked') !== 'true';
      if (id === 'night') { toggleTheme(); }
      else if (id === 'dune') { setDuneMode(on); }
      else if (id === 'sound') { audio.unlock(); audio.setMuted(!on); }
      else if (id === 'flares') { st.flares = on; flares.setEnabled(on); }
      else if (id === 'depth') { st.depth = on; engine.setOption('depth', on); }
      else if (id === 'raids') { st.raids = on; engine.setOption('raids', on); }
      else if (id === 'hunts') { st.hunts = on; engine.setOption('hunts', on); }
      persist();
      setSw(id, id === 'night' ? theme() === 'night' : on);
      return;
    }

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
    if (act === 'music') {
      audio.unlock();
      audio.toggle().then(refresh);
      return;
    }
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
  });

  modal.addEventListener('input', (e) => {
    const el = e.target.closest('[data-sl]');
    if (!el) return;
    paintSlider(el);
    if (el.dataset.sl === 'volume') { audio.unlock(); audio.setVolume(Number(el.value) / 100); }
    else if (el.dataset.sl === 'wind') {
      st.wind = Number(el.value);
      engine.setOption('windScale', st.wind / 100);
      persist();
    }
  });

  /* keep the deck in sync with outside changes (keyboard shortcuts, nav buttons) while open */
  const live = () => { if (modal.classList.contains('is-open')) refresh(); };
  audio.addEventListener('change', live);
  new MutationObserver(live).observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  return { open, close };
}
