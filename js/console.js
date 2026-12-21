import { CONFIG } from './config.js';

/* ============================================================
   ARRAKIS FIELD TERMINAL — audio console, OST slot, visualizers
   ============================================================ */

const $ = (id) => document.getElementById(id);

function fmtTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function createViz(canvas, { bars = 48, idle = 0.16 }) {
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let dpr = 1;
  let grad = null;

  function ensure() {
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!cw || !ch) return false;
    if (cw === w && ch === h && nextDpr === dpr && canvas.width) return true;
    dpr = nextDpr;
    w = cw;
    h = ch;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    grad = ctx.createLinearGradient(0, h, 0, 0);
    grad.addColorStop(0, 'rgba(255, 92, 26, 0.88)');
    grad.addColorStop(0.55, 'rgba(255, 150, 70, 0.95)');
    grad.addColorStop(1, 'rgba(255, 216, 154, 1)');
    return true;
  }

  function draw(t, levels, playing, active) {
    if (!active || !ensure()) return;
    ctx.clearRect(0, 0, w, h);
    const n = bars;
    const gap = Math.max(1, w * 0.0075);
    const bw = Math.max(1, (w - gap * (n - 1)) / n);
    const usable = h - 2;
    const bins = levels ? levels.length : 0;

    for (let i = 0; i < n; i += 1) {
      const u = i / (n - 1);
      // Idle: a centre-weighted arch with two slow travelling sines.
      const arch = 0.34 + 0.66 * Math.sin(Math.PI * u);
      const wave =
        0.5 +
        0.5 *
          Math.sin(t * 1.55 + i * 0.43) *
          Math.sin(t * 0.72 + i * 0.17 + 1.3);
      let v = idle * arch * (0.35 + 0.65 * wave);

      if (levels && bins) {
        const start = Math.floor(Math.pow(u, 1.35) * bins * 0.52);
        const end = Math.max(
          start + 1,
          Math.floor(Math.pow((i + 1) / n, 1.35) * bins * 0.52)
        );
        let sum = 0;
        let count = 0;
        for (let b = start; b < end && b < bins; b += 1) {
          sum += levels[b];
          count += 1;
        }
        const lvl = count ? sum / count / 255 : 0;
        v = Math.max(v * 0.55, Math.pow(lvl, 1.5) * 1.18 + idle * 0.12);
        if (playing) v *= 1 + 0.06 * Math.sin(t * 5 + i * 0.7);
      }

      const bh = Math.max(1.5, Math.min(usable, v * usable));
      const x = i * (bw + gap);
      ctx.globalAlpha = playing ? 0.96 : 0.42;
      ctx.fillStyle = grad;
      ctx.fillRect(x, h - bh, bw, bh);
    }
    ctx.globalAlpha = 1;
  }

  return { draw };
}

export function initConsole(audio, { toast }) {
  const els = {
    soundToggle: $('sound-toggle'),
    consolePlay: $('console-play'),
    consoleMute: $('console-mute'),
    consoleVolume: $('console-volume'),
    consoleVolumeOut: $('console-volume-out'),
    consoleEngine: $('console-engine'),
    consoleOverline: $('console-overline'),
    consoleTitle: $('console-title'),
    consoleSub: $('console-sub'),
    audioStatus: $('audio-status'),
    vizMain: $('viz-main'),
    timeCurrent: $('time-current'),
    timeTotal: $('time-total'),
    progressFill: $('progress-fill'),
    trackDrone: $('track-drone'),
    trackOst: $('track-ost'),
    trackOstName: document.querySelector('#track-ost .track__name'),
    trackOstSub: $('track-ost-sub'),
    trackOstTag: $('track-ost-tag'),
    slotStatus: $('slot-status'),
    ostDrop: $('ost-drop'),
    ostFile: $('ost-file'),
    slotLoaded: $('slot-loaded'),
    slotName: $('slot-name'),
    slotSub: $('slot-sub'),
    slotReplace: $('slot-replace'),
    slotClear: $('slot-clear'),
    dockPlay: $('dock-play'),
    dockMute: $('dock-mute'),
    dockVolume: $('dock-volume'),
    dockOpen: $('dock-open'),
    dockTitle: $('dock-title'),
    dockSub: $('dock-sub'),
    vizDock: $('viz-dock'),
  };

  const trackDroneTag = els.trackDrone.querySelector('.track__tag');
  const vizMain = createViz(els.vizMain, { bars: 56, idle: 0.17 });
  const vizDock = createViz(els.vizDock, { bars: 34, idle: 0.22 });

  let mainVisible = true;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        mainVisible = entries[0].isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(els.vizMain);
  }

  /* ---------------- state → interface ---------------- */

  function applyState(s) {
    if (!s) return;
    const ostMode = s.mode === 'ost' && s.loadedOst;
    const title = ostMode ? s.title || CONFIG.music.title : CONFIG.music.generatedTitle;
    const sub = ostMode ? s.subtitle || 'OST SLOT · LOCAL FILE' : CONFIG.music.generatedSub;
    const ostName = audio.ostTitle || s.title || CONFIG.music.title;
    const ostSub = audio.ostArtist || 'LOCAL OST · STORED IN YOUR BROWSER';

    document.body.classList.toggle('is-playing', Boolean(s.playing));
    document.documentElement.classList.toggle('is-muted', Boolean(s.muted));

    const playLabel = s.playing ? 'Pause audio' : 'Play audio';
    els.consolePlay.setAttribute('aria-label', playLabel);
    els.dockPlay.setAttribute('aria-label', playLabel);
    els.soundToggle.setAttribute('aria-label', s.muted ? 'Unmute sound' : s.playing ? 'Pause sound' : 'Play sound');
    els.soundToggle.title = s.muted ? 'Unmute (M)' : s.playing ? 'Pause sound (M mutes)' : 'Play sound';

    els.consoleOverline.textContent = s.playing
      ? 'NOW TRANSMITTING'
      : ostMode
        ? 'NEXT TRANSMISSION'
        : 'NOW QUEUED';
    els.consoleTitle.textContent = title;
    els.consoleSub.textContent = sub;

    els.dockTitle.textContent = title;
    let dockSub;
    if (s.playing) {
      dockSub = ostMode ? 'OST SLOT · PLAYING' : 'GENERATIVE DRONE · LIVE';
    } else {
      dockSub = ostMode ? 'OST LOADED · TAP PLAY' : 'TAP PLAY · GENERATIVE DRONE';
    }
    els.dockSub.textContent = s.muted ? `${dockSub} · MUTED` : dockSub;

    els.audioStatus.textContent = s.playing ? 'ON AIR' : 'STANDBY';
    els.audioStatus.classList.toggle('is-live', Boolean(s.playing));

    if (s.playing) {
      els.consoleEngine.textContent = ostMode ? 'ENGINE: OST STREAM' : 'ENGINE: DRONE · 4 OSC';
    } else {
      els.consoleEngine.textContent = audio.ctx ? 'ENGINE: READY' : 'ENGINE: IDLE';
    }

    const vol = Math.round((s.volume || 0) * 100);
    for (const input of [els.consoleVolume, els.dockVolume]) {
      if (Number(input.value) !== vol) input.value = String(vol);
    }
    els.consoleVolumeOut.textContent = String(vol);

    const muteLabel = s.muted ? 'Unmute sound' : 'Mute sound';
    els.consoleMute.setAttribute('aria-label', muteLabel);
    els.dockMute.setAttribute('aria-label', muteLabel);

    // Tracklist
    const droneActive = !ostMode;
    els.trackDrone.classList.toggle('is-active', droneActive);
    els.trackDrone.classList.toggle('is-playing', droneActive && Boolean(s.playing));
    els.trackOst.classList.toggle('is-active', ostMode);
    els.trackOst.classList.toggle('is-playing', ostMode && Boolean(s.playing));
    trackDroneTag.textContent = droneActive && s.playing ? 'ON AIR' : 'PLAY';
    els.trackOstTag.textContent = !s.loadedOst
      ? 'EMPTY'
      : ostMode && s.playing
        ? 'ON AIR'
        : 'PLAY';
    if (els.trackOstName) {
      els.trackOstName.textContent = s.loadedOst ? String(ostName).toUpperCase() : 'YOUR SOUNDTRACK';
    }
    els.trackOstSub.textContent = s.loadedOst
      ? `LOADED · ${ostName}`
      : 'OST SLOT · EMPTY — LOAD AN AUDIO FILE';

    // Soundtrack slot
    els.ostDrop.hidden = Boolean(s.loadedOst);
    els.slotLoaded.hidden = !s.loadedOst;
    if (s.loadedOst) {
      els.slotName.textContent = ostName;
      const dur = s.duration ? ` · ${fmtTime(s.duration)}` : '';
      els.slotSub.textContent = `${ostSub}${dur}`;
      els.slotStatus.textContent = ostMode && s.playing ? 'ON AIR' : 'LOADED · READY';
      els.slotStatus.classList.add('chip--spice');
      els.slotStatus.classList.toggle('is-live', ostMode && Boolean(s.playing));
    } else {
      els.slotStatus.textContent = 'AWAITING TRANSMISSION';
      els.slotStatus.classList.remove('is-live');
    }
  }

  audio.addEventListener('change', (event) => {
    applyState(event.detail || audio.getState());
  });
  applyState(audio.getState());

  /* ---------------- transport ---------------- */

  async function togglePlay() {
    audio.unlock();
    try {
      const before = audio.playing;
      await audio.toggle();
      if (!before && audio.mode === 'ost' && !audio.playing) {
        toast('THE BROWSER HELD THE SOUNDTRACK · PRESS PLAY AGAIN', 'warn');
      }
    } catch {
      toast('THE AUDIO ENGINE COULD NOT START IN THIS BROWSER.', 'danger');
    }
  }

  els.soundToggle.addEventListener('click', togglePlay);
  els.consolePlay.addEventListener('click', togglePlay);
  els.dockPlay.addEventListener('click', togglePlay);

  const onMute = () => {
    audio.unlock();
    audio.toggleMute();
  };
  els.consoleMute.addEventListener('click', onMute);
  els.dockMute.addEventListener('click', onMute);

  const onVolume = (event) => {
    audio.unlock();
    audio.setVolume(Number(event.target.value) / 100);
  };
  els.consoleVolume.addEventListener('input', onVolume);
  els.dockVolume.addEventListener('input', onVolume);

  els.trackDrone.addEventListener('click', async () => {
    audio.unlock();
    await audio.selectTrack('drone');
    toast('DRONE CHANNEL · ARRAKIS RESONANCE', 'info');
  });

  els.trackOst.addEventListener('click', async () => {
    audio.unlock();
    if (!audio.loadedOst) {
      toast('OST SLOT EMPTY · DROP AN AUDIO FILE INTO SLOT 02', 'warn');
      return;
    }
    const ok = await audio.selectTrack('ost');
    if (!ok) {
      toast('THE BROWSER HELD THE SOUNDTRACK · PRESS PLAY AGAIN', 'warn');
    } else {
      toast(`OST CHANNEL · ${String(audio.ostTitle || CONFIG.music.title).toUpperCase()}`, 'info');
    }
  });

  // Compact player: just the play button. Hover (mouse), focus (keyboard) or a tap (touch) expands it.
  const dockEl = document.getElementById('audio-dock');
  if (dockEl) {
    let closeTimer = 0;
    const setOpen = (open) => {
      window.clearTimeout(closeTimer);
      dockEl.classList.toggle('is-collapsed', !open);
    };
    const later = () => {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => setOpen(false), 450);
    };
    dockEl.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') setOpen(true); });
    dockEl.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !dockEl.contains(document.activeElement)) later(); });
    dockEl.addEventListener('focusin', () => setOpen(true));
    dockEl.addEventListener('focusout', (e) => { if (!dockEl.contains(e.relatedTarget)) later(); });
    // touch: the first tap only expands; it must not also toggle playback
    dockEl.addEventListener('click', (e) => {
      if (dockEl.classList.contains('is-collapsed')) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(true);
      }
    }, true);
    document.addEventListener('pointerdown', (e) => {
      if (!dockEl.contains(e.target) && !dockEl.classList.contains('is-collapsed')) setOpen(false);
    });
  }

  els.dockOpen.addEventListener('click', () => {
    const target = $('transmission');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------------- OST slot ---------------- */

  const openPicker = () => els.ostFile.click();
  els.ostDrop.addEventListener('click', openPicker);
  els.ostDrop.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPicker();
    }
  });
  els.slotReplace.addEventListener('click', openPicker);

  async function loadFile(file) {
    audio.unlock();
    try {
      const title = await audio.loadOstFromFile(file);
      toast(`OST LOADED · ${String(title).toUpperCase()}`, 'success');
      const played = await audio.playOst();
      if (!played) toast('SOUNDTRACK QUEUED · PRESS PLAY TO TRANSMIT', 'info');
    } catch (error) {
      toast((error && error.message) || 'THAT AUDIO FILE COULD NOT BE LOADED.', 'danger');
    }
  }

  els.ostFile.addEventListener('change', () => {
    const file = els.ostFile.files && els.ostFile.files[0];
    if (file) loadFile(file);
    els.ostFile.value = '';
  });

  let dragDepth = 0;
  els.ostDrop.addEventListener('dragenter', (event) => {
    event.preventDefault();
    dragDepth += 1;
    els.ostDrop.classList.add('is-drag');
  });
  els.ostDrop.addEventListener('dragover', (event) => {
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
  });
  els.ostDrop.addEventListener('dragleave', () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (!dragDepth) els.ostDrop.classList.remove('is-drag');
  });
  els.ostDrop.addEventListener('drop', (event) => {
    event.preventDefault();
    dragDepth = 0;
    els.ostDrop.classList.remove('is-drag');
    const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
    if (file) loadFile(file);
    else toast('NO AUDIO FILE DETECTED IN THAT DROP.', 'warn');
  });

  els.slotClear.addEventListener('click', () => {
    audio.clearOst();
    toast('SOUNDTRACK EJECTED · DRONE ON STANDBY', 'info');
  });

  // Permanent slot: bind CONFIG.music.src when configured and make it the
  // default score, starting on the first user gesture (browser autoplay rules).
  if (CONFIG.music.src) {
    audio
      .loadOstFromUrl(CONFIG.music.src, CONFIG.music.title, CONFIG.music.artist)
      .then(() => audio.primeDefault())
      .catch(() => {});
  }

  /* ---------------- timeline + visualizers ---------------- */

  let lastClock = '';

  function updateTimeline() {
    const ostMode = audio.mode === 'ost' && audio.ost;
    let currentLabel = 'LIVE';
    let totalLabel = '∞';
    let pct = audio.playing ? 100 : 0;

    if (ostMode) {
      const cur = Number.isFinite(audio.ost.currentTime) ? audio.ost.currentTime : 0;
      const dur = Number.isFinite(audio.ost.duration) ? audio.ost.duration : 0;
      currentLabel = fmtTime(cur);
      totalLabel = dur ? fmtTime(dur) : '--:--';
      pct = dur ? Math.min(100, (cur / dur) * 100) : 0;
    }

    const key = `${currentLabel}|${totalLabel}|${pct.toFixed(1)}`;
    if (key === lastClock) return;
    lastClock = key;
    els.timeCurrent.textContent = currentLabel;
    els.timeTotal.textContent = totalLabel;
    els.progressFill.style.width = `${pct}%`;
    audio.updateFromMedia();
  }

  function tick(nowMs) {
    updateTimeline();
    const t = nowMs / 1000;
    const playing = Boolean(audio.playing);
    const levels = playing ? audio.getLevels() : null;
    vizMain.draw(t, levels, playing, mainVisible);
    vizDock.draw(t, levels, playing, true);
  }

  return { tick, togglePlay };
}
