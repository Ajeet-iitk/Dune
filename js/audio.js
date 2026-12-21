import { CONFIG } from './config.js';

/* ============================================================
   AudioEngine
   - generative Arrakis drone (Web Audio, no assets needed)
   - soundtrack slot (local file or URL)
   - synthesised desert SFX: thumper, worm, spice, wind
   ============================================================ */

const STORE = {
  volume: 'arrakis:volume',
  muted: 'arrakis:muted',
};

/* Sample-based SFX shipped with the desert; everything else is synthesised. */
const SFX_SAMPLES = {
  thumper: 'assets/audio/dune-thumper.mp3',
};

function readNumber(key, fallback) {
  try {
    const value = Number(localStorage.getItem(key));
    return Number.isFinite(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function readBool(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value === '1';
  } catch {
    return fallback;
  }
}

export class AudioEngine extends EventTarget {
  constructor() {
    super();
    this.ctx = null;
    this.master = null;
    this.analyser = null;
    this.compressor = null;
    this.droneBus = null;
    this.droneBuilt = false;
    this.droneNodes = [];
    this.playing = false;
    this.mode = 'drone'; // 'drone' | 'ost'
    this.volume = Math.min(1, Math.max(0, readNumber(STORE.volume, 0.9)));
    this.muted = readBool(STORE.muted, false);

    this.ost = null;
    this.ostSource = null;
    this.ostRouted = false;
    this.ostUrl = null;
    this.ostTitle = '';
    this.ostArtist = '';
    this.loadedOst = false;

    this._freqData = null;
    this._lastEmit = 0;

    this._sfxBuffers = new Map();
    this._sfxLoading = new Map();
    this._thumperSource = null;
    this._userPaused = false;
    this._gestureArmed = false;
    this._onGesture = null;
  }

  /* ---------------- context ---------------- */

  ensureContext() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;

    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;

    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -18;
    this.compressor.knee.value = 24;
    this.compressor.ratio.value = 4;
    this.compressor.attack.value = 0.01;
    this.compressor.release.value = 0.4;

    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 256;
    this.analyser.smoothingTimeConstant = 0.82;
    this._freqData = new Uint8Array(this.analyser.frequencyBinCount);

    this.master.connect(this.compressor);
    this.compressor.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);

    if (this.ost) this._routeOst();
    this._preloadSfx();

    return this.ctx;
  }

  unlock() {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  }

  _preloadSfx() {
    if (!this.ctx) return;
    for (const [name, url] of Object.entries(SFX_SAMPLES)) {
      if (this._sfxBuffers.has(name) || this._sfxLoading.has(name)) continue;
      const loading = fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(`SFX ${res.status}`);
          return res.arrayBuffer();
        })
        .then((data) => this.ctx.decodeAudioData(data))
        .then((buffer) => {
          this._sfxBuffers.set(name, buffer);
          this._sfxLoading.delete(name);
        })
        .catch(() => {
          this._sfxLoading.delete(name);
        });
      this._sfxLoading.set(name, loading);
    }
  }

  /* Start the default soundtrack on the first gesture that is not an
     explicit audio transport control (those handle themselves). */
  primeDefault() {
    if (!this.loadedOst || this.mode !== 'ost' || this.muted) return;
    this._userPaused = false;
    this._armGesture();
  }

  _armGesture() {
    if (this._gestureArmed) return;
    this._gestureArmed = true;
    const EXCLUDE =
      '#sound-toggle, #console-play, #dock-play, #console-mute, #dock-mute, #console-volume, #dock-volume, #track-drone, #track-ost, #ost-drop, #ost-file, #slot-replace, #slot-clear, .audio-dock';
    this._onGesture = (event) => {
      const target = event.target;
      const node = target && target.closest ? target : null;
      if (node && node.closest(EXCLUDE)) return;
      if (event.type === 'keydown') {
        if (node && node.closest('input, textarea, select, [contenteditable="true"]')) return;
        const key = String(event.key || '').toLowerCase();
        if (key === 'm' || key === ' ' || event.code === 'Space') return;
      }
      this._disarmGesture();
      if (this._userPaused || this.muted || !this.loadedOst || this.mode !== 'ost' || this.playing) {
        return;
      }
      this.unlock();
      this.playOst().then((ok) => {
        if (!ok && !this._userPaused && !this.muted) this._armGesture();
      });
    };
    window.addEventListener('pointerdown', this._onGesture, { capture: true, passive: true });
    window.addEventListener('keydown', this._onGesture, { capture: true, passive: true });
  }

  _disarmGesture() {
    if (!this._gestureArmed || !this._onGesture) return;
    window.removeEventListener('pointerdown', this._onGesture, { capture: true });
    window.removeEventListener('keydown', this._onGesture, { capture: true });
    this._gestureArmed = false;
    this._onGesture = null;
  }

  /* ---------------- master controls ---------------- */

  setVolume(value) {
    this.volume = Math.min(1, Math.max(0, Number(value) || 0));
    if (this.master) {
      this.master.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.05
      );
    }
    if (this.ost && !this.ostRouted) this.ost.volume = this.volume;
    try {
      localStorage.setItem(STORE.volume, String(this.volume));
    } catch {
      /* noop */
    }
    this.emit();
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) this._disarmGesture();
    if (this.master) {
      this.master.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.08
      );
    }
    if (this.ost && !this.ostRouted) this.ost.muted = this.muted;
    try {
      localStorage.setItem(STORE.muted, this.muted ? '1' : '0');
    } catch {
      /* noop */
    }
    this.emit();
  }

  toggleMute() {
    this.setMuted(!this.muted);
  }

  /* ---------------- drone ---------------- */

  _buildDrone() {
    if (this.droneBuilt || !this.ctx) return;
    const ctx = this.ctx;

    const bus = ctx.createGain();
    bus.gain.value = 0;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 460;
    lowpass.Q.value = 0.7;

    lowpass.connect(bus);
    bus.connect(this.master);

    // a wide, dusty tail
    const delay = ctx.createDelay(1.2);
    delay.delayTime.value = 0.47;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.28;
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 1200;
    const wet = ctx.createGain();
    wet.gain.value = 0.22;
    bus.connect(delay);
    delay.connect(damp);
    damp.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(this.master);

    // four voices: D1, A1, D2, F2 — a low, open fifth
    const voices = [
      { freq: 36.71, type: 'sine', gain: 0.55, detune: 0 },
      { freq: 55.0, type: 'sine', gain: 0.22, detune: 4 },
      { freq: 73.42, type: 'triangle', gain: 0.1, detune: -3 },
      { freq: 110.0, type: 'sine', gain: 0.045, detune: 7 },
    ];

    voices.forEach((voice, index) => {
      const osc = ctx.createOscillator();
      osc.type = voice.type;
      osc.frequency.value = voice.freq;
      osc.detune.value = voice.detune;

      const gain = ctx.createGain();
      gain.gain.value = voice.gain;

      // slow drift so the drone never sits still
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.035 + index * 0.017;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 3.5 + index * 2;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.detune);

      osc.connect(gain);
      gain.connect(lowpass);
      osc.start();
      lfo.start();
      this.droneNodes.push(osc, lfo);
    });

    // wind: looped brown noise through a moving band
    const noiseBuffer = this._noiseBuffer(5);
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 380;
    band.Q.value = 0.65;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.055;
    const windLfo = ctx.createOscillator();
    windLfo.frequency.value = 0.061;
    const windDepth = ctx.createGain();
    windDepth.gain.value = 160;
    windLfo.connect(windDepth);
    windDepth.connect(band.frequency);
    noise.connect(band);
    band.connect(noiseGain);
    noiseGain.connect(lowpass);
    noise.start();
    windLfo.start();
    this.droneNodes.push(noise, windLfo);

    this.droneBus = bus;
    this.droneBuilt = true;
  }

  _noiseBuffer(seconds = 3) {
    const ctx = this.ctx;
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    return buffer;
  }

  startDrone() {
    if (!this.ensureContext()) return;
    this._disarmGesture();
    this._userPaused = false;
    this._pauseOst();
    this._buildDrone();
    const now = this.ctx.currentTime;
    this.droneBus.gain.cancelScheduledValues(now);
    this.droneBus.gain.setValueAtTime(this.droneBus.gain.value, now);
    this.droneBus.gain.linearRampToValueAtTime(0.62, now + 2.4);
    this.playing = true;
    this.mode = 'drone';
    this.emit();
  }

  stopDrone(immediate = false) {
    if (!this.droneBus || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.droneBus.gain.cancelScheduledValues(now);
    this.droneBus.gain.setValueAtTime(this.droneBus.gain.value, now);
    this.droneBus.gain.linearRampToValueAtTime(0, now + (immediate ? 0.25 : 0.8));
  }

  /* ---------------- soundtrack slot ---------------- */

  async loadOstFromFile(file) {
    if (!file) throw new Error('No file selected.');
    if (!/^audio\//.test(file.type) && !/\.(mp3|ogg|wav|m4a|aac|flac)$/i.test(file.name)) {
      throw new Error('That is not an audio file the desert can read.');
    }
    if (this.ostUrl) URL.revokeObjectURL(this.ostUrl);
    this.ostUrl = URL.createObjectURL(file);
    const title = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
    this._setOst(this.ostUrl, title, 'LOCAL OST · STORED IN YOUR BROWSER');
    return this.ostTitle;
  }

  async loadOstFromUrl(url, title, artist = '') {
    this._setOst(url, title || CONFIG.music.title, artist || CONFIG.music.artist);
    return this.ostTitle;
  }

  _setOst(url, title, artist) {
    this._pauseOst();
    if (this.ostSource) {
      try {
        this.ostSource.disconnect();
      } catch {
        /* noop */
      }
      this.ostSource = null;
      this.ostRouted = false;
    }
    this.ost = new Audio();
    this.ost.preload = 'metadata'; // the 3 MB score is fetched when playback starts, not at page load
    this.ost.playsInline = true;
    this.ost.loop = true;
    this.ost.src = url;
    this.ost.volume = this.volume;
    this.ost.muted = this.muted;
    this.ostTitle = title;
    this.ostArtist = artist;
    this.loadedOst = true;
    this.mode = 'ost';
    this.playing = false;
    this.stopDrone(true);
    const el = this.ost;
    el.addEventListener(
      'error',
      () => {
        if (this.ost === el) this.clearOst();
      },
      { once: true }
    );
    this.emit();
  }

  _routeOst() {
    if (!this.ctx || !this.ost || this.ostRouted) return;
    // Media from file:// is cross-origin to the page: routing it through Web Audio
    // would output pure silence. Play it straight from the element instead.
    if (location.protocol === 'file:') {
      this.ost.volume = this.muted ? 0 : this.volume;
      return;
    }
    try {
      this.ostSource = this.ctx.createMediaElementSource(this.ost);
      this.ostSource.connect(this.master);
      this.ost.volume = 1;
      this.ost.muted = false;
      this.ostRouted = true;
    } catch {
      // Fall back to the element's own volume control.
      this.ost.volume = this.muted ? 0 : this.volume;
      this.ostRouted = false;
    }
  }

  async playOst() {
    if (!this.ost) return false;
    if (!this.ensureContext()) return false;
    this._routeOst();
    this.stopDrone(true);
    try {
      if (this.ctx.state === 'suspended') await this.ctx.resume().catch(() => {});
      await this.ost.play();
      this.playing = true;
      this.mode = 'ost';
      this._userPaused = false;
      this._disarmGesture();
      this.emit();
      return true;
    } catch {
      this.playing = false;
      this.emit();
      return false;
    }
  }

  _pauseOst() {
    if (this.ost && !this.ost.paused) {
      this.ost.pause();
    }
    if (this.mode === 'ost') this.playing = false;
  }

  pause() {
    this._userPaused = true;
    this._disarmGesture();
    if (this.mode === 'ost') this._pauseOst();
    else this.stopDrone();
    this.playing = false;
    this.emit();
  }

  async play() {
    if (this.mode === 'ost' && this.ost) return this.playOst();
    this.startDrone();
    return true;
  }

  async toggle() {
    if (this.playing) this.pause();
    else await this.play();
  }

  async selectTrack(mode) {
    if (mode === 'ost') {
      if (!this.ost) return false;
      return this.playOst();
    }
    this.startDrone();
    return true;
  }

  clearOst() {
    this._disarmGesture();
    this._userPaused = false;
    this._pauseOst();
    if (this.ostSource) {
      try {
        this.ostSource.disconnect();
      } catch {
        /* noop */
      }
      this.ostSource = null;
    }
    if (this.ostUrl) URL.revokeObjectURL(this.ostUrl);
    this.ost = null;
    this.ostUrl = null;
    this.ostTitle = '';
    this.ostArtist = '';
    this.loadedOst = false;
    this.ostRouted = false;
    this.mode = 'drone';
    this.playing = false;
    this.emit();
  }

  /* ---------------- effects ---------------- */

  _sfxReady() {
    return this.ctx && !this.muted && this.ctx.state === 'running';
  }

  /* ---------------- sampled effects (embedded CC0 clips, window.__SFX) ---------------- */

  _sample(name) {
    if (this._sfxBuffers.has(name)) return this._sfxBuffers.get(name);
    const data = window.__SFX && window.__SFX[name];
    if (!data || !this.ctx || this._sfxLoading.has(name)) return null;
    this._sfxLoading.set(name, true);
    try {
      const bin = atob(data);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
      this.ctx.decodeAudioData(bytes.buffer, (buf) => this._sfxBuffers.set(name, buf), () => {});
    } catch {
      /* ignore */
    }
    return null;
  }

  playSample(name, { gain = 1, rate = 1, delay = 0, lowpass = 0 } = {}) {
    if (!this._sfxReady()) return;
    const buf = this._sample(name);
    if (!buf) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    const g = ctx.createGain();
    g.gain.value = gain;
    let node = src;
    if (lowpass) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = lowpass;
      src.connect(f);
      node = f;
    }
    node.connect(g);
    g.connect(this.master);
    src.start(ctx.currentTime + delay);
  }

  /** Harvester engine bed: level 0..1 fades the loop in and out, pitch follows speed. */
  setEngine(level, pitch = 1) {
    if (!this.ctx) return;
    if (!this._engine) {
      if (level < 0.02 || this.muted || this.ctx.state !== 'running') return;
      const buf = this._sample('engine');
      if (!buf) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 700;
      const g = this.ctx.createGain();
      g.gain.value = 0;
      src.connect(f);
      f.connect(g);
      g.connect(this.master);
      src.start();
      this._engine = { src, g, f };
    }
    const e = this._engine;
    const t = this.ctx.currentTime;
    e.g.gain.setTargetAtTime(this.muted ? 0 : Math.min(1.3, level * 1.3), t, 0.25);
    e.src.playbackRate.setTargetAtTime(0.7 + pitch * 0.6, t, 0.3);
    e.f.frequency.setTargetAtTime(500 + pitch * 900, t, 0.3);
    if (level < 0.015 && e.g.gain.value < 0.01) {
      try { e.src.stop(); } catch { /* stopped */ }
      this._engine = null;
    }
  }

  _env(gain, when, peak, attack, decay) {
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), when + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + attack + decay);
  }

  sfx(name) {
    // UI click blips were removed on request; the rest of the effects are untouched.
    if (name === 'tick') return;
    if (!this._sfxReady()) return;
    if (name === 'breach') this.playSample('roar', { gain: 0.95, rate: 0.9 + Math.random() * 0.2 });
    else if (name === 'rumble') this.playSample('rumble', { gain: 0.8, rate: 0.85 + Math.random() * 0.3 });
    else if (name === 'drop') this.playSample('rumble', { gain: 0.6, rate: 1.3 });
    const ctx = this.ctx;
    const now = ctx.currentTime;

    if (name === 'thumper') {
      const buffer = this._sfxBuffers.get('thumper');
      if (buffer) {
        if (this._thumperSource) {
          try {
            this._thumperSource.stop();
          } catch {
            /* already stopped */
          }
          this._thumperSource = null;
        }
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        const gain = ctx.createGain();
        const start = 0.35;
        const duration = 3.2;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.9, now + 0.04);
        gain.gain.setValueAtTime(0.9, now + duration - 0.55);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        src.connect(gain);
        gain.connect(this.master);
        src.start(now, start, duration);
        this._thumperSource = src;
        src.onended = () => {
          if (this._thumperSource === src) this._thumperSource = null;
        };

        // low weight under the recorded drum
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(88, now);
        sub.frequency.exponentialRampToValueAtTime(34, now + 0.5);
        this._env(subGain, now, 0.5, 0.008, 0.55);
        sub.connect(subGain);
        subGain.connect(this.master);
        sub.start(now);
        sub.stop(now + 0.7);
        return;
      }
      // Sample not decoded yet: fall back to the synthesised thump.
      name = 'thump';
    }

    if (name === 'thump') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(92, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + 0.42);
      this._env(gain, now, 0.55, 0.008, 0.5);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.6);

      const noise = ctx.createBufferSource();
      noise.buffer = this._noiseBuffer(0.35);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 240;
      const ng = ctx.createGain();
      this._env(ng, now, 0.25, 0.004, 0.24);
      noise.connect(lp);
      lp.connect(ng);
      ng.connect(this.master);
      noise.start(now);
      noise.stop(now + 0.35);
      return;
    }

    if (name === 'rumble' || name === 'breach') {
      const duration = name === 'breach' ? 2.4 : 1.4;
      const noise = ctx.createBufferSource();
      noise.buffer = this._noiseBuffer(duration);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(name === 'breach' ? 900 : 160, now);
      lp.frequency.exponentialRampToValueAtTime(55, now + duration);
      lp.Q.value = 1.4;
      const g = ctx.createGain();
      this._env(g, now, name === 'breach' ? 0.6 : 0.32, 0.05, duration * 0.9);
      noise.connect(lp);
      lp.connect(g);
      g.connect(this.master);
      noise.start(now);
      noise.stop(now + duration + 0.1);

      const sub = ctx.createOscillator();
      const sg = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(name === 'breach' ? 58 : 42, now);
      sub.frequency.exponentialRampToValueAtTime(24, now + duration);
      this._env(sg, now, 0.4, 0.06, duration * 0.8);
      sub.connect(sg);
      sg.connect(this.master);
      sub.start(now);
      sub.stop(now + duration + 0.1);
      return;
    }

    if (name === 'spice') {
      [1046.5, 1318.5, 1568].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        const t = now + i * 0.045;
        this._env(g, t, 0.07, 0.005, 0.32);
        osc.connect(g);
        g.connect(this.master);
        osc.start(t);
        osc.stop(t + 0.4);
      });
      return;
    }

    if (name === 'whoosh') {
      const noise = ctx.createBufferSource();
      noise.buffer = this._noiseBuffer(1.2);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(280, now);
      bp.frequency.exponentialRampToValueAtTime(1500, now + 0.8);
      bp.Q.value = 0.6;
      const g = ctx.createGain();
      this._env(g, now, 0.2, 0.18, 0.7);
      noise.connect(bp);
      bp.connect(g);
      g.connect(this.master);
      noise.start(now);
      noise.stop(now + 1.1);
      return;
    }

    if (name === 'tick') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = 1180;
      this._env(g, now, 0.025, 0.003, 0.05);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.08);
      return;
    }

    if (name === 'drop') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(50, now + 0.25);
      this._env(g, now, 0.3, 0.005, 0.3);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.35);
    }
  }

  /* ---------------- state ---------------- */

  getAnalyser() {
    return this.analyser;
  }

  getLevels() {
    if (!this.analyser || !this._freqData) return null;
    this.analyser.getByteFrequencyData(this._freqData);
    return this._freqData;
  }

  getState() {
    const current = this.ost && !this.ost.paused ? this.ost.currentTime : 0;
    const duration = this.ost && Number.isFinite(this.ost.duration) ? this.ost.duration : 0;
    return {
      playing: this.playing,
      mode: this.mode,
      muted: this.muted,
      volume: this.volume,
      loadedOst: this.loadedOst,
      title:
        this.mode === 'ost' && this.loadedOst
          ? this.ostTitle
          : CONFIG.music.generatedTitle,
      subtitle:
        this.mode === 'ost' && this.loadedOst
          ? this.ostArtist || 'OST SLOT · LOCAL FILE'
          : CONFIG.music.generatedSub,
      currentTime: current,
      duration,
    };
  }

  emit() {
    this.dispatchEvent(new CustomEvent('change', { detail: this.getState() }));
  }

  updateFromMedia() {
    // Called by the UI clock; emits only when meaningful values move.
    const now = performance.now();
    if (now - this._lastEmit > 500) {
      this._lastEmit = now;
      if (this.mode === 'ost') this.emit();
    }
  }
}
