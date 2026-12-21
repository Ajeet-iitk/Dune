(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // js/config.js
  var CONFIG = {
    /* GitHub account whose repositories become spice harvesters. */
    githubUsername: "Ajeet-iitk",
    /* How many repositories crawl the hero dunes at once. Harvest lists the
       full public roster; the desert rotates a small random cast of this size,
       with harvesters driving in and leaving over time. */
    homeHarvesters: 6,
    homeHarvestersMobile: 4,
    /* Max pages of 100 repositories to page through on GitHub (auto-adds future repos). */
    maxRepoPages: 5,
    /* Cards shown per "See more" batch in the Harvest gallery. */
    repoBatchSize: 9,
    /* Desert inhabitants. */
    wormCount: 3,
    maxThumpers: 3,
    thumperLifetime: 32e3,
    // ms before a thumper sinks back into the sand
    /* ------------------------------------------------------------
       SOUNDTRACK SLOT
       Hans Zimmer's Dune soundtrack is the default background score.
       Replace `src` to ship a different permanent track, or use the
       on-page "Load OST" slot at runtime. The generative drone stays
       available as track 01.
       ------------------------------------------------------------ */
    music: {
      src: "assets/audio/hans-zimmer-dune.mp3",
      title: "Hans Zimmer \u2014 Dune Soundtrack",
      artist: "Dune OST \xB7 Live Performance",
      generatedTitle: "Arrakis Resonance",
      generatedSub: "GENERATIVE DRONE \xB7 4 OSCILLATORS"
    },
    /* Cache live GitHub data for this many milliseconds. */
    repoCacheTTL: 1e3 * 60 * 30,
    /* GitHub Pages / live site link used in the footer. */
    siteUrl: "https://ajeet-iitk.github.io/Dune/"
  };
  var LANGUAGE_COLORS = {
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    HTML: "#e34c26",
    CSS: "#9b6dd6",
    Python: "#3572a5",
    "Jupyter Notebook": "#da5b0b",
    C: "#555555",
    "C++": "#f34b7d",
    Java: "#b07219",
    Kotlin: "#a97bff",
    Rust: "#dea584",
    Go: "#00add8",
    Shell: "#89e051",
    Vue: "#41b883",
    Svelte: "#ff3e00",
    default: "#c9a878"
  };
  var FALLBACK_REPOS = [
    {
      name: "Noor",
      description: "NOOR \u2014 The Last Light: a handcrafted cosmic arcade fable. A playable browser game with a Star Atlas, Raga Lab, generative music and 12 hidden mysteries. Zero engines, zero build step.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      size: 1790,
      updated: "2026-12-18T04:56:54Z",
      url: "https://github.com/Ajeet-iitk/Noor",
      homepage: "https://ajeet-iitk.github.io/Noor/",
      topics: ["canvas", "creative-coding", "generative-music", "github-pages"]
    },
    {
      name: "akash",
      description: "A game about the space between \u2014 a gravitational drifter in a sky that remembers.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      size: 4832,
      updated: "2026-12-03T04:38:06Z",
      url: "https://github.com/Ajeet-iitk/akash",
      homepage: "https://ajeet-iitk.github.io/akash/",
      topics: ["canvas", "webgl", "space", "zero-dependencies"]
    },
    {
      name: "PhotoExhibition",
      description: "A photographic exhibition rendered in the browser. Image, light and interface in slow orbit.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      size: 20832,
      updated: "2026-12-03T03:38:27Z",
      url: "https://github.com/Ajeet-iitk/PhotoExhibition",
      homepage: "https://ajeet-iitk.github.io/PhotoExhibition/",
      topics: []
    },
    {
      name: "family-tree",
      description: "Sakura family tree: a living tree on a textured wall.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      size: 22477,
      updated: "2026-12-02T03:44:15Z",
      url: "https://github.com/Ajeet-iitk/family-tree",
      homepage: "https://ajeet-iitk.github.io/family-tree/",
      topics: []
    },
    {
      name: "mental-maths",
      description: "Fast, free mental-maths trainer: 14 research-based exercises, adaptive difficulty, daily workout, timers, music, day/night mode. Works offline.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      size: 49669,
      updated: "2026-12-01T15:15:46Z",
      url: "https://github.com/Ajeet-iitk/mental-maths",
      homepage: "https://ajeet-iitk.github.io/mental-maths/",
      topics: []
    },
    {
      name: "IVC",
      description: "Indus Valley Civilization \u2014 an interactive excavation.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      size: 19208,
      updated: "2026-11-29T08:36:36Z",
      url: "https://github.com/Ajeet-iitk/IVC",
      homepage: "https://ajeet-iitk.github.io/IVC/",
      topics: []
    },
    {
      name: "noonfall",
      description: "NOONFALL \u2014 a game of light and absence. A single-screen puzzle-platformer where sunlight erases the world and only shadow is solid.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      size: 595,
      updated: "2026-11-26T02:54:18Z",
      url: "https://github.com/Ajeet-iitk/noonfall",
      homepage: "https://ajeet-iitk.github.io/noonfall/",
      topics: []
    },
    {
      name: "upsc-desk",
      description: "Interactive 3D UPSC aspirant desk \u2014 Three.js + cannon-es physics, day/night, laptop OS.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      size: 10913,
      updated: "2026-11-21T12:24:55Z",
      url: "https://github.com/Ajeet-iitk/upsc-desk",
      homepage: "https://ajeet-iitk.github.io/upsc-desk/",
      topics: []
    },
    {
      name: "ChiriyaUdd",
      description: "The courtyard game of flying names \u2014 hold the palm, lift only when it flies. Vanilla JS, procedural music, 127 trilingual names.",
      language: "JavaScript",
      stars: 0,
      forks: 0,
      size: 41030,
      updated: "2026-11-17T09:45:13Z",
      url: "https://github.com/Ajeet-iitk/ChiriyaUdd",
      homepage: "https://ajeet-iitk.github.io/ChiriyaUdd/",
      topics: []
    }
  ];

  // js/audio.js
  var STORE = {
    volume: "arrakis:volume",
    muted: "arrakis:muted"
  };
  var SFX_SAMPLES = {
    thumper: "assets/audio/dune-thumper.mp3"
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
      return value === null ? fallback : value === "1";
    } catch {
      return fallback;
    }
  }
  var AudioEngine = class extends EventTarget {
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
      this.mode = "drone";
      this.volume = Math.min(1, Math.max(0, readNumber(STORE.volume, 0.7)));
      this.muted = readBool(STORE.muted, false);
      this.ost = null;
      this.ostSource = null;
      this.ostRouted = false;
      this.ostUrl = null;
      this.ostTitle = "";
      this.ostArtist = "";
      this.loadedOst = false;
      this._freqData = null;
      this._lastEmit = 0;
      this._sfxBuffers = /* @__PURE__ */ new Map();
      this._sfxLoading = /* @__PURE__ */ new Map();
      this._thumperSource = null;
      this._userPaused = false;
      this._gestureArmed = false;
      this._onGesture = null;
    }
    /* ---------------- context ---------------- */
    ensureContext() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {
        });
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
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {
      });
    }
    _preloadSfx() {
      if (!this.ctx) return;
      for (const [name, url] of Object.entries(SFX_SAMPLES)) {
        if (this._sfxBuffers.has(name) || this._sfxLoading.has(name)) continue;
        const loading = fetch(url).then((res) => {
          if (!res.ok) throw new Error(`SFX ${res.status}`);
          return res.arrayBuffer();
        }).then((data) => this.ctx.decodeAudioData(data)).then((buffer) => {
          this._sfxBuffers.set(name, buffer);
          this._sfxLoading.delete(name);
        }).catch(() => {
          this._sfxLoading.delete(name);
        });
        this._sfxLoading.set(name, loading);
      }
    }
    /* Start the default soundtrack on the first gesture that is not an
       explicit audio transport control (those handle themselves). */
    primeDefault() {
      if (!this.loadedOst || this.mode !== "ost" || this.muted) return;
      this._userPaused = false;
      this._armGesture();
    }
    _armGesture() {
      if (this._gestureArmed) return;
      this._gestureArmed = true;
      const EXCLUDE = "#sound-toggle, #console-play, #dock-play, #console-mute, #dock-mute, #console-volume, #dock-volume, #track-drone, #track-ost, #ost-drop, #ost-file, #slot-replace, #slot-clear, .audio-dock";
      this._onGesture = (event) => {
        const target = event.target;
        const node = target && target.closest ? target : null;
        if (node && node.closest(EXCLUDE)) return;
        if (event.type === "keydown") {
          if (node && node.closest('input, textarea, select, [contenteditable="true"]')) return;
          const key = String(event.key || "").toLowerCase();
          if (key === "m" || key === " " || event.code === "Space") return;
        }
        this._disarmGesture();
        if (this._userPaused || this.muted || !this.loadedOst || this.mode !== "ost" || this.playing) {
          return;
        }
        this.unlock();
        this.playOst().then((ok) => {
          if (!ok && !this._userPaused && !this.muted) this._armGesture();
        });
      };
      window.addEventListener("pointerdown", this._onGesture, { capture: true, passive: true });
      window.addEventListener("keydown", this._onGesture, { capture: true, passive: true });
    }
    _disarmGesture() {
      if (!this._gestureArmed || !this._onGesture) return;
      window.removeEventListener("pointerdown", this._onGesture, { capture: true });
      window.removeEventListener("keydown", this._onGesture, { capture: true });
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
        localStorage.setItem(STORE.muted, this.muted ? "1" : "0");
      } catch {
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
      lowpass.type = "lowpass";
      lowpass.frequency.value = 460;
      lowpass.Q.value = 0.7;
      lowpass.connect(bus);
      bus.connect(this.master);
      const delay = ctx.createDelay(1.2);
      delay.delayTime.value = 0.47;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.28;
      const damp = ctx.createBiquadFilter();
      damp.type = "lowpass";
      damp.frequency.value = 1200;
      const wet = ctx.createGain();
      wet.gain.value = 0.22;
      bus.connect(delay);
      delay.connect(damp);
      damp.connect(feedback);
      feedback.connect(delay);
      delay.connect(wet);
      wet.connect(this.master);
      const voices = [
        { freq: 36.71, type: "sine", gain: 0.55, detune: 0 },
        { freq: 55, type: "sine", gain: 0.22, detune: 4 },
        { freq: 73.42, type: "triangle", gain: 0.1, detune: -3 },
        { freq: 110, type: "sine", gain: 0.045, detune: 7 }
      ];
      voices.forEach((voice, index) => {
        const osc = ctx.createOscillator();
        osc.type = voice.type;
        osc.frequency.value = voice.freq;
        osc.detune.value = voice.detune;
        const gain = ctx.createGain();
        gain.gain.value = voice.gain;
        const lfo = ctx.createOscillator();
        lfo.type = "sine";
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
      const noiseBuffer = this._noiseBuffer(5);
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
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
      this.mode = "drone";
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
      if (!file) throw new Error("No file selected.");
      if (!/^audio\//.test(file.type) && !/\.(mp3|ogg|wav|m4a|aac|flac)$/i.test(file.name)) {
        throw new Error("That is not an audio file the desert can read.");
      }
      if (this.ostUrl) URL.revokeObjectURL(this.ostUrl);
      this.ostUrl = URL.createObjectURL(file);
      const title = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      this._setOst(this.ostUrl, title, "LOCAL OST \xB7 STORED IN YOUR BROWSER");
      return this.ostTitle;
    }
    async loadOstFromUrl(url, title, artist = "") {
      this._setOst(url, title || CONFIG.music.title, artist || CONFIG.music.artist);
      return this.ostTitle;
    }
    _setOst(url, title, artist) {
      this._pauseOst();
      if (this.ostSource) {
        try {
          this.ostSource.disconnect();
        } catch {
        }
        this.ostSource = null;
        this.ostRouted = false;
      }
      this.ost = new Audio();
      this.ost.preload = "auto";
      this.ost.playsInline = true;
      this.ost.loop = true;
      this.ost.src = url;
      this.ost.volume = this.volume;
      this.ost.muted = this.muted;
      this.ostTitle = title;
      this.ostArtist = artist;
      this.loadedOst = true;
      this.mode = "ost";
      this.playing = false;
      this.stopDrone(true);
      const el = this.ost;
      el.addEventListener(
        "error",
        () => {
          if (this.ost === el) this.clearOst();
        },
        { once: true }
      );
      this.emit();
    }
    _routeOst() {
      if (!this.ctx || !this.ost || this.ostRouted) return;
      if (location.protocol === "file:") {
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
        if (this.ctx.state === "suspended") await this.ctx.resume().catch(() => {
        });
        await this.ost.play();
        this.playing = true;
        this.mode = "ost";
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
      if (this.mode === "ost") this.playing = false;
    }
    pause() {
      this._userPaused = true;
      this._disarmGesture();
      if (this.mode === "ost") this._pauseOst();
      else this.stopDrone();
      this.playing = false;
      this.emit();
    }
    async play() {
      if (this.mode === "ost" && this.ost) return this.playOst();
      this.startDrone();
      return true;
    }
    async toggle() {
      if (this.playing) this.pause();
      else await this.play();
    }
    async selectTrack(mode) {
      if (mode === "ost") {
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
        }
        this.ostSource = null;
      }
      if (this.ostUrl) URL.revokeObjectURL(this.ostUrl);
      this.ost = null;
      this.ostUrl = null;
      this.ostTitle = "";
      this.ostArtist = "";
      this.loadedOst = false;
      this.ostRouted = false;
      this.mode = "drone";
      this.playing = false;
      this.emit();
    }
    /* ---------------- effects ---------------- */
    _sfxReady() {
      return this.ctx && !this.muted && this.ctx.state === "running";
    }
    _env(gain, when, peak, attack, decay) {
      gain.gain.setValueAtTime(1e-4, when);
      gain.gain.exponentialRampToValueAtTime(Math.max(2e-4, peak), when + attack);
      gain.gain.exponentialRampToValueAtTime(1e-4, when + attack + decay);
    }
    sfx(name) {
      if (name === "tick") return;
      if (!this._sfxReady()) return;
      const ctx = this.ctx;
      const now = ctx.currentTime;
      if (name === "thumper") {
        const buffer = this._sfxBuffers.get("thumper");
        if (buffer) {
          if (this._thumperSource) {
            try {
              this._thumperSource.stop();
            } catch {
            }
            this._thumperSource = null;
          }
          const src = ctx.createBufferSource();
          src.buffer = buffer;
          const gain = ctx.createGain();
          const start = 0.35;
          const duration = 3.2;
          gain.gain.setValueAtTime(1e-4, now);
          gain.gain.exponentialRampToValueAtTime(0.9, now + 0.04);
          gain.gain.setValueAtTime(0.9, now + duration - 0.55);
          gain.gain.exponentialRampToValueAtTime(1e-4, now + duration);
          src.connect(gain);
          gain.connect(this.master);
          src.start(now, start, duration);
          this._thumperSource = src;
          src.onended = () => {
            if (this._thumperSource === src) this._thumperSource = null;
          };
          const sub = ctx.createOscillator();
          const subGain = ctx.createGain();
          sub.type = "sine";
          sub.frequency.setValueAtTime(88, now);
          sub.frequency.exponentialRampToValueAtTime(34, now + 0.5);
          this._env(subGain, now, 0.5, 8e-3, 0.55);
          sub.connect(subGain);
          subGain.connect(this.master);
          sub.start(now);
          sub.stop(now + 0.7);
          return;
        }
        name = "thump";
      }
      if (name === "thump") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(92, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.42);
        this._env(gain, now, 0.55, 8e-3, 0.5);
        osc.connect(gain);
        gain.connect(this.master);
        osc.start(now);
        osc.stop(now + 0.6);
        const noise = ctx.createBufferSource();
        noise.buffer = this._noiseBuffer(0.35);
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 240;
        const ng = ctx.createGain();
        this._env(ng, now, 0.25, 4e-3, 0.24);
        noise.connect(lp);
        lp.connect(ng);
        ng.connect(this.master);
        noise.start(now);
        noise.stop(now + 0.35);
        return;
      }
      if (name === "rumble" || name === "breach") {
        const duration = name === "breach" ? 2.4 : 1.4;
        const noise = ctx.createBufferSource();
        noise.buffer = this._noiseBuffer(duration);
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(name === "breach" ? 900 : 160, now);
        lp.frequency.exponentialRampToValueAtTime(55, now + duration);
        lp.Q.value = 1.4;
        const g = ctx.createGain();
        this._env(g, now, name === "breach" ? 0.6 : 0.32, 0.05, duration * 0.9);
        noise.connect(lp);
        lp.connect(g);
        g.connect(this.master);
        noise.start(now);
        noise.stop(now + duration + 0.1);
        const sub = ctx.createOscillator();
        const sg = ctx.createGain();
        sub.type = "sine";
        sub.frequency.setValueAtTime(name === "breach" ? 58 : 42, now);
        sub.frequency.exponentialRampToValueAtTime(24, now + duration);
        this._env(sg, now, 0.4, 0.06, duration * 0.8);
        sub.connect(sg);
        sg.connect(this.master);
        sub.start(now);
        sub.stop(now + duration + 0.1);
        return;
      }
      if (name === "spice") {
        [1046.5, 1318.5, 1568].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.value = freq;
          const t = now + i * 0.045;
          this._env(g, t, 0.07, 5e-3, 0.32);
          osc.connect(g);
          g.connect(this.master);
          osc.start(t);
          osc.stop(t + 0.4);
        });
        return;
      }
      if (name === "whoosh") {
        const noise = ctx.createBufferSource();
        noise.buffer = this._noiseBuffer(1.2);
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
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
      if (name === "tick") {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "square";
        osc.frequency.value = 1180;
        this._env(g, now, 0.025, 3e-3, 0.05);
        osc.connect(g);
        g.connect(this.master);
        osc.start(now);
        osc.stop(now + 0.08);
        return;
      }
      if (name === "drop") {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(50, now + 0.25);
        this._env(g, now, 0.3, 5e-3, 0.3);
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
        title: this.mode === "ost" && this.loadedOst ? this.ostTitle : CONFIG.music.generatedTitle,
        subtitle: this.mode === "ost" && this.loadedOst ? this.ostArtist || "OST SLOT \xB7 LOCAL FILE" : CONFIG.music.generatedSub,
        currentTime: current,
        duration
      };
    }
    emit() {
      this.dispatchEvent(new CustomEvent("change", { detail: this.getState() }));
    }
    updateFromMedia() {
      const now = performance.now();
      if (now - this._lastEmit > 500) {
        this._lastEmit = now;
        if (this.mode === "ost") this.emit();
      }
    }
  };

  // js/desert.js
  var TAU = Math.PI * 2;
  var clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  var lerp = (a, b, t) => a + (b - a) * t;
  var rand = (a, b) => a + Math.random() * (b - a);
  var pick = (list) => list[Math.random() * list.length | 0];
  var dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
  var angleDiff = (a, b) => {
    let d = (b - a) % TAU;
    if (d > Math.PI) d -= TAU;
    if (d < -Math.PI) d += TAU;
    return d;
  };
  var rgba = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  var DAY = {
    skyTop: [246, 229, 194],
    skyBot: [206, 165, 108],
    duneLight: [252, 238, 203],
    duneMid: [224, 193, 143],
    duneDark: [166, 123, 74],
    grain: [
      [252, 239, 208],
      [235, 210, 165],
      [201, 166, 115],
      [151, 113, 69]
    ],
    shadow: [84, 55, 28],
    accent: [255, 115, 38],
    accentSoft: [255, 176, 102],
    ink: [36, 23, 12],
    glow: [255, 196, 118],
    moon: [255, 247, 222],
    haze: [255, 228, 178]
  };
  var NIGHT = {
    skyTop: [16, 20, 44],
    skyBot: [62, 52, 86],
    duneLight: [170, 156, 196],
    duneMid: [102, 92, 134],
    duneDark: [48, 42, 74],
    grain: [
      [186, 168, 204],
      [144, 128, 174],
      [98, 86, 128],
      [62, 54, 92]
    ],
    shadow: [10, 9, 24],
    accent: [255, 133, 63],
    accentSoft: [255, 186, 120],
    ink: [235, 221, 198],
    glow: [255, 154, 86],
    moon: [206, 220, 255],
    haze: [112, 136, 204]
  };
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function mix(a, b, t) {
    return [
      Math.round(lerp(a[0], b[0], t)),
      Math.round(lerp(a[1], b[1], t)),
      Math.round(lerp(a[2], b[2], t))
    ];
  }
  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }
  var DesertEngine = class {
    constructor(canvas, options = {}) {
      /* ------------------------------------------------------------
         loop
         ------------------------------------------------------------ */
      __publicField(this, "_frame", (now) => {
        if (!this.running) return;
        const rawDt = (now - this.last) / 1e3 || 0.016;
        this.last = now;
        const dt = Math.min(0.05, rawDt);
        if (!this.sceneVisible && !this.armed) {
          this._hiddenAccum += rawDt;
          if (this._hiddenAccum < 0.066) {
            this._raf = requestAnimationFrame(this._frame);
            return;
          }
          this._hiddenAccum = 0;
        }
        this.time += dt;
        this._updateTheme(dt);
        this._updateDune(dt);
        this._updateGrains(dt);
        this._updateGrooves(dt);
        this._updatePit(dt);
        this._updateParticles(dt);
        this._updateRipples(dt);
        this._updateSpice(dt);
        this._updateHarvesters(dt);
        this._updateCarryalls(dt);
        this._updateRaids(dt);
        this._updateWorms(dt);
        this._updateThumpers(dt);
        this._updateCamera(dt);
        this._draw();
        this._emitStats();
        if (!this.qualityLock && this.sceneVisible && this.quality < 2 && rawDt > 0 && rawDt < 0.2) {
          if (this._perfGrace > 0) {
            this._perfGrace -= rawDt;
          } else {
            this._perfTime += rawDt;
            this._perfFrames += 1;
            if (this._perfFrames >= 70) {
              const avg = this._perfTime / this._perfFrames;
              this._perfFrames = 0;
              this._perfTime = 0;
              if (avg > 1 / 44) {
                this.quality += 1;
                this.resize();
                this._draw();
                this._perfGrace = 1.2;
              }
            }
          }
        }
        this._raf = requestAnimationFrame(this._frame);
      });
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d", { alpha: false });
      this.onSelectRepo = options.onSelectRepo || (() => {
      });
      this.onToast = options.onToast || (() => {
      });
      this.onStats = options.onStats || (() => {
      });
      this.onHover = options.onHover || (() => {
      });
      this.onModeChange = options.onModeChange || (() => {
      });
      this.onWormSign = options.onWormSign || (() => {
      });
      this.onDig = options.onDig || (() => {
      });
      this.audio = options.audio || null;
      this.w = 0;
      this.h = 0;
      this.dpr = 1;
      this.time = 0;
      this.last = 0;
      this.running = true;
      this.sceneVisible = true;
      this.repos = [];
      this.roster = [];
      this.harvesters = [];
      this.rotateTimer = rand(7, 13);
      this.duneActive = false;
      this.carryalls = [];
      this.fremen = [];
      this.raidTimer = 12;
      this.grooves = [];
      this.pit = null;
      this._pitCand = null;
      this._pitDug = 0;
      this.huntTimer = 0;
      this.duneScore = { saved: 0, lost: 0 };
      this.duneMix = 0;
      this.duneTimer = 0;
      this.duneClashTimer = 0;
      this.duneSpiceTimer = 0;
      this.worms = [];
      this.thumpers = [];
      this.spicePatches = [];
      this.grains = [];
      this.particles = [];
      this.ripples = [];
      this.stars = [];
      this.dunes = [];
      this.pointer = {
        x: -999,
        y: -999,
        inside: false,
        speed: 0,
        downX: 0,
        downY: 0,
        moved: 0
      };
      this.armed = false;
      this.hoverRepo = null;
      this.highlight = { name: "", until: 0 };
      this.shake = 0;
      this.flash = 0;
      this.wind = 10;
      this.gustT = 0;
      this.gustDir = 1;
      this.sandStreaks = [];
      this.spiceHarvested = 0;
      this.spiceBursts = 0;
      this.nightT = 0;
      this.nightTarget = 0;
      this.nightFrom = 0;
      this.nightElapsed = 0;
      this.nightDur = REDUCED ? 0.7 : 3.6;
      this.pal = this._palette(0);
      this.palT = -1;
      this.breachTimer = rand(4, 8);
      this.thumperSeq = 0;
      this.lastThumpSfx = 0;
      this.lastSpiceSfx = 0;
      this.lastRipple = 0;
      this.ambientDust = 0;
      this.statsTimer = 0;
      this.tooltipCooldown = 0;
      this.opts = { depth: true, raids: true, hunts: true, windScale: 1 };
      this.qualityLock = false;
      this.quality = 0;
      this._perfFrames = 0;
      this._perfTime = 0;
      this._perfGrace = 2;
      this._hiddenAccum = 0;
      this._gradKey = "";
      this._skyKey = "";
      this._glowSprite = null;
      this._glowPal = null;
      if (!this._grainBuckets) {
        this._grainBuckets = [[], [], [], []];
        this._grainsHotLow = [];
        this._grainsHotHigh = [];
        this._grainsSparks = [];
      }
      this._onResize = this._debounce(() => {
        this.resize();
        this._draw();
      }, 180);
      this._onVisibility = () => {
        if (document.hidden) {
          this.running = false;
          cancelAnimationFrame(this._raf);
        } else if (!this.running) {
          this.running = true;
          this.last = performance.now();
          this._raf = requestAnimationFrame(this._frame);
        }
      };
      this._bind();
      this.resize();
      this._seedStars();
      this._seedSpice();
      this._seedWorms();
      this._raf = requestAnimationFrame(this._frame);
    }
    /* ------------------------------------------------------------
       setup
       ------------------------------------------------------------ */
    _bind() {
      window.addEventListener("resize", this._onResize, { passive: true });
      document.addEventListener("visibilitychange", this._onVisibility);
      window.addEventListener(
        "pointermove",
        (e) => {
          const p = this.pointer;
          const dx = e.clientX - p.x;
          const dy = e.clientY - p.y;
          p.moved = Math.hypot(dx, dy);
          if (p.inside) {
            p.speed = Math.min(90, p.speed * 0.72 + p.moved * 0.9);
            this._stir(e.clientX, e.clientY, dx, dy);
            this._addGroove(e.clientX, e.clientY);
            const c = this._pitCand;
            if (c && !this.pit && Math.hypot(e.clientX - c.x, e.clientY - c.y) > 36) this._pitCand = null;
          } else {
            p.speed = 0;
          }
          p.x = e.clientX;
          p.y = e.clientY;
          p.inside = true;
          this.tooltipCooldown = 0.05;
        },
        { passive: true }
      );
      window.addEventListener("pointerdown", (e) => {
        const p = this.pointer;
        p.downX = e.clientX;
        p.downY = e.clientY;
        p.moved = 0;
        p.inside = true;
        p.x = e.clientX;
        p.y = e.clientY;
        if (this.audio) this.audio.unlock();
        this._pitCand = null;
        if ((e.button === void 0 || e.button === 0) && !this.armed && this.sceneVisible) {
          const t = e.target;
          const onUi = t && t.closest && t.closest(
            'a,button,input,select,textarea,label,[role="button"],.repo-card,.modal,.repo-drawer,.nav,.audio-dock,.arm-banner,.mobile-menu,.dune-exit,.dune-tools,.telemetry'
          );
          if (!onUi) this._pitCand = { x: e.clientX, y: e.clientY, t0: performance.now() };
        }
      });
      window.addEventListener(
        "pointerup",
        (e) => {
          if (e.button !== void 0 && e.button > 0) return;
          this._pitCand = null;
          if (this.pit) {
            this._releasePit(true);
            return;
          }
          const moved = Math.hypot(e.clientX - this.pointer.downX, e.clientY - this.pointer.downY);
          if (moved > 16) return;
          if (performance.now() - this._pitDug < 250) return;
          const target = e.target;
          if (target && target.closest && target.closest(
            'a,button,input,select,textarea,label,[role="button"],.repo-card,.modal,.repo-drawer,.nav,.audio-dock,.arm-banner,.mobile-menu,.dune-exit'
          )) {
            return;
          }
          if (this.armed) {
            if (!this.duneActive && window.scrollY > this.h * 0.9) {
              this.onToast("Return to the desert to plant a thumper.", "warn");
              return;
            }
            this.placeThumper(e.clientX, e.clientY);
            return;
          }
          if (window.scrollY < this.h * 0.85) {
            const hit = this._hitHarvester(e.clientX, e.clientY);
            if (hit) this.onSelectRepo(hit.repo);
          }
        },
        { passive: true }
      );
      window.addEventListener("pointerleave", () => {
        this.pointer.inside = false;
      });
      window.addEventListener("pointercancel", () => {
        this._pitCand = null;
        if (this.pit) this._releasePit(false);
      });
      window.addEventListener("blur", () => {
        this._pitCand = null;
        if (this.pit) this._releasePit(false);
      });
      window.addEventListener(
        "scroll",
        () => {
          this.sceneVisible = this.duneActive || window.scrollY < this.h * 0.82;
          if (!this.sceneVisible && this.hoverRepo) {
            this.hoverRepo = null;
            this.onHover(null);
          }
        },
        { passive: true }
      );
    }
    _debounce(fn, wait) {
      let timer;
      return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), wait);
      };
    }
    resize() {
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      const mobile = this.w < 760;
      const caps = mobile ? [1.4, 1.2, 1] : [1.6, 1.3, 1];
      this.dpr = Math.min(window.devicePixelRatio || 1, caps[this.quality] || 1);
      this.canvas.width = Math.floor(this.w * this.dpr);
      this.canvas.height = Math.floor(this.h * this.dpr);
      this.canvas.style.width = `${this.w}px`;
      this.canvas.style.height = `${this.h}px`;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.sceneVisible = this.duneActive || window.scrollY < this.h * 0.82;
      this._buildDunes();
      this._buildRelief();
      this._seedSandStreaks();
      this._seedGrains();
      this._seedStars();
      const margin = 40;
      this.harvesters.forEach((h) => {
        h.x = clamp(h.x, margin, this.w - margin);
        h.y = clamp(h.y, margin, this.h - margin);
      });
      this.worms.forEach((w) => {
        w.x = clamp(w.x, margin, this.w - margin);
        w.y = clamp(w.y, margin, this.h - margin);
      });
      this.spicePatches.forEach((s) => {
        s.x = clamp(s.x, margin, this.w - margin);
        s.y = clamp(s.y, margin, this.h - margin);
      });
      this.thumpers.forEach((t) => {
        t.x = clamp(t.x, margin, this.w - margin);
        t.y = clamp(t.y, margin, this.h - margin);
      });
    }
    _buildDunes() {
      const count = Math.ceil(this.h / 32) + 8;
      this.dunes = Array.from({ length: count }, (_, i) => ({
        y: i / count * (this.h + 80) - 40 + rand(-14, 14),
        amp: rand(5, 15),
        freq: rand(32e-4, 0.0115),
        phase: rand(0, TAU),
        drift: rand(0.035, 0.15) * (Math.random() > 0.5 ? 1 : -1),
        width: rand(1, 2.8),
        alpha: rand(0.045, 0.15),
        tone: Math.random(),
        big: Math.random() > 0.78
      }));
    }
    /* Lit dune relief: a wind-shaped height field (long gentle windward slopes,
       sharp slip-face crests, fine wind ripples) baked once per resize into two
       small alpha layers (sunlit / shaded) that are tinted and drifted per frame. */
    _buildRelief() {
      const sc = 0.4;
      const span = Math.ceil(this.w * 1.3);
      const pw = Math.max(16, Math.ceil(span * sc));
      const ph = Math.max(16, Math.ceil(this.h * sc));
      const inv = 1 / sc;
      const seed = Math.random() * 100;
      const saw = (u) => {
        u -= Math.floor(u);
        return u < 0.86 ? Math.pow(u / 0.86, 1.6) : 1 - (u - 0.86) / 0.14;
      };
      const ca = Math.cos(-1.22);
      const sa = Math.sin(-1.22);
      const H = new Float32Array(pw * ph);
      for (let y = 0; y < ph; y += 1) {
        const Y = y * inv;
        for (let x = 0; x < pw; x += 1) {
          const X = x * inv;
          const wx = X + Math.sin(Y * 0.024 + seed) * 34 + Math.sin(Y * 0.06 + X * 0.012 + seed * 2) * 12;
          const wy = Y + Math.sin(X * 0.019 + seed * 3) * 26;
          const along = wx * ca + wy * sa;
          const across = wy * ca - wx * sa;
          let hgt = saw(along / 150) + saw((along * 0.92 - across * 0.38 + 140) / 84 + 0.37) * 0.5;
          hgt += Math.sin(X * 4e-3 + seed) * 0.1 + Math.sin(Y * 6e-3 + X * 2e-3) * 0.08;
          hgt += Math.sin(along / 6.5 + Math.sin(across * 0.09) * 2.4) * 0.014;
          H[y * pw + x] = hgt;
        }
      }
      const mk = () => {
        const c = document.createElement("canvas");
        c.width = pw;
        c.height = ph;
        return c;
      };
      const lightC = mk();
      const shadeC = mk();
      const lctx = lightC.getContext("2d");
      const sctx = shadeC.getContext("2d");
      const li = lctx.createImageData(pw, ph);
      const si = sctx.createImageData(pw, ph);
      const Lx = -0.72;
      const Ly = -0.69;
      const k = 6;
      for (let y = 1; y < ph - 1; y += 1) {
        for (let x = 1; x < pw - 1; x += 1) {
          const i = y * pw + x;
          const hx = (H[i + 1] - H[i - 1]) * 0.5;
          const hy = (H[i + pw] - H[i - pw]) * 0.5;
          const lit = -(hx * Lx + hy * Ly) * k;
          const o = i * 4;
          if (lit > 0) {
            li.data[o] = 255;
            li.data[o + 1] = 236;
            li.data[o + 2] = 200;
            li.data[o + 3] = Math.min(255, lit * 255);
          } else {
            si.data[o] = 22;
            si.data[o + 1] = 10;
            si.data[o + 2] = 4;
            si.data[o + 3] = Math.min(255, -lit * 255);
          }
        }
      }
      lctx.putImageData(li, 0, 0);
      sctx.putImageData(si, 0, 0);
      this._reliefLight = lightC;
      this._reliefShade = shadeC;
      this._reliefScale = sc;
      this._reliefSpan = span;
    }
    _drawRelief(ctx) {
      if (!this._reliefLight) return;
      const sc = this._reliefScale;
      const range = Math.max(0, this._reliefSpan - this.w);
      const ox = REDUCED ? range * 0.5 : (0.5 + 0.5 * Math.sin(this.time * 0.035)) * range;
      const sx = ox * sc;
      const sw = this.w * sc;
      const sh = this._reliefShade.height;
      const nt = this.nightT;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "low";
      ctx.globalAlpha = lerp(0.24, 0.38, nt);
      ctx.drawImage(this._reliefShade, sx, 0, sw, sh, 0, 0, this.w, this.h);
      ctx.globalAlpha = lerp(0.3, 0.1, nt);
      ctx.drawImage(this._reliefLight, sx, 0, sw, sh, 0, 0, this.w, this.h);
      ctx.restore();
    }
    _seedSandStreaks() {
      const mobile = this.w < 760;
      const count = mobile ? 9 : 18;
      this.sandStreaks = Array.from({ length: count }, () => ({
        x: rand(-this.w * 0.2, this.w),
        y: rand(0.04, 0.96),
        len: rand(60, 230),
        speed: rand(26, 74),
        lift: rand(2, 9),
        phase: rand(0, TAU),
        alpha: rand(0.05, 0.14),
        wide: Math.random() < 0.28
      }));
    }
    _seedGrains() {
      const mobile = this.w < 760;
      const base = REDUCED ? 700 : mobile ? 1100 : 2300;
      const qf = [1, 0.74, 0.52][this.quality] || 1;
      const count = Math.max(
        300,
        Math.floor(base * qf * Math.min(1.25, this.w * this.h / (1440 * 900)) + 220 * qf)
      );
      this.grains = Array.from({ length: count }, () => ({
        x: rand(0, this.w),
        y: rand(0, this.h),
        vx: 0,
        vy: 0,
        hot: 0,
        shade: Math.random() < 0.16 ? 0 : Math.random() < 0.46 ? 1 : Math.random() < 0.82 ? 2 : 3,
        size: Math.random() < 0.78 ? 1.2 : 2,
        spark: Math.random() < 0.055
      }));
    }
    _seedStars() {
      this.stars = Array.from({ length: 150 }, () => ({
        x: Math.random(),
        y: Math.random() * 0.72,
        r: rand(0.4, 1.5),
        phase: rand(0, TAU),
        bright: rand(0.3, 1)
      }));
    }
    _seedSpice() {
      this.spicePatches = [];
      const count = this.w < 760 ? 7 : 11;
      for (let i = 0; i < count; i += 1) {
        this.spicePatches.push(
          this._makeSpice(
            rand(this.w * 0.06, this.w * 0.94),
            rand(this.h * 0.12, this.h * 0.94),
            rand(0.7, 1.25)
          )
        );
      }
    }
    _makeSpice(x, y, scale = 1) {
      const r = rand(38, 78) * scale;
      return {
        x,
        y,
        r,
        amount: 1,
        cooldown: 0,
        phase: rand(0, TAU),
        dots: Array.from({ length: Math.round(22 + r * 0.25) }, () => ({
          a: rand(0, TAU),
          d: Math.pow(Math.random(), 0.62) * r,
          s: rand(0.8, 2.6),
          p: rand(0, TAU),
          hot: Math.random() < 0.3
        }))
      };
    }
    _seedWorms() {
      this.worms = Array.from({ length: CONFIG.wormCount }, (_, i) => {
        const x = rand(this.w * 0.12, this.w * 0.88);
        const y = rand(this.h * 0.18, this.h * 0.9);
        const heading = rand(0, TAU);
        const worm = {
          x,
          y,
          heading,
          speed: rand(56, 96),
          baseSpeed: rand(56, 96),
          radius: rand(10, 13),
          seed: rand(0, 100),
          state: "roam",
          stateT: 0,
          cooldown: rand(1, 6),
          lure: null,
          targetThumper: null,
          maw: 0,
          mawTarget: 0,
          history: [],
          trail: [],
          trailTimer: 0,
          sprayTimer: 0,
          wakeTimer: rand(0, 0.14),
          wakeRing: rand(0.2, 0.9),
          pulseTimer: 0,
          index: i,
          warned: false,
          diveHeading: heading,
          rider: i % 2 === 0 ? { seed: rand(0, 100) } : null
        };
        for (let j = 0; j < 38; j += 1) {
          worm.history.push({
            x: x - Math.cos(heading) * j * 3.6,
            y: y - Math.sin(heading) * j * 3.6
          });
        }
        return worm;
      });
    }
    /* ------------------------------------------------------------
       public controls
       ------------------------------------------------------------ */
    _makeHarvester(repo, i, prev) {
      const size = clamp(0.84 + Math.log10(1 + (repo.size || 0)) / 5.4, 0.84, 1.28) * 0.68;
      const startX = this.w < 760 ? this.w * 0.25 : this.w * 0.4;
      return {
        repo,
        index: Number.isInteger(repo.rosterIndex) ? repo.rosterIndex : i,
        x: prev ? prev.x : rand(startX, this.w * 0.94),
        y: prev ? prev.y : rand(this.h * 0.16, this.h * 0.9),
        heading: prev ? prev.heading : rand(0, TAU),
        speed: prev ? prev.speed : 0,
        size,
        phase: prev ? prev.phase : rand(0, TAU),
        seed: rand(0, 100),
        target: null,
        harvestT: 0,
        panic: 0,
        drum: rand(0, TAU),
        spice: 0,
        history: prev ? prev.history : [],
        pingT: rand(0, 2),
        fade: prev ? prev.fade : 1,
        arriving: false,
        leaving: false
      };
    }
    _castSize() {
      const full = this.roster.length || this.repos.length;
      const base = this.w < 760 ? CONFIG.homeHarvestersMobile || 4 : CONFIG.homeHarvesters || 6;
      return Math.max(1, Math.min(full, base));
    }
    setRepos(repos, roster) {
      const full = Array.isArray(roster) && roster.length ? roster.slice() : repos.slice();
      this.roster = full;
      const old = new Map(this.harvesters.map((h) => [h.repo.name, h]));
      const active = [];
      const seen = /* @__PURE__ */ new Set();
      for (const repo of repos) {
        if (!repo || !repo.name || seen.has(repo.name)) continue;
        seen.add(repo.name);
        active.push(repo);
      }
      const limit = this._castSize();
      if (active.length > limit) active.length = limit;
      this.repos = active;
      this.harvesters = active.map((repo, i) => this._makeHarvester(repo, i, old.get(repo.name)));
      this.rotateTimer = rand(7, 13);
      this._emitStats(true);
    }
    /* New harvesters are airlifted in by a Carryall, as in the films: it flies in
       high, hovers over a drop zone, lowers the crawler on cables and leaves. */
    _spawnArrival(repo) {
      if (!repo || !repo.name) return null;
      const h = this._makeHarvester(repo, this.harvesters.length, null);
      const tx = rand(this.w * 0.2, this.w * 0.8);
      const ty = rand(this.h * 0.3, this.h * 0.76);
      h.heading = rand(0, TAU);
      h.speed = 0;
      h.arriving = true;
      h.leaving = false;
      if (REDUCED) {
        h.x = tx;
        h.y = ty;
        h.fade = 0;
      } else {
        const fromLeft = Math.random() < 0.5;
        const ang = rand(-0.32, 0.32);
        const heading = fromLeft ? ang : Math.PI - ang;
        const D = Math.max(tx, this.w - tx) + 340;
        const c = {
          x: tx - Math.cos(heading) * D,
          y: ty - Math.sin(heading) * D,
          heading,
          tx,
          ty,
          alt: 1,
          state: "in",
          t: 0,
          speed: rand(190, 240),
          rotor: rand(0, TAU),
          dustT: 0,
          seed: rand(0, 100),
          h
        };
        this.carryalls.push(c);
        h.carried = c;
        h.fade = 1;
        h.x = c.x;
        h.y = c.y;
        h.heading = heading;
      }
      this.harvesters.push(h);
      if (!this.repos.some((r) => r.name === repo.name)) this.repos.push(repo);
      this._emitStats(true);
      return h;
    }
    /* Fremen raids and rider-directed worm hunts, in both the main desert and Dune mode. */
    _updateRaids(dt) {
      this.huntTimer -= dt;
      if (this.huntTimer <= 0) {
        this.huntTimer = this.duneActive ? rand(8, 13) : rand(26, 40);
        if (this.opts.hunts) this._startHunt();
      }
      this.raidTimer -= dt;
      if (this.raidTimer <= 0) {
        this.raidTimer = this.duneActive ? rand(9, 15) : rand(20, 32);
        if (this.opts.raids) this._spawnRaid();
      }
      this._updateFremen(dt);
    }
    _spawnRaid() {
      if (REDUCED || this.harvesters.length < 3 || this.fremen.length > 8) return;
      const free = this.harvesters.filter(
        (h2) => !h2.leaving && !h2.arriving && !h2.carried && !h2.hunted && !h2.charge && h2.fade > 0.9
      );
      if (!free.length) return;
      const h = pick(free);
      const edge = Math.random() * 4 | 0;
      const m = 24;
      let x;
      let y;
      if (edge === 0) {
        x = rand(this.w * 0.15, this.w * 0.85);
        y = 70;
      } else if (edge === 1) {
        x = this.w - m;
        y = rand(130, this.h - 60);
      } else if (edge === 2) {
        x = rand(this.w * 0.15, this.w * 0.85);
        y = this.h - 20;
      } else {
        x = m;
        y = rand(130, this.h - 60);
      }
      const party = { h, planted: false, id: this._partySeq = (this._partySeq || 0) + 1 };
      const n = 3 + (Math.random() * 2 | 0);
      for (let i = 0; i < n; i += 1) {
        this.fremen.push({
          x: x + rand(-18, 18),
          y: y + rand(-18, 18),
          heading: 0,
          speed: rand(34, 46),
          phase: rand(0, TAU),
          state: "approach",
          t: 0,
          party,
          lead: i === 0,
          fade: 1,
          seed: rand(0, 100)
        });
      }
      this.onWormSign("FREMEN RAID");
      this.onToast(`FREMEN RAIDERS CLOSE ON ${h.repo.name.toUpperCase()}`, "warn");
    }
    _updateFremen(dt) {
      for (let i = this.fremen.length - 1; i >= 0; i -= 1) {
        const f = this.fremen[i];
        const party = f.party;
        const h = party.h;
        f.t += dt;
        f.phase += dt * (f.state === "flee" ? 1.6 : 1);
        if (f.state === "approach") {
          if (!h || !this.harvesters.includes(h) || h.leaving) {
            f.state = "flee";
            f.t = 0;
            continue;
          }
          const dx = h.x - f.x + Math.cos(f.seed) * 14;
          const dy = h.y - f.y + Math.sin(f.seed) * 14;
          const d = Math.hypot(dx, dy) || 1;
          f.heading += clamp(angleDiff(f.heading, Math.atan2(dy, dx)), -5 * dt, 5 * dt);
          f.x += Math.cos(f.heading) * f.speed * dt;
          f.y += Math.sin(f.heading) * f.speed * dt;
          if (d < 24 * h.size + 10) {
            f.state = "plant";
            f.t = 0;
          }
        } else if (f.state === "plant") {
          if (f.lead && f.t > 1.3 && !party.planted && h && this.harvesters.includes(h)) {
            party.planted = true;
            h.charge = { t: 0, dur: 2.8 };
            this.onWormSign("CHARGE PLANTED");
            this.onToast(`CHARGE PLANTED ON ${h.repo.name.toUpperCase()}`, "danger");
            this._ring(h.x, h.y, 70, this.pal.accent, 0.9, 1.4);
            if (this.duneActive && Math.random() < 0.55) this._dispatchRescue(h, 2.6);
          }
          if (f.t > 1.7) {
            f.state = "flee";
            f.t = 0;
          }
        } else {
          if (f.fleeAng === void 0) {
            const dl = f.x;
            const dr = this.w - f.x;
            const dt2 = f.y;
            const db = this.h - f.y;
            const m = Math.min(dl, dr, dt2, db);
            f.fleeAng = m === dl ? Math.PI : m === dr ? 0 : m === dt2 ? -Math.PI / 2 : Math.PI / 2;
            f.fleeAng += rand(-0.35, 0.35);
          }
          f.heading += clamp(angleDiff(f.heading, f.fleeAng), -6 * dt, 6 * dt);
          f.x += Math.cos(f.heading) * 78 * dt;
          f.y += Math.sin(f.heading) * 78 * dt;
          f.fade = clamp(1 - Math.max(0, f.t - 4) / 3, 0, 1);
          if (f.t > 7 || f.x < -30 || f.x > this.w + 30 || f.y < -30 || f.y > this.h + 30) {
            this.fremen.splice(i, 1);
          }
        }
      }
      for (const h of this.harvesters) {
        if (!h.charge) continue;
        h.charge.t += dt;
        if (h.carried) {
          h.charge = null;
          this._burst(h.x, h.y, 30, [this.pal.accent, this.pal.accentSoft], 150);
          this._ring(h.x, h.y, 120, this.pal.accent, 1, 1.6);
          this.onWormSign("CHARGE DROPPED");
          continue;
        }
        if (h.charge.t >= h.charge.dur) this._raidExplode(h);
      }
    }
    _raidExplode(h) {
      const x = h.x;
      const y = h.y;
      h.charge = null;
      this.shake = Math.max(this.shake, 12);
      this.flash = Math.max(this.flash, 0.6);
      this._burst(x, y, 70, [this.pal.duneLight, this.pal.accent, this.pal.accentSoft, this.pal.duneMid], 230);
      this._ring(x, y, 220, this.pal.accent, 1.5, 2);
      this._emitSpiceEvent(x, y, 10, 1.2);
      if (this.audio) this.audio.sfx("breach");
      if (this.duneActive) {
        this._devourHarvester(h, { x, y });
      } else {
        h.stunT = 8;
        this.onWormSign("HARVESTER DISABLED");
        this.onToast(`${h.repo.name.toUpperCase()} DISABLED BY FREMEN \xB7 REPAIRS UNDERWAY`, "danger");
      }
    }
    _updateCarryalls(dt) {
      for (let i = this.carryalls.length - 1; i >= 0; i -= 1) {
        const c = this.carryalls[i];
        c.t += dt;
        c.rotor += dt * 34;
        const h = c.h;
        if (c.state === "wait") {
          c.wait -= dt;
          if (c.wait <= 0) {
            c.state = "rin";
            c.t = 0;
          }
          continue;
        }
        if (c.state === "rin" || c.state === "hook") {
          if (!h || !this.harvesters.includes(h)) {
            c.state = "out";
            c.t = 0;
            continue;
          }
          const dx = h.x - c.x;
          const dy = h.y - c.y;
          const d = Math.hypot(dx, dy) || 1;
          c.heading += clamp(angleDiff(c.heading, Math.atan2(dy, dx)), -4 * dt, 4 * dt);
          if (c.state === "rin") {
            const sp = Math.min(c.speed, 90 + d * 2.2);
            c.x += dx / d * sp * dt;
            c.y += dy / d * sp * dt;
            c.alt = Math.max(0.35, c.alt - dt * 0.2);
            if (d < 26) {
              c.state = "hook";
              c.t = 0;
            }
          } else {
            const k = Math.min(1, dt * 7);
            c.x += dx * k;
            c.y += dy * k;
            c.alt = Math.max(0.2, 0.4 - c.t * 0.25);
            if (c.t >= 0.8) {
              h.carried = c;
              h.fade = 1;
              if (h.hunted) h.hunted.prey = null;
              h.hunted = null;
              this.duneScore.saved += 1;
              this.onToast(`SAVED \xB7 ${h.repo.name.toUpperCase()} LIFTED FROM THE SAND`, "success");
              this.onWormSign("HARVESTER SAVED");
              this._ring(h.x, h.y, 150, this.pal.accentSoft, 1.2, 1.6);
              const spot = this._safeDropPoint(h);
              c.tx = spot.x;
              c.ty = spot.y;
              c.state = "carry";
              c.t = 0;
              this._emitStats(true);
            }
          }
          continue;
        }
        if (c.state === "carry") {
          const dx = c.tx - c.x;
          const dy = c.ty - c.y;
          const d = Math.hypot(dx, dy) || 1;
          c.heading += clamp(angleDiff(c.heading, Math.atan2(dy, dx)), -2.2 * dt, 2.2 * dt);
          c.alt = Math.min(0.9, 0.2 + c.t * 0.9);
          const sp = Math.min(250, 50 + d * 1.1);
          c.x += dx / d * sp * dt;
          c.y += dy / d * sp * dt;
          if (d < 14) {
            c.state = "lower";
            c.t = 0;
          }
          continue;
        }
        if (c.state === "in") {
          const dx = c.tx - c.x;
          const dy = c.ty - c.y;
          const d = Math.hypot(dx, dy);
          const sp = Math.min(c.speed, 38 + d * 0.95);
          if (d > 5) {
            c.x += dx / d * sp * dt;
            c.y += dy / d * sp * dt;
          }
          if (d < 12) {
            c.state = "lower";
            c.t = 0;
          }
        } else if (c.state === "lower") {
          const dur = c.lowerDur || 3.4;
          const k = Math.min(1, c.t / dur);
          c.alt = 1 - k * k * (3 - 2 * k);
          c.x = c.tx + Math.sin(c.t * 1.7 + c.seed) * 3.5;
          c.y = c.ty + Math.cos(c.t * 1.3 + c.seed) * 2.5;
          c.dustT -= dt;
          if (c.dustT <= 0 && this.particles.length < 900) {
            c.dustT = 0.05;
            for (let n = 0; n < 3; n += 1) {
              const a = rand(0, TAU);
              const sp = rand(50, 120) * (0.5 + (1 - c.alt) * 0.8);
              this.particles.push({
                x: c.tx + Math.cos(a) * 14,
                y: c.ty + Math.sin(a) * 10,
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp * 0.7,
                life: rand(0.7, 1.3),
                maxLife: 1.3,
                size: rand(4, 8),
                color: this.pal.duneLight,
                drag: 0.9,
                glow: false,
                puff: true
              });
            }
          }
          if (c.t >= dur) {
            h.carried = null;
            h.arriving = false;
            h.x = c.tx;
            h.y = c.ty;
            h.phase = 0;
            this._burst(h.x, h.y, 22, [this.pal.duneLight, this.pal.duneMid, this.pal.accentSoft], 85);
            this._ring(h.x, h.y, 110, this.pal.duneLight, 1.2, 1);
            this.shake = Math.max(this.shake, 2);
            c.state = "out";
            c.t = 0;
          }
        } else {
          c.alt = Math.min(1, c.t / 2.6);
          const sp = 40 + c.t * 120;
          c.x += Math.cos(c.heading) * sp * dt;
          c.y += Math.sin(c.heading) * sp * dt;
          if (c.x < -420 || c.x > this.w + 420 || c.y < -420 || c.y > this.h + 420) {
            this.carryalls.splice(i, 1);
          }
        }
      }
    }
    _carryallPose(c) {
      const small = this.w < 760 ? 0.44 : 0.6;
      return { sc: (1 + c.alt * 0.26) * small, ox: c.x, oy: c.y - c.alt * 30 };
    }
    _carryallShape(ctx) {
      ctx.beginPath();
      ctx.ellipse(0, 0, 64, 11, 0, 0, TAU);
      for (const wx of [20, -26]) {
        for (const sd of [-1, 1]) {
          ctx.moveTo(wx + 12, sd * 8);
          ctx.lineTo(wx - 14, sd * 8);
          ctx.lineTo(wx - 26, sd * 60);
          ctx.lineTo(wx - 4, sd * 60);
          ctx.closePath();
        }
      }
    }
    _drawCarryallShadows(ctx) {
      if (!this.carryalls.length) return;
      const p = this.pal;
      for (const c of this.carryalls) {
        const { sc } = this._carryallPose(c);
        ctx.save();
        ctx.translate(c.x + 18 + c.alt * 52, c.y + 26 + c.alt * 70);
        ctx.rotate(c.heading);
        ctx.scale(sc * 0.96, sc * 0.96);
        this._carryallShape(ctx);
        ctx.fillStyle = rgba(p.shadow, 0.16 + (1 - c.alt) * 0.08);
        ctx.fill();
        ctx.restore();
      }
    }
    _drawCarryalls(ctx) {
      if (!this.carryalls.length) return;
      const p = this.pal;
      const hull = rgba(mix(p.duneDark, p.shadow, 0.8), 0.96);
      const hullLit = rgba(mix(p.duneLight, p.duneMid, 0.4), 0.55);
      for (const c of this.carryalls) {
        const { sc, ox, oy } = this._carryallPose(c);
        const cos = Math.cos(c.heading);
        const sin = Math.sin(c.heading);
        const toWorld = (lx, ly) => [ox + (lx * cos - ly * sin) * sc, oy + (lx * sin + ly * cos) * sc];
        const h = c.h;
        if (h && h.carried === c) {
          const lift = c.alt;
          const hx = h.x;
          const hy = h.y - lift * 16;
          const hs = h.size * (1 + lift * 0.08);
          const hc = Math.cos(h.heading);
          const hsn = Math.sin(h.heading);
          ctx.strokeStyle = rgba(p.ink, 0.55);
          ctx.lineWidth = 1;
          ctx.beginPath();
          const pairs = [[26, -6, 18, -10], [26, 6, 18, 10], [-30, -6, -18, -10], [-30, 6, -18, 10]];
          for (const [lx, ly, qx, qy] of pairs) {
            const [ax, ay] = toWorld(lx, ly);
            ctx.moveTo(ax, ay);
            ctx.lineTo(hx + (qx * hc - qy * hsn) * hs, hy + (qx * hsn + qy * hc) * hs);
          }
          ctx.stroke();
        }
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(c.heading);
        ctx.scale(sc, sc);
        ctx.fillStyle = hull;
        ctx.strokeStyle = rgba(p.duneLight, 0.4);
        ctx.lineWidth = 1.2;
        this._carryallShape(ctx);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(-2, -3, 52, 3.4, 0, 0, TAU);
        ctx.fillStyle = hullLit;
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(46, 0, 9, 5.5, 0, 0, TAU);
        ctx.fillStyle = rgba(p.glow, 0.5);
        ctx.fill();
        for (const wx of [20, -26]) {
          for (const sd of [-1, 1]) {
            const rx = wx - 15;
            const ry = sd * 60;
            ctx.beginPath();
            ctx.arc(rx, ry, 15, 0, TAU);
            ctx.fillStyle = rgba(p.haze, 0.14);
            ctx.fill();
            ctx.strokeStyle = rgba(p.duneLight, 0.35);
            ctx.beginPath();
            ctx.arc(rx, ry, 15, 0, TAU);
            ctx.stroke();
            ctx.strokeStyle = rgba(p.ink, 0.45);
            ctx.beginPath();
            const spin = c.rotor + wx;
            ctx.moveTo(rx + Math.cos(spin) * 15, ry + Math.sin(spin) * 15);
            ctx.lineTo(rx - Math.cos(spin) * 15, ry - Math.sin(spin) * 15);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(rx, ry, 5.5, 0, TAU);
            ctx.fillStyle = hull;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(rx, ry, 2.4, 0, TAU);
            ctx.fillStyle = rgba(p.accentSoft, 0.9);
            ctx.fill();
          }
        }
        const blink = Math.max(0, Math.sin(this.time * 5 + c.seed));
        ctx.beginPath();
        ctx.arc(-60, 0, 2.2, 0, TAU);
        ctx.fillStyle = rgba(p.accent, 0.35 + blink * 0.65);
        ctx.fill();
        ctx.restore();
      }
    }
    _rotateCast() {
      if (!this.roster.length) return;
      const target = this._castSize();
      const now = performance.now();
      const activeNames = /* @__PURE__ */ new Set();
      for (const h of this.harvesters) activeNames.add(h.repo.name);
      const leavingCount = this.harvesters.filter((h) => h.leaving).length;
      const live = this.harvesters.filter((h) => !h.leaving);
      const pickLeaver = () => {
        const candidates = live.filter(
          (h) => !h.carried && !h.hunted && !h.charge && !(this.highlight.name === h.repo.name && now < this.highlight.until)
        );
        return candidates.length ? pick(candidates) : null;
      };
      if (live.length > target) {
        const h = pickLeaver();
        if (h) h.leaving = true;
      }
      if (live.length <= target || Math.random() < 0.55) {
        const inactive = this.roster.filter((r) => r && r.name && !activeNames.has(r.name));
        if (inactive.length && live.length <= target + leavingCount) {
          if (live.length >= target) {
            const h = pickLeaver();
            if (h) h.leaving = true;
          }
          const repo = pick(inactive);
          this._spawnArrival(repo);
        }
      }
    }
    /* Bring a repository that wasn't in the active cast onto the dunes. */
    addHarvester(repo) {
      if (!repo || !repo.name) return null;
      const existing = this.harvesters.find((h2) => h2.repo.name === repo.name);
      if (existing) {
        existing.leaving = false;
        return existing;
      }
      if (!this.roster.some((r) => r.name === repo.name)) this.roster.push(repo);
      const index = this.harvesters.length;
      const h = this._makeHarvester(repo, index, null);
      h.x = rand(this.w * 0.28, this.w * 0.76);
      h.y = rand(this.h * 0.24, this.h * 0.7);
      h.heading = rand(0, TAU);
      h.fade = 0;
      h.arriving = true;
      h.leaving = false;
      this.repos.push(repo);
      this.harvesters.push(h);
      this._burst(h.x, h.y, 18, [this.pal.duneLight, this.pal.accentSoft], 70);
      this._ring(h.x, h.y, 90, this.pal.accent, 1.2);
      this._emitStats(true);
      return h;
    }
    setTheme(theme, { instant = false } = {}) {
      const next = theme === "night" ? 1 : 0;
      if (instant) {
        this.nightT = next;
        this.nightFrom = next;
        this.nightTarget = next;
        this.nightElapsed = this.nightDur;
        this.pal = this._palette(next);
        return;
      }
      if (next === this.nightTarget) return;
      this.nightFrom = this.nightT;
      this.nightTarget = next;
      this.nightElapsed = 0;
      this.nightDur = REDUCED ? 0.7 : 3.6;
    }
    setDune(on) {
      const next = Boolean(on);
      if (next === this.duneActive) return;
      this.duneActive = next;
      if (next) {
        this.sceneVisible = true;
        this.duneTimer = 0.5;
        this.huntTimer = 4;
        this.duneScore = { saved: 0, lost: 0 };
        this._emitStats(true);
        this.duneClashTimer = 1.3;
        this.duneSpiceTimer = 0.15;
        this.rotateTimer = Math.min(this.rotateTimer, 2.2);
        if (this.breachTimer > 2.5) this.breachTimer = 2.5;
      } else {
        this.sceneVisible = window.scrollY < this.h * 0.82;
      }
    }
    setArmed(armed) {
      this.armed = Boolean(armed);
      if (this.armed) {
        this.ripples.push({
          x: this.pointer.x,
          y: this.pointer.y,
          r: 0,
          max: 70,
          life: 1,
          decay: 1.6,
          color: this.pal.accent,
          width: 1
        });
      }
      this.onModeChange(this.armed);
    }
    setHighlight(name, ms = 5e3) {
      this.highlight = { name, until: performance.now() + ms };
    }
    placeThumper(x, y) {
      x = clamp(x, 46, this.w - 46);
      y = clamp(y, 96, this.h - 36);
      if (this.thumpers.length >= CONFIG.maxThumpers) {
        const oldest = this.thumpers.shift();
        this._burst(oldest.x, oldest.y, 18, [this.pal.duneMid, this.pal.duneLight], 70);
        this.onToast("Oldest thumper reclaimed by the sand.", "warn");
      }
      this.thumperSeq += 1;
      const thumper = {
        id: this.thumperSeq,
        x,
        y,
        t: 0,
        life: CONFIG.thumperLifetime / 1e3,
        phase: rand(0, 1),
        warned: false,
        hover: false
      };
      this.thumpers.push(thumper);
      this._ring(x, y, 150, this.pal.accentSoft, 1.4);
      this._burst(x, y, 28, [this.pal.duneLight, this.pal.duneMid, this.pal.accentSoft], 110);
      this.shake = Math.max(this.shake, 4);
      if (this.audio) {
        this.audio.unlock();
        this.audio.sfx("thumper");
        this.audio.sfx("drop");
      }
      this.onToast(`THUMPER ${String(thumper.id).padStart(2, "0")} PLANTED \xB7 VIBRATION ONLINE`, "success");
      this.setArmed(false);
      this._emitStats(true);
      return thumper;
    }
    placeThumperRandom() {
      const x = rand(this.w * 0.2, this.w * 0.8);
      const y = rand(this.h * 0.25, this.h * 0.78);
      return this.placeThumper(x, y);
    }
    /* command-deck options */
    setOption(key, value) {
      if (key === "quality") {
        if (value === "auto") {
          this.qualityLock = false;
          this._perfGrace = 2;
          return;
        }
        this.qualityLock = true;
        this.quality = value;
        this.resize();
        this._draw();
        return;
      }
      if (key in this.opts) this.opts[key] = value;
    }
    /* explore-section triggers */
    raid() {
      this.raidTimer = 0;
      if (this.harvesters.length < 3) {
        this.onToast("Too few crawlers on the dunes to raid.", "warn");
        return;
      }
      this._spawnRaid();
    }
    callHunt() {
      const w = this.worms.find((x) => x.state === "roam" && (this.duneActive || x.rider)) || null;
      if (!w) {
        this.onToast("The worms are busy. Try again in a moment.", "warn");
        return;
      }
      this._startHunt();
    }
    summonWorm() {
      const worm = pick(this.worms);
      if (!worm) return;
      const x = rand(this.w * 0.32, this.w * 0.82);
      const y = rand(this.h * 0.3, this.h * 0.82);
      worm.x = x;
      worm.y = y;
      worm.heading = rand(0, TAU);
      worm.history = [];
      for (let j = 0; j < 38; j += 1) {
        worm.history.push({
          x: x - Math.cos(worm.heading) * j * 3.6,
          y: y - Math.sin(worm.heading) * j * 3.6
        });
      }
      worm.trail = [];
      worm.state = "surface";
      worm.stateT = 0;
      worm.cooldown = 0;
      worm.mawTarget = 1;
      worm.lure = null;
      this.shake = 10;
      this._ring(x, y, 220, this.pal.accent, 2.2);
      this._burst(x, y, 70, [this.pal.duneMid, this.pal.duneLight, this.pal.accentSoft], 180);
      if (this.audio) this.audio.sfx("breach");
      this.onWormSign("SURFACE BREACH");
      this.onToast("SHAI-HULUD RISING \xB7 DO NOT APPROACH", "danger");
      this._emitStats(true);
    }
    gust() {
      const dir = Math.random() > 0.5 ? 1 : -1;
      this.gustT = 1.5;
      this.gustDir = dir;
      for (const g of this.grains) {
        if (Math.random() < 0.24) {
          g.vx += dir * rand(70, 240);
          g.vy += rand(-55, 55);
          g.hot = Math.max(g.hot, rand(0.18, 0.72));
        }
      }
      for (let i = 0; i < 120; i += 1) {
        this.particles.push({
          x: rand(-50, this.w * 0.3),
          y: rand(0, this.h),
          vx: dir * rand(160, 460),
          vy: rand(-60, 60),
          life: rand(0.8, 2.4),
          maxLife: 2.4,
          size: rand(1, 3.4),
          color: pick(this.pal.grain),
          drag: 0.55,
          glow: false
        });
      }
      this.shake = Math.max(this.shake, 2);
      if (this.audio) this.audio.sfx("whoosh");
      this.onToast("WIND READ \xB7 THE DUNES SHIFT", "info");
    }
    destroy() {
      this.running = false;
      cancelAnimationFrame(this._raf);
      window.removeEventListener("resize", this._onResize);
      document.removeEventListener("visibilitychange", this._onVisibility);
    }
    /* ------------------------------------------------------------
       input → sand
       ------------------------------------------------------------ */
    _stir(x, y, dx, dy) {
      const speed = Math.hypot(dx, dy);
      if (speed < 0.5) return;
      const radius = 150 + Math.min(170, speed * 2.4);
      const r2 = radius * radius;
      const push = Math.min(560, 120 + speed * 11);
      const tx = dx / speed;
      const ty = dy / speed;
      const grains = this.grains;
      for (let i = 0; i < grains.length; i += 1) {
        const g = grains[i];
        const gx = g.x - x;
        const gy = g.y - y;
        const d2 = gx * gx + gy * gy;
        if (d2 > r2) continue;
        const d = Math.sqrt(d2) || 1e-3;
        const f = 1 - d / radius;
        const nx = gx / d;
        const ny = gy / d;
        g.vx += (tx * 0.9 + nx * 0.42 - ny * 0.24) * push * f * 0.42;
        g.vy += (ty * 0.9 + ny * 0.42 + nx * 0.24) * push * f * 0.42;
        g.hot = Math.min(1, Math.max(g.hot, 0.35 + f * 0.85));
      }
      if (speed > 8) {
        const count = Math.min(13, 2 + Math.floor(speed / 7));
        for (let i = 0; i < count; i += 1) {
          const along = rand(2.4, 7.5);
          this.particles.push({
            x: x + rand(-14, 14),
            y: y + rand(-14, 14),
            vx: dx * along + rand(-52, 52),
            vy: dy * along + rand(-52, 52),
            life: rand(0.45, 1.3),
            maxLife: 1.3,
            size: rand(1, 3),
            color: Math.random() < 0.3 ? this.pal.glow : Math.random() < 0.6 ? this.pal.duneLight : pick(this.pal.grain),
            drag: 0.76,
            glow: Math.random() < 0.22
          });
        }
        if (this.particles.length > 1200) this.particles.splice(0, this.particles.length - 1200);
      }
      const now = performance.now();
      if (speed > 5 && now - this.lastRipple > 75) {
        this.lastRipple = now;
        this._ring(x, y, 42 + speed * 1.8, this.pal.duneLight, 1.05, 0.7);
      }
    }
    /* ---- cursor sculpting: groove trail + hold-to-dig sand pit ---- */
    _addGroove(x, y) {
      if (REDUCED || !this.sceneVisible) return;
      const g = this.grooves;
      const last = g[g.length - 1];
      if (last && Math.hypot(x - last.x, y - last.y) < 6) return;
      g.push({ x, y, age: 0, brk: !last || Math.hypot(x - last.x, y - last.y) > 120 });
      if (g.length > 110) g.shift();
    }
    _updateGrooves(dt) {
      const g = this.grooves;
      for (let i = 0; i < g.length; i += 1) g[i].age += dt;
      while (g.length && g[0].age > 11) g.shift();
    }
    _drawGrooves(ctx) {
      const g = this.grooves;
      if (g.length < 2) return;
      const p = this.pal;
      ctx.save();
      ctx.lineCap = "butt";
      ctx.lineJoin = "round";
      const step = 5;
      for (let s0 = 0; s0 < g.length - 1; s0 += step) {
        const e0 = Math.min(g.length - 1, s0 + step);
        const mid = g[Math.min(g.length - 1, s0 + (step >> 1))];
        const life = 1 - clamp(mid.age / 11, 0, 1);
        if (life <= 0.03) continue;
        const k = life * life * (3 - 2 * life);
        const trace = (dx, dy) => {
          ctx.beginPath();
          let started = false;
          for (let i = s0; i <= e0; i += 1) {
            if (g[i].brk && i > s0) {
              started = false;
              continue;
            }
            if (!started) {
              ctx.moveTo(g[i].x + dx, g[i].y + dy);
              started = true;
            } else ctx.lineTo(g[i].x + dx, g[i].y + dy);
          }
        };
        trace(0, 0);
        ctx.strokeStyle = rgba(p.duneLight, 0.15 * k);
        ctx.lineWidth = 24;
        ctx.stroke();
        ctx.strokeStyle = rgba(p.shadow, 0.26 * k);
        ctx.lineWidth = 9;
        ctx.stroke();
        trace(2.6, 2.6);
        ctx.strokeStyle = rgba(p.duneLight, 0.3 * k);
        ctx.lineWidth = 1.7;
        ctx.stroke();
        trace(-2.4, -2.4);
        ctx.strokeStyle = rgba(p.shadow, 0.3 * k);
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();
    }
    _updatePit(dt) {
      const c = this._pitCand;
      if (c && !this.pit && performance.now() - c.t0 > 380 && this.sceneVisible) {
        this.pit = { x: c.x, y: c.y, t: 0, r: 8, bloom: false, summoned: false, sparkT: 0 };
        this.onDig(true);
        if (this.audio) this.audio.unlock();
      }
      const pit = this.pit;
      if (!pit) return;
      pit.t += dt;
      pit.r = 14 + Math.min(86, pit.t * 38);
      pit.sparkT -= dt;
      if (pit.sparkT <= 0 && this.particles.length < 600) {
        pit.sparkT = 0.035;
        const a = rand(0, TAU);
        const rr = pit.r * rand(0.9, 1.5);
        this.particles.push({
          x: pit.x + Math.cos(a) * rr,
          y: pit.y + Math.sin(a) * rr * 0.8,
          vx: -Math.sin(a) * 90 - Math.cos(a) * 30,
          vy: -Math.cos(a) * 70 * 0.8 - 14 + Math.sin(a) * 0,
          life: rand(0.5, 1.1),
          maxLife: 1.1,
          size: rand(1, 2.6),
          color: Math.random() < 0.4 ? this.pal.accentSoft : this.pal.duneLight,
          drag: 0.94,
          glow: Math.random() < 0.4
        });
      }
      if (!pit.bloom && pit.t > 1.5) {
        pit.bloom = true;
        this._ring(pit.x, pit.y, 140, this.pal.accentSoft, 1.2, 1.6);
        this.onToast("SPICE STIRS BENEATH \xB7 KEEP DIGGING OR RELEASE", "info");
      }
      if (!pit.summoned && pit.t > 3) {
        pit.summoned = true;
        this._ring(pit.x, pit.y, 240, this.pal.accent, 1.6, 2);
        this.shake = Math.max(this.shake, 4);
        this.onWormSign("DEEP VIBRATION");
        if (this.audio) this.audio.sfx("rumble");
      }
      if (pit.t > 8) this._releasePit(true);
    }
    _releasePit(erupt) {
      const pit = this.pit;
      this.pit = null;
      this.onDig(false);
      if (!pit || !erupt) return;
      this._pitDug = performance.now();
      const power = clamp(pit.t / 3, 0.25, 1.3);
      this._burst(pit.x, pit.y, Math.round(30 + power * 60), [this.pal.duneLight, this.pal.duneMid, this.pal.accentSoft, this.pal.accent], 120 + power * 190);
      this._ring(pit.x, pit.y, 120 + power * 150, this.pal.duneLight, 1.3, 1.8);
      this._emitSpiceEvent(pit.x, pit.y, Math.round(8 + power * 14), 0.9 + power * 0.4);
      this.shake = Math.max(this.shake, 3 + power * 5);
      for (const g of this.grains) {
        const dx = g.x - pit.x;
        const dy = g.y - pit.y;
        const d = Math.hypot(dx, dy);
        if (d < pit.r * 3.2 && d > 1) {
          const f = 1 - d / (pit.r * 3.2);
          g.vx += dx / d * 520 * f * power;
          g.vy += dy / d * 520 * f * power;
          g.hot = Math.max(g.hot, 0.4 + f * 0.6);
        }
      }
      if (pit.bloom) {
        this.spicePatches.push(this._makeSpice(pit.x, pit.y, 0.85 + power * 0.3));
        if (this.spicePatches.length > 16) this.spicePatches.shift();
        this.onToast("SPICE BLOOM UNEARTHED", "success");
      }
      if (pit.summoned) {
        const worm = this.worms.filter((w) => w.state === "roam").sort((a, b) => dist(a.x, a.y, pit.x, pit.y) - dist(b.x, b.y, pit.x, pit.y))[0];
        if (worm) {
          const ang = rand(0, TAU);
          const x = clamp(pit.x + Math.cos(ang) * 150, 60, this.w - 60);
          const y = clamp(pit.y + Math.sin(ang) * 120, 100, this.h - 50);
          worm.x = x;
          worm.y = y;
          worm.heading = Math.atan2(pit.y - y, pit.x - x);
          worm.history = [];
          for (let j = 0; j < 38; j += 1) {
            worm.history.push({ x: x - Math.cos(worm.heading) * j * 3.6, y: y - Math.sin(worm.heading) * j * 3.6 });
          }
          worm.trail = [];
          worm.state = "surface";
          worm.stateT = 0;
          worm.mawTarget = 1;
          worm.cooldown = rand(4, 7);
          worm.speed = 0;
          this.onWormSign("SHAI-HULUD ANSWERS THE DIGGING");
          this.onToast("YOU DUG TOO DEEP \xB7 SHAI-HULUD SURFACES", "danger");
        }
      }
      this._emitStats(true);
    }
    _drawPit(ctx) {
      const pit = this.pit;
      if (!pit) return;
      const p = this.pal;
      const R = pit.r;
      ctx.save();
      ctx.translate(pit.x, pit.y);
      ctx.scale(1, 0.82);
      const funnel = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 1.3);
      funnel.addColorStop(0, "rgba(14,5,2,0.85)");
      funnel.addColorStop(0.45, rgba(p.shadow, 0.5));
      funnel.addColorStop(0.85, rgba(p.duneMid, 0.14));
      funnel.addColorStop(1, rgba(p.duneMid, 0));
      ctx.fillStyle = funnel;
      ctx.beginPath();
      ctx.arc(0, 0, R * 1.3, 0, TAU);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, R, Math.PI * 0.95, Math.PI * 1.75);
      ctx.strokeStyle = rgba(p.duneLight, 0.55);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, R, -0.1, Math.PI * 0.75);
      ctx.strokeStyle = rgba(p.shadow, 0.5);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.strokeStyle = rgba(p.duneLight, 0.3);
      for (let k = 0; k < 6; k += 1) {
        ctx.beginPath();
        for (let st = 0; st <= 12; st += 1) {
          const f = st / 12;
          const ang = k / 6 * TAU + f * 2.6 - this.time * 1.4;
          const rad = R * (1.15 - f * 1.05);
          if (st === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.stroke();
      }
      if (pit.t > 0.8) {
        ctx.beginPath();
        ctx.arc(0, 0, R * 0.3, 0, TAU);
        ctx.fillStyle = rgba(p.accent, clamp((pit.t - 0.8) * 0.4, 0, 0.6) * (0.7 + 0.3 * Math.sin(this.time * 9)));
        ctx.fill();
      }
      ctx.restore();
      ctx.save();
      ctx.lineCap = "round";
      const frac = clamp(pit.t / 3, 0, 1);
      ctx.beginPath();
      ctx.arc(pit.x, pit.y, R * 1.4 + 6, -Math.PI / 2, -Math.PI / 2 + frac * TAU);
      ctx.strokeStyle = rgba(pit.summoned ? p.accent : p.accentSoft, 0.85);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
    _ring(x, y, max, color, duration = 1, width = 1.4) {
      if (this.ripples.length > 90) this.ripples.shift();
      this.ripples.push({
        x,
        y,
        r: 0,
        max,
        life: 1,
        decay: 1 / duration,
        color,
        width
      });
    }
    _burst(x, y, count, colors, speed = 120) {
      for (let i = 0; i < count; i += 1) {
        const angle = rand(0, TAU);
        const s = rand(speed * 0.2, speed);
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * s,
          vy: Math.sin(angle) * s,
          life: rand(0.4, 1.5),
          maxLife: 1.5,
          size: rand(0.8, 3.2),
          color: pick(colors),
          drag: 0.55,
          glow: Math.random() < 0.16
        });
      }
      if (this.particles.length > 1e3) this.particles.splice(0, this.particles.length - 1e3);
    }
    _emitSpice(x, y, amount = 1) {
      for (let i = 0; i < amount; i += 1) {
        const angle = rand(0, TAU);
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * rand(8, 55),
          vy: Math.sin(angle) * rand(8, 55),
          life: rand(0.6, 1.7),
          maxLife: 1.7,
          size: rand(0.8, 2.2),
          color: Math.random() < 0.5 ? this.pal.accent : this.pal.accentSoft,
          drag: 0.6,
          glow: true
        });
      }
    }
    _hitHarvester(x, y) {
      let best = null;
      let bestD = Infinity;
      for (const h of this.harvesters) {
        if (h.leaving || h.carried || h.fade < 0.35) continue;
        const d = dist(x, y, h.x, h.y);
        if (d < 36 * h.size + 8 && d < bestD) {
          best = h;
          bestD = d;
        }
      }
      return best;
    }
    _updateHover() {
      if (!this.sceneVisible || !this.pointer.inside || this.armed) {
        if (this.hoverRepo) {
          this.hoverRepo = null;
          this.onHover(null);
        }
        return;
      }
      const hit = this._hitHarvester(this.pointer.x, this.pointer.y);
      const repo = hit ? hit.repo : null;
      if (repo !== this.hoverRepo) {
        this.hoverRepo = repo;
        this.onHover(repo);
      }
    }
    /* ------------------------------------------------------------
       update
       ------------------------------------------------------------ */
    _palette(t) {
      if (Math.abs(t - this.palT) < 2e-3 && this.pal) return this.pal;
      this.palT = t;
      return {
        skyTop: mix(DAY.skyTop, NIGHT.skyTop, t),
        skyBot: mix(DAY.skyBot, NIGHT.skyBot, t),
        duneLight: mix(DAY.duneLight, NIGHT.duneLight, t),
        duneMid: mix(DAY.duneMid, NIGHT.duneMid, t),
        duneDark: mix(DAY.duneDark, NIGHT.duneDark, t),
        grain: DAY.grain.map((c, i) => mix(c, NIGHT.grain[i], t)),
        shadow: mix(DAY.shadow, NIGHT.shadow, t),
        accent: mix(DAY.accent, NIGHT.accent, t),
        accentSoft: mix(DAY.accentSoft, NIGHT.accentSoft, t),
        ink: mix(DAY.ink, NIGHT.ink, t),
        glow: mix(DAY.glow, NIGHT.glow, t),
        moon: mix(DAY.moon, NIGHT.moon, t),
        haze: mix(DAY.haze, NIGHT.haze, t)
      };
    }
    _updateTheme(dt) {
      if (this.nightT !== this.nightTarget) {
        this.nightElapsed += dt;
        const raw = clamp(this.nightElapsed / this.nightDur, 0, 1);
        const eased = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
        this.nightT = raw >= 1 ? this.nightTarget : lerp(this.nightFrom, this.nightTarget, eased);
        this.pal = this._palette(this.nightT);
        if (raw >= 1) this.nightT = this.nightTarget;
      }
      if (!REDUCED && this.nightT > 0.75 && Math.random() < dt * 0.12 && (this.meteors || (this.meteors = [])).length < 2) {
        const a = rand(0.35, 0.6);
        this.meteors.push({ x: rand(0.1, 0.8) * this.w, y: rand(0.02, 0.3) * this.h, vx: Math.cos(a) * 620, vy: Math.sin(a) * 620, life: 0, dur: rand(0.7, 1.1) });
      }
      if (this.meteors) {
        for (let i = this.meteors.length - 1; i >= 0; i -= 1) {
          const m = this.meteors[i];
          m.life += dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          if (m.life > m.dur) this.meteors.splice(i, 1);
        }
      }
      this.wind = (10 + Math.sin(this.time * 0.17) * 5 + Math.sin(this.time * 0.041 + 1.2) * 4) * this.opts.windScale;
    }
    _updateGrains(dt) {
      this.gustT = Math.max(0, this.gustT - dt);
      const gustPush = this.gustT > 0 ? this.gustT * this.gustDir * 120 : 0;
      const windX = this.wind * 1.1 + gustPush;
      const windY = Math.sin(this.time * 0.22) * 2.2;
      const p = this.pointer;
      const active = p.inside;
      p.speed *= Math.pow(0.02, dt);
      const aura = 190;
      const aura2 = aura * aura;
      const damp = Math.pow(0.14, dt);
      const hotDamp = Math.pow(0.16, dt);
      const w = this.w;
      const h = this.h;
      for (let i = 0; i < this.grains.length; i += 1) {
        const g = this.grains[i];
        if (active) {
          const dx = g.x - p.x;
          const dy = g.y - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < aura2 && d2 > 1) {
            const d = Math.sqrt(d2);
            const f = 1 - d / aura;
            g.vx += dx / d * 520 * f * f * dt;
            g.vy += dy / d * 520 * f * f * dt;
            if (f > 0.18) g.hot = Math.max(g.hot, 0.28 + f * 0.8);
          }
        }
        const pit = this.pit;
        if (pit) {
          const px = g.x - pit.x;
          const py = g.y - pit.y;
          const pd2 = px * px + py * py;
          const reach = pit.r * 2.6;
          if (pd2 < reach * reach && pd2 > 1) {
            const pd = Math.sqrt(pd2);
            const f = 1 - pd / reach;
            g.vx += (-px / pd * 420 - py / pd * 520) * f * dt;
            g.vy += (-py / pd * 420 + px / pd * 520) * f * dt;
            g.hot = Math.max(g.hot, 0.3 + f * 0.7);
            if (pd < pit.r * 0.22) {
              const a = rand(0, TAU);
              g.x = pit.x + Math.cos(a) * reach;
              g.y = pit.y + Math.sin(a) * reach;
              g.vx = 0;
              g.vy = 0;
            }
          }
        }
        g.hot *= hotDamp;
        const sp2 = g.vx * g.vx + g.vy * g.vy;
        if (sp2 > 25e4) {
          const k = 500 / Math.sqrt(sp2);
          g.vx *= k;
          g.vy *= k;
        }
        g.vx *= damp;
        g.vy *= damp;
        g.x += (g.vx + windX) * dt;
        g.y += (g.vy + windY) * dt;
        if (g.x < -8) g.x = w + 8;
        else if (g.x > w + 8) g.x = -8;
        if (g.y < -8) g.y = h + 8;
        else if (g.y > h + 8) g.y = -8;
      }
      const streakPush = this.wind * 1.5 + (this.gustT > 0 ? this.gustDir * this.gustT * 170 : 0);
      for (const s of this.sandStreaks) {
        s.x += (s.speed + streakPush) * dt;
        if (s.x > w + 40) {
          s.x = -s.len - rand(10, 160);
          s.y = rand(0.04, 0.96);
        } else if (s.x < -s.len - 240) {
          s.x = w + rand(10, 160);
          s.y = rand(0.04, 0.96);
        }
      }
      this.ambientDust += dt;
      if (this.ambientDust > (REDUCED ? 1.6 : 0.24)) {
        this.ambientDust = 0;
        const fromLeft = Math.random() > 0.35;
        this.particles.push({
          x: fromLeft ? rand(-20, w * 0.25) : rand(0, w),
          y: rand(0, h),
          vx: rand(20, 80),
          vy: rand(-14, 14),
          life: rand(0.8, 2.2),
          maxLife: 2.2,
          size: rand(0.7, 2.4),
          color: pick(this.pal.grain),
          drag: 0.7,
          glow: false
        });
        if (this.particles.length > 1e3) this.particles.shift();
      }
    }
    _updateParticles(dt) {
      const particles = this.particles;
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        const drag = Math.pow(p.drag, dt * 60);
        p.vx *= drag;
        p.vy *= drag;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    }
    _updateRipples(dt) {
      for (let i = this.ripples.length - 1; i >= 0; i -= 1) {
        const r = this.ripples[i];
        r.life -= r.decay * dt;
        r.r = r.max * (1 - Math.max(0, r.life));
        if (r.life <= 0) this.ripples.splice(i, 1);
      }
    }
    _updateSpice(dt) {
      for (const s of this.spicePatches) {
        s.phase += dt * 0.5;
        if (s.amount <= 0) {
          s.cooldown -= dt;
          if (s.cooldown <= 0) {
            s.amount = 0.4;
            this._ring(s.x, s.y, s.r * 1.6, this.pal.accentSoft, 1.2, 0.8);
          }
        }
      }
    }
    _emitSpiceEvent(x, y, count = 6, power = 1) {
      if (typeof window === "undefined" || !window.dispatchEvent) return;
      try {
        window.dispatchEvent(
          new CustomEvent("arrakis:spice", {
            detail: { x, y, count, power }
          })
        );
      } catch {
      }
    }
    _duneClash() {
      if (!this.harvesters.length || !this.worms.length) return;
      const active = this.harvesters.filter((h2) => !h2.leaving && !h2.arriving && !h2.carried && !h2.hunted);
      if (!active.length) return;
      const h = pick(active);
      let worm = null;
      let wd = Infinity;
      for (const w of this.worms) {
        if (w.state === "rise" || w.state === "surface" || w.state === "hunt") continue;
        const d = dist(w.x, w.y, h.x, h.y);
        if (d < wd) {
          wd = d;
          worm = w;
        }
      }
      if (!worm) return;
      const ang = rand(0, TAU);
      const x = clamp(h.x + Math.cos(ang) * rand(74, 128), 60, this.w - 60);
      const y = clamp(h.y + Math.sin(ang) * rand(64, 104), 100, this.h - 50);
      worm.x = x;
      worm.y = y;
      worm.heading = rand(0, TAU);
      worm.history = [];
      for (let j = 0; j < 38; j += 1) {
        worm.history.push({
          x: x - Math.cos(worm.heading) * j * 3.6,
          y: y - Math.sin(worm.heading) * j * 3.6
        });
      }
      worm.trail = [];
      worm.state = "surface";
      worm.stateT = 0;
      worm.cooldown = rand(3, 6);
      worm.mawTarget = 1;
      worm.lure = null;
      worm.speed = 0;
      h.panic = Math.max(h.panic, 3.2);
      this.shake = Math.max(this.shake, 7);
      this._ring(x, y, 200, this.pal.accent, 1.5, 1.6);
      this._burst(x, y, 44, [this.pal.duneLight, this.pal.duneMid, this.pal.accent, this.pal.accentSoft], 180);
      this._emitSpice(x, y, 18);
      this._emitSpiceEvent(x, y, 16, 1.5);
      if (this.audio) this.audio.sfx("rumble");
      this.onWormSign("SHAI-HULUD STRIKES");
      this.onToast(`SHAI-HULUD SURFACES BESIDE ${h.repo.name.toUpperCase()}`, "danger");
      if (Math.random() < 0.55) {
        const bloom = this._makeSpice(x + rand(-28, 28), y + rand(-22, 22), rand(0.82, 1.15));
        this.spicePatches.push(bloom);
        if (this.spicePatches.length > 16) this.spicePatches.shift();
      }
    }
    _startHunt() {
      if (this.worms.filter((w) => w.state === "hunt" || w.state === "rise" && w.targetHarvester).length >= 2) return;
      const free = this.harvesters.filter(
        (h2) => !h2.leaving && !h2.arriving && !h2.carried && !h2.hunted && !h2.charge && h2.fade > 0.9
      );
      if (free.length < 2) return;
      const h = pick(free);
      let worm = null;
      let wd = Infinity;
      for (const w of this.worms) {
        if (w.state !== "roam") continue;
        if (!this.duneActive && !w.rider) continue;
        const d = dist(w.x, w.y, h.x, h.y);
        if (d < 300) continue;
        if (d < wd) {
          wd = d;
          worm = w;
        }
      }
      if (!worm) return;
      worm.state = "hunt";
      worm.stateT = 0;
      worm.prey = h;
      worm.lure = null;
      h.hunted = worm;
      h.panic = Math.max(h.panic, 3);
      this.onWormSign(worm.rider ? "A RIDER TURNS THE WORM" : "SHAI-HULUD IS HUNTING");
      this.onToast(
        worm.rider ? `FREMEN RIDER DIRECTS SHAI-HULUD AT ${h.repo.name.toUpperCase()}` : `HUNT \xB7 SHAI-HULUD CLOSES ON ${h.repo.name.toUpperCase()}`,
        "danger"
      );
      if (this.audio) this.audio.sfx("rumble");
      this.shake = Math.max(this.shake, 4);
      if (Math.random() < 0.82) {
        const etaWorm = wd / 168;
        this._dispatchRescue(h, etaWorm);
      }
    }
    _dispatchRescue(h, etaWorm) {
      const edges = [
        [h.x, -1],
        [this.w - h.x, 1]
      ];
      const toLeft = h.x < this.w - h.x;
      const sx = toLeft ? -340 : this.w + 340;
      const sy = clamp(h.y + rand(-160, 160), 40, this.h - 40);
      const speed = 340;
      const D = dist(sx, sy, h.x, h.y);
      const wait = Math.max(0, etaWorm * 1.25 + rand(-1, 1.5) - D / speed);
      const heading = Math.atan2(h.y - sy, h.x - sx);
      this.carryalls.push({
        x: sx,
        y: sy,
        heading,
        tx: h.x,
        ty: h.y,
        alt: 1,
        state: "wait",
        wait,
        t: 0,
        speed,
        rotor: rand(0, TAU),
        dustT: 0,
        seed: rand(0, 100),
        lowerDur: 2.2,
        rescue: true,
        h
      });
    }
    _safeDropPoint(h) {
      let best = null;
      let bestScore = -1;
      for (let i = 0; i < 14; i += 1) {
        const x = rand(this.w * 0.12, this.w * 0.88);
        const y = rand(this.h * 0.26, this.h * 0.8);
        let m = dist(x, y, h.x, h.y) > 300 ? Infinity : 0;
        for (const w of this.worms) m = Math.min(m, dist(x, y, w.x, w.y));
        if (m > bestScore) {
          bestScore = m;
          best = { x, y };
        }
      }
      return best || { x: this.w * 0.5, y: this.h * 0.5 };
    }
    _devourHarvester(h, w) {
      const idx = this.harvesters.indexOf(h);
      if (idx >= 0) this.harvesters.splice(idx, 1);
      this.repos = this.repos.filter((r) => r.name !== h.repo.name);
      if (this.hoverRepo === h.repo) {
        this.hoverRepo = null;
        this.onHover(null);
      }
      h.hunted = null;
      for (const c of this.carryalls) {
        if (c.h === h && c.rescue && c.state !== "carry" && c.state !== "lower" && c.state !== "out") {
          c.state = "out";
          c.t = 0;
          c.h = null;
        }
      }
      this.duneScore.lost += 1;
      this.shake = 16;
      this.flash = 0.8;
      this._burst(w.x, w.y, 80, [this.pal.duneLight, this.pal.duneMid, this.pal.accent, this.pal.accentSoft], 240);
      this._ring(w.x, w.y, 280, this.pal.accent, 1.8, 2.2);
      this._emitSpice(w.x, w.y, 22);
      this.spicePatches.push(this._makeSpice(w.x, w.y, 1.1));
      if (this.spicePatches.length > 16) this.spicePatches.shift();
      if (this.audio) this.audio.sfx("breach");
      this.onToast(`HARVESTER LOST \xB7 ${h.repo.name.toUpperCase()}`, "danger");
      this.onWormSign("HARVESTER LOST");
      this._emitStats(true);
    }
    _updateDune(dt) {
      const target = this.duneActive ? 1 : 0;
      this.duneMix = lerp(this.duneMix, target, 1 - Math.pow(0.05, dt));
      if (!this.duneActive && this.duneMix < 0.01) {
        this.duneMix = 0;
        return;
      }
      if (this.duneMix < 0.02) return;
      this.duneClashTimer -= dt;
      if (this.duneClashTimer <= 0) {
        this.duneClashTimer = rand(1.7, 3.4);
        this._duneClash();
      }
      this.duneSpiceTimer -= dt;
      if (this.duneSpiceTimer <= 0) {
        this.duneSpiceTimer = rand(0.16, 0.36);
        const live = this.spicePatches.filter((s) => s.amount > 0.05);
        const bloom = live.length ? pick(live) : null;
        if (bloom) {
          const sx = bloom.x + rand(-bloom.r, bloom.r);
          const sy = bloom.y + rand(-bloom.r * 0.7, bloom.r * 0.7);
          this._emitSpice(sx, sy, 2);
          this._emitSpiceEvent(sx, sy, 4 + (Math.random() * 4 | 0), 0.8 + this.duneMix * 0.4);
        }
      }
    }
    _updateHarvesters(dt) {
      const wormsDanger = this.worms.filter((w) => w.maw > 0.15 || w.state === "rise");
      this.rotateTimer -= dt;
      if (this.rotateTimer <= 0) {
        this.rotateTimer = this.duneActive ? rand(4, 8) : rand(9, 17);
        this._rotateCast();
      }
      for (let i = this.harvesters.length - 1; i >= 0; i -= 1) {
        const h = this.harvesters[i];
        if (h.leaving) {
          h.fade = Math.max(0, h.fade - dt / 1.5);
          if (h.fade <= 0.01) {
            const repo = h.repo;
            this.harvesters.splice(i, 1);
            this.repos = this.repos.filter((r) => r.name !== repo.name);
            if (this.hoverRepo === repo) {
              this.hoverRepo = null;
              this.onHover(null);
            }
            this._burst(h.x, h.y, 12, [this.pal.duneLight, this.pal.duneMid], 48);
            this._emitStats(true);
          }
        } else if (h.arriving && !h.carried) {
          h.fade = Math.min(1, h.fade + dt / 1.6);
          if (h.fade >= 1) h.arriving = false;
        }
      }
      for (const h of this.harvesters) {
        const hw = h.hunted;
        if (!h.carried && hw && hw.state === "rise" && hw.targetHarvester === h) {
          const k = Math.min(1, dt * 2.2);
          h.x += (hw.x - h.x) * k;
          h.y += (hw.y - h.y) * k;
          h.speed = 0;
          h.fade = Math.max(0.25, 1 - hw.stateT / 1.5);
          continue;
        }
        if (!h.carried && h.fade < 1 && !h.arriving && !h.leaving) h.fade = Math.min(1, h.fade + dt * 2);
        if (h.stunT > 0) {
          h.stunT -= dt;
          h.speed = lerp(h.speed, 0, 1 - Math.pow(0.01, dt));
          h.phase += dt;
          h.smokeT2 = (h.smokeT2 || 0) - dt;
          if (h.smokeT2 <= 0 && !REDUCED && this.particles.length < 600) {
            h.smokeT2 = 0.12;
            this.particles.push({
              x: h.x + rand(-5, 5),
              y: h.y + rand(-4, 4),
              vx: rand(-6, 8) + this.wind * 0.1,
              vy: rand(-26, -12),
              life: rand(1.6, 2.8),
              maxLife: 2.8,
              size: rand(4, 8),
              color: this.pal.shadow,
              drag: 0.975,
              glow: false,
              smoke: true
            });
          }
          continue;
        }
        if (h.carried) {
          h.x = h.carried.x;
          h.y = h.carried.y;
          h.heading = h.carried.heading;
          continue;
        }
        h.phase += dt;
        h.panic = Math.max(0, h.panic - dt);
        h.pingT -= dt;
        let target = null;
        let bestD = Infinity;
        for (const s of this.spicePatches) {
          if (s.amount < 0.12) continue;
          const d = dist(h.x, h.y, s.x, s.y);
          if (d < bestD) {
            bestD = d;
            target = s;
          }
        }
        for (const w of wormsDanger) {
          if (dist(h.x, h.y, w.x, w.y) < 190) {
            h.panic = Math.max(h.panic, 2.4);
          }
        }
        let desired = h.heading;
        let targetSpeed = 15;
        if (h.leaving) {
          const dl = h.x;
          const dr = this.w - h.x;
          const dtp = h.y - 90;
          const db = this.h - 34 - h.y;
          const m = Math.min(dl, dr, dtp, db);
          if (m === dl) desired = Math.PI;
          else if (m === dr) desired = 0;
          else if (m === dtp) desired = -Math.PI / 2;
          else desired = Math.PI / 2;
          targetSpeed = 32;
          h.harvestT = 0;
        } else if (h.arriving) {
          desired = Math.atan2(this.h * 0.52 - h.y, this.w * 0.52 - h.x);
          targetSpeed = 22;
          h.harvestT = 0;
        } else if (h.panic > 0) {
          let threat = null;
          let td = Infinity;
          for (const w of this.worms) {
            const d = dist(h.x, h.y, w.x, w.y);
            if (d < td) {
              td = d;
              threat = w;
            }
          }
          if (threat) desired = Math.atan2(h.y - threat.y, h.x - threat.x);
          targetSpeed = 58;
          h.harvestT = 0;
        } else if (target && bestD < 340) {
          h.target = target;
          desired = Math.atan2(target.y - h.y, target.x - h.x);
          targetSpeed = 14;
          if (bestD < target.r * 0.5 + 10) {
            targetSpeed = 0;
            h.harvestT += dt;
            target.amount -= dt * (this.duneActive ? 0.2 : 0.115);
            this.spiceHarvested += dt * (1.2 + h.repo.stars * 0.4);
            h.drum += dt * 8;
            if (Math.random() < dt * (this.duneActive ? 16 : 9)) {
              this._emitSpice(target.x + rand(-10, 10), target.y + rand(-10, 10), 1);
            }
            if (this.duneActive && Math.random() < dt * 2.4) {
              this._emitSpiceEvent(target.x, target.y, 4, 0.8);
            }
            h.smokeT = (h.smokeT || 0) - dt;
            if (h.smokeT <= 0 && !REDUCED && this.particles.length < 600) {
              h.smokeT = rand(0.08, 0.14);
              const fx = h.x + Math.cos(h.heading) * 20 * h.size;
              const fy = h.y + Math.sin(h.heading) * 20 * h.size - 12;
              for (let n = 0; n < 1; n += 1) {
                this.particles.push({
                  x: fx + rand(-6, 6),
                  y: fy + rand(-6, 6),
                  vx: rand(-8, 8) + this.wind * 0.12,
                  vy: rand(-30, -13),
                  life: rand(1.8, 3.2),
                  maxLife: 3.2,
                  size: rand(4, 8) * (0.8 + h.size * 0.4),
                  color: Math.random() < 0.5 ? this.pal.accent : this.pal.accentSoft,
                  drag: 0.975,
                  glow: false,
                  smoke: true
                });
              }
            }
            if (Math.random() < dt * 3) this._emitSpiceEvent(h.x, h.y - 10, 1, 0.55);
            if (h.pingT <= 0) h.pingT = rand(1.8, 3.8);
            if (target.amount <= 0) {
              target.cooldown = rand(18, 34);
              h.target = null;
              this.spiceBursts += 1;
              this._burst(target.x, target.y, 24, [this.pal.accent, this.pal.accentSoft], 80);
              this._emitSpiceEvent(target.x, target.y, 12, 1.2);
              this.onToast(`SPICE BLOWN \xB7 ${h.repo.name.toUpperCase()}`, "info");
            }
          }
        } else {
          desired = h.heading + Math.sin(this.time * 0.35 + h.seed) * 0.9 * dt + Math.sin(this.time * 0.13 + h.seed * 2) * 0.5 * dt;
          targetSpeed = 15;
          if (h.x < 90) desired = lerp(desired, 0, 0.08);
          if (h.x > this.w - 90) desired = lerp(desired, Math.PI, 0.08);
          if (h.y < 120) desired = lerp(desired, Math.PI / 2, 0.08);
          if (h.y > this.h - 70) desired = lerp(desired, -Math.PI / 2, 0.08);
        }
        const diff = angleDiff(h.heading, desired);
        h.heading += clamp(diff, -1.15 * dt, 1.15 * dt);
        h.speed = lerp(h.speed, targetSpeed, 1 - Math.pow(0.02, dt));
        if (h.speed > 1) {
          h.x += Math.cos(h.heading) * h.speed * dt;
          h.y += Math.sin(h.heading) * h.speed * dt;
        }
        h.x = clamp(h.x, 44, this.w - 44);
        h.y = clamp(h.y, 90, this.h - 34);
        if (h.speed > 7 && !REDUCED && this.quality < 2 && this.particles.length < 900) {
          h.dustT = (h.dustT || 0) - dt;
          if (h.dustT <= 0) {
            h.dustT = rand(0.08, 0.17);
            const back = h.heading + Math.PI;
            const side = Math.random() < 0.5 ? -1 : 1;
            const bx = h.x + Math.cos(back) * 22 * h.size + Math.cos(h.heading + Math.PI / 2) * side * 13 * h.size;
            const by = h.y + Math.sin(back) * 22 * h.size + Math.sin(h.heading + Math.PI / 2) * side * 13 * h.size;
            this.particles.push({
              x: bx,
              y: by,
              vx: Math.cos(back) * rand(5, 15) + rand(-6, 6),
              vy: Math.sin(back) * rand(5, 15) + rand(-8, -1),
              life: rand(0.9, 1.7),
              maxLife: 1.7,
              size: rand(3.5, 7) * h.size,
              color: this.pal.duneLight,
              drag: 0.93,
              glow: false,
              puff: true
            });
          }
        }
        if (Math.random() < dt * 5) {
          h.history.push({ x: h.x, y: h.y, angle: h.heading, life: 1 });
          if (h.history.length > 26) h.history.shift();
        }
        for (const p of h.history) p.life -= dt * 0.055;
      }
      this._updateHover();
    }
    _updateWorms(dt) {
      for (const w of this.worms) {
        w.stateT += dt;
        w.cooldown = Math.max(0, w.cooldown - dt);
        const prevX = w.x;
        const prevY = w.y;
        let desired = w.heading;
        let targetSpeed = w.baseSpeed;
        if (w.state === "roam") {
          desired = w.heading + Math.sin(this.time * 0.33 + w.seed) * 2.4 * dt + Math.sin(this.time * 0.14 + w.seed * 3.1) * 1.4 * dt;
          targetSpeed = w.baseSpeed * (0.86 + 0.3 * Math.sin(this.time * 0.6 + w.seed * 1.7));
          if (w.cooldown <= 0 && Math.random() < dt * (this.duneActive ? 0.13 : 0.045)) {
            w.state = "surface";
            w.stateT = 0;
            w.cooldown = this.duneActive ? 3.5 : 6;
            w.mawTarget = 1;
            this.shake = Math.max(this.shake, 5);
            this.onWormSign("DEEP VIBRATION");
            if (this.audio) this.audio.sfx("rumble");
          }
          if (this.thumpers.length) {
            let lure = null;
            let lureD = Infinity;
            for (const t of this.thumpers) {
              const d = dist(w.x, w.y, t.x, t.y);
              if (d < lureD) {
                lureD = d;
                lure = t;
              }
            }
            if (lure) {
              w.state = "lure";
              w.stateT = 0;
              w.lure = lure;
              if (!lure.warned) {
                lure.warned = true;
                this.onWormSign("SHAI-HULUD APPROACHING");
                this.onToast("WORM SIGN \xB7 SOMETHING HEARD THE THUMPER", "danger");
                if (this.audio) this.audio.sfx("rumble");
                this.onStats();
              }
            }
          }
          if (w.x < 150) desired = lerp(desired, 0, 0.22);
          if (w.x > this.w - 150) desired = lerp(desired, Math.PI, 0.22);
          if (w.y < 140) desired = lerp(desired, Math.PI / 2, 0.22);
          if (w.y > this.h - 100) desired = lerp(desired, -Math.PI / 2, 0.22);
        } else if (w.state === "hunt") {
          const prey = w.prey;
          if (prey && this.thumpers.length && !w.rider) {
            prey.hunted = null;
            w.prey = null;
            w.state = "roam";
            w.cooldown = 0;
            continue;
          }
          if (!prey || !this.harvesters.includes(prey) || prey.carried || prey.leaving) {
            if (prey) prey.hunted = null;
            w.prey = null;
            w.state = "roam";
            w.cooldown = 2;
          } else {
            prey.panic = Math.max(prey.panic, 1.5);
            desired = Math.atan2(prey.y - w.y, prey.x - w.x);
            targetSpeed = 168;
            if (dist(w.x, w.y, prey.x, prey.y) < 38) {
              w.state = "rise";
              w.stateT = 0;
              w.targetHarvester = prey;
              w.mawTarget = 1;
              w.speed = 0;
              this.onWormSign("THE MAW OPENS");
              if (this.audio) this.audio.sfx("breach");
              this.shake = Math.max(this.shake, 9);
              this._ring(w.x, w.y, 240, this.pal.accent, 1.6, 2);
            }
          }
        } else if (w.state === "lure") {
          const t = w.lure;
          if (!t || !this.thumpers.includes(t)) {
            w.state = "roam";
            w.lure = null;
            w.cooldown = 1.2;
          } else {
            desired = Math.atan2(t.y - w.y, t.x - w.x);
            targetSpeed = this.duneActive ? 172 : 136;
            const d = dist(w.x, w.y, t.x, t.y);
            if (d < 34) {
              w.state = "rise";
              w.stateT = 0;
              w.targetThumper = t;
              w.mawTarget = 1;
              w.speed = 0;
              this.onWormSign("THUMPER TAKEN");
              if (this.audio) this.audio.sfx("breach");
              this.shake = Math.max(this.shake, 9);
              this._ring(t.x, t.y, 260, this.pal.accent, 1.6, 2);
            }
          }
        } else if (w.state === "rise") {
          targetSpeed = 0;
          w.mawTarget = 1;
          w.sprayTimer -= dt;
          if (w.sprayTimer <= 0) {
            w.sprayTimer = 0.045;
            this._burst(
              w.x + rand(-18, 18),
              w.y + rand(-18, 18),
              2,
              [this.pal.duneLight, this.pal.duneMid, this.pal.accentSoft],
              150
            );
          }
          w.pulseTimer = (w.pulseTimer || 0) - dt;
          if (w.pulseTimer <= 0) {
            w.pulseTimer = 0.38;
            this._ring(w.x, w.y, 70 + w.radius * 2.4, this.pal.duneLight, 1, 0.7);
          }
          if (w.targetHarvester) {
            const ph = w.targetHarvester;
            const hooking = this.carryalls.some((c) => c.h === ph && c.state === "hook");
            if (ph.carried) {
              ph.hunted = null;
              w.targetHarvester = null;
              w.prey = null;
              this.onWormSign("SNATCHED FROM THE MAW");
              this.shake = Math.max(this.shake, 8);
              this._burst(w.x, w.y, 40, [this.pal.duneLight, this.pal.duneMid], 200);
              w.state = "dive";
              w.stateT = 0;
              w.diveHeading = w.heading;
              w.cooldown = rand(5, 9);
              w.mawTarget = 0;
            } else if (w.stateT > 1.25 && !hooking) {
              w.targetHarvester = null;
              w.prey = null;
              this._devourHarvester(ph, w);
              w.state = "dive";
              w.stateT = 0;
              w.diveHeading = w.heading;
              w.cooldown = rand(5, 9);
              w.mawTarget = 0;
            }
          }
          if (w.stateT > 1.25 && w.targetThumper) {
            const t = w.targetThumper;
            if (this.thumpers.includes(t)) {
              this.thumpers = this.thumpers.filter((x) => x !== t);
              this._burst(t.x, t.y, 90, [this.pal.duneLight, this.pal.duneMid, this.pal.accent, this.pal.accentSoft], 260);
              this._ring(t.x, t.y, 300, this.pal.accent, 2, 2.4);
              this.shake = 18;
              this.flash = 1;
              this.spiceHarvested += 18;
              this.spicePatches.push(this._makeSpice(t.x, t.y, 1.25));
              if (this.audio) this.audio.sfx("breach");
              this.onToast("THUMPER CONSUMED \xB7 SHAI-HULUD FED", "danger");
              this.onWormSign("THUMPER LOST");
              this.onStats();
            }
            w.targetThumper = null;
            w.state = "dive";
            w.stateT = 0;
            w.diveHeading = w.heading;
            w.cooldown = rand(5, 9);
            w.mawTarget = 0;
          }
        } else if (w.state === "surface") {
          targetSpeed = 0;
          w.mawTarget = 1;
          w.sprayTimer -= dt;
          if (w.sprayTimer <= 0) {
            w.sprayTimer = 0.04;
            this._burst(
              w.x + rand(-22, 22),
              w.y + rand(-22, 22),
              2,
              [this.pal.duneLight, this.pal.duneMid, this.pal.accentSoft],
              170
            );
          }
          w.pulseTimer = (w.pulseTimer || 0) - dt;
          if (w.pulseTimer <= 0) {
            w.pulseTimer = 0.5;
            this._ring(w.x, w.y, 92 + w.radius * 3.2, this.pal.duneLight, 1.2, 0.8);
          }
          if (w.stateT > 2.6) {
            w.state = "dive";
            w.stateT = 0;
            w.mawTarget = 0;
            w.diveHeading = w.heading;
            w.cooldown = rand(5, 10);
          }
        } else if (w.state === "dive") {
          w.mawTarget = 0;
          desired = w.diveHeading + Math.sin(w.stateT * 2) * 0.12;
          targetSpeed = 100;
          if (w.stateT > 1.8) {
            w.state = "roam";
            w.stateT = 0;
            w.cooldown = Math.max(w.cooldown, 2);
          }
        }
        if (w.state !== "rise" && w.state !== "surface") {
          const diff = angleDiff(w.heading, desired);
          const turn = w.state === "lure" || w.state === "hunt" ? 3.2 : 1.7;
          w.heading += clamp(diff, -turn * dt, turn * dt);
          w.speed = lerp(w.speed, targetSpeed, 1 - Math.pow(0.05, dt));
          w.x += Math.cos(w.heading) * w.speed * dt;
          w.y += Math.sin(w.heading) * w.speed * dt;
          w.x = clamp(w.x, 40, this.w - 40);
          w.y = clamp(w.y, 80, this.h - 30);
        }
        w.maw = lerp(w.maw, w.mawTarget, 1 - Math.pow(0.02, dt));
        const moved = dist(prevX, prevY, w.x, w.y);
        if (moved > 2 || w.history.length === 0) {
          w.history.unshift({ x: w.x, y: w.y });
          if (w.history.length > 34) w.history.pop();
        }
        w.trailTimer += dt;
        if (w.trailTimer > 0.16 && w.speed > 6) {
          w.trailTimer = 0;
          w.trail.unshift({ x: w.x, y: w.y });
          if (w.trail.length > 64) w.trail.pop();
        }
        if (w.speed > 18 && !REDUCED) {
          if (this.quality < 2) {
            w.wakeTimer -= dt;
            if (w.wakeTimer <= 0) {
              w.wakeTimer = rand(0.07, 0.15);
              if (this.particles.length < 1100) {
                this.particles.push({
                  x: w.x + rand(-w.radius, w.radius),
                  y: w.y + rand(-w.radius, w.radius),
                  vx: -Math.cos(w.heading) * rand(8, 34) + rand(-18, 18),
                  vy: rand(-34, -8),
                  life: rand(0.45, 1.15),
                  maxLife: 1.15,
                  size: rand(0.8, 2.4),
                  color: Math.random() < 0.2 ? this.pal.accentSoft : Math.random() < 0.55 ? this.pal.duneLight : this.pal.duneMid,
                  drag: 0.8,
                  glow: Math.random() < 0.1
                });
              }
            }
          }
          w.wakeRing -= dt;
          if (w.wakeRing <= 0) {
            w.wakeRing = rand(0.8, 1.25);
            this._ring(w.x, w.y, 44 + w.radius * 2.2, this.pal.shadow, 0.85, 0.8);
          }
        }
      }
      if (!REDUCED && this.thumpers.length === 0) {
        this.breachTimer -= dt;
        if (this.breachTimer <= 0) {
          this.breachTimer = this.duneActive ? rand(4, 8) : rand(9, 16);
          const candidates = this.worms.filter((w) => w.state === "roam" && w.cooldown <= 0);
          if (candidates.length) {
            const w = pick(candidates);
            w.state = "surface";
            w.stateT = 0;
            w.cooldown = 6;
            w.mawTarget = 1;
            this.shake = Math.max(this.shake, 5);
            this.onWormSign("DEEP VIBRATION");
            if (this.audio) this.audio.sfx("rumble");
          }
        }
      }
    }
    _updateThumpers(dt) {
      for (let i = this.thumpers.length - 1; i >= 0; i -= 1) {
        const t = this.thumpers[i];
        t.t += dt;
        t.phase += dt / 1.45;
        t.hover = this.pointer.inside && dist(this.pointer.x, this.pointer.y, t.x, t.y) < 46;
        if (t.phase >= 1) {
          t.phase -= 1;
          this._ring(t.x, t.y, 95, this.pal.accentSoft, 1.15, 1);
          this._burst(t.x, t.y + 2, 5, [this.pal.duneLight, this.pal.duneMid], 60);
          if (this.audio && this.time - this.lastThumpSfx > 0.4) {
            this.lastThumpSfx = this.time;
            this.audio.sfx("thump");
          }
        }
        if (t.t > t.life) {
          this.thumpers.splice(i, 1);
          this._burst(t.x, t.y, 14, [this.pal.duneMid, this.pal.duneLight], 50);
          this.onToast("A THUMPER SINKS BENEATH THE SAND.", "info");
          this.onStats();
        }
      }
    }
    _updateCamera(dt) {
      this.shake *= Math.pow(0.02, dt);
      if (this.shake < 0.05) this.shake = 0;
      this.flash *= Math.pow(0.06, dt);
    }
    _emitStats(force = false) {
      this.statsTimer += 0.016;
      if (!force && this.statsTimer < 0.22) return;
      this.statsTimer = 0;
      this.onStats({
        spice: Math.floor(this.spiceHarvested),
        harvesters: this.harvesters.length,
        worms: this.worms.length,
        thumpers: this.thumpers.length,
        maxThumpers: CONFIG.maxThumpers,
        lured: this.worms.filter((w) => w.state === "lure" || w.state === "rise").length,
        wind: Math.round(this.wind * 2.6),
        armed: this.armed,
        saved: this.duneScore.saved,
        lost: this.duneScore.lost,
        night: this.nightT > 0.5,
        x: Math.round(this.pointer.x),
        y: Math.round(this.pointer.y)
      });
    }
    /* ------------------------------------------------------------
       draw
       ------------------------------------------------------------ */
    _draw() {
      const ctx = this.ctx;
      const p = this.pal;
      const w = this.w;
      const h = this.h;
      ctx.save();
      if (this.shake > 0.1) {
        ctx.translate(rand(-this.shake, this.shake), rand(-this.shake, this.shake));
      }
      const gradKey = w + "x" + h + ":" + Math.round(this.nightT * 80);
      if (this._gradKey !== gradKey) {
        this._gradKey = gradKey;
        const bg = ctx.createLinearGradient(0, 0, w * 0.35, h);
        bg.addColorStop(0, rgba(p.skyTop));
        bg.addColorStop(0.55, rgba(mix(p.skyTop, p.skyBot, 0.6)));
        bg.addColorStop(1, rgba(p.skyBot));
        this._bgGrad = bg;
        const vignette = ctx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.25, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
        vignette.addColorStop(0, "rgba(0,0,0,0)");
        vignette.addColorStop(1, rgba(p.shadow, 0.34));
        this._vignetteGrad = vignette;
      }
      ctx.fillStyle = this._bgGrad;
      ctx.fillRect(-40, -40, w + 80, h + 80);
      this._drawRelief(ctx);
      this._drawSky(ctx);
      this._drawDepth(ctx);
      this._drawDunes(ctx);
      this._drawSandStreaks(ctx);
      this._drawGrooves(ctx);
      this._drawGrains(ctx);
      this._drawSpice(ctx);
      this._drawPit(ctx);
      this._drawWormTrails(ctx);
      this._drawHarvesterTracks(ctx);
      this._drawThumperGround(ctx);
      this._drawCarryallShadows(ctx);
      this._drawHarvesters(ctx);
      this._drawFremen(ctx);
      this._drawWorms(ctx);
      this._drawThumpers(ctx);
      this._drawParticles(ctx);
      this._drawCarryalls(ctx);
      this._drawRipples(ctx);
      this._drawPointerWake(ctx);
      this._drawArmedGhost(ctx);
      if (this.flash > 0.02) {
        ctx.fillStyle = rgba(p.accentSoft, this.flash * 0.1);
        ctx.fillRect(0, 0, w, h);
      }
      ctx.restore();
      if (this.nightT > 0.05) {
        const ng = ctx.createLinearGradient(0, 0, 0, h);
        ng.addColorStop(0, rgba([110, 140, 220], 0.05 * this.nightT));
        ng.addColorStop(1, rgba([30, 40, 90], 0.06 * this.nightT));
        ctx.fillStyle = ng;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.fillStyle = this._vignetteGrad;
      ctx.fillRect(0, 0, w, h);
    }
    _drawSky(ctx) {
      const p = this.pal;
      const w = this.w;
      const h = this.h;
      const nt = this.nightT;
      const minDim = Math.min(w, h);
      if (nt > 0.03) {
        const starA = Math.pow(nt, 1.2) * 0.85;
        ctx.fillStyle = rgba(p.moon, starA);
        for (const s of this.stars) {
          const tw = 0.55 + 0.45 * Math.sin(this.time * 1.3 + s.phase);
          const r = s.r * (0.6 + 0.6 * tw * s.bright) * (0.7 + 0.5 * nt);
          ctx.fillRect(s.x * w, s.y * h, r, r);
        }
      }
      const sunK = nt;
      const sunX = w * (0.79 - 0.2 * sunK) + Math.sin(this.time * 0.05) * 10;
      const sunY = h * (0.17 + 0.62 * sunK * sunK) + Math.cos(this.time * 0.04) * 6;
      const dayGlow = 1 - nt;
      const skyKey = `${w}x${h}:${Math.round(nt * 120)}:${Math.round(sunX)}:${Math.round(sunY)}`;
      if (dayGlow > 0.01) {
        let sun = this._sunGrad;
        if (!sun || this._skyKey !== skyKey) {
          sun = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, Math.max(w, h) * 0.42);
          sun.addColorStop(0, rgba(p.haze, 0.62 * dayGlow));
          sun.addColorStop(0.25, rgba(p.haze, 0.22 * dayGlow));
          sun.addColorStop(1, rgba(p.haze, 0));
          this._sunGrad = sun;
        }
        ctx.fillStyle = sun;
        ctx.fillRect(0, 0, w, h);
        const sr = minDim * 0.048;
        const sunCol = mix([255, 249, 230], [255, 150, 70], Math.min(1, sunK * 1.6));
        const corona = ctx.createRadialGradient(sunX, sunY, sr * 0.6, sunX, sunY, sr * 3.4);
        corona.addColorStop(0, rgba(sunCol, 0.35 * dayGlow));
        corona.addColorStop(1, rgba(sunCol, 0));
        ctx.fillStyle = corona;
        ctx.fillRect(sunX - sr * 3.4, sunY - sr * 3.4, sr * 6.8, sr * 6.8);
        ctx.beginPath();
        ctx.arc(sunX, sunY, sr, 0, TAU);
        ctx.fillStyle = rgba(sunCol, 0.7 * dayGlow);
        ctx.fill();
      }
      const dusk = Math.sin(Math.PI * nt);
      if (dusk > 0.04) {
        const dg = ctx.createLinearGradient(0, 0, 0, h);
        dg.addColorStop(0, rgba([120, 70, 110], 0));
        dg.addColorStop(0.45, rgba([232, 120, 70], 0.1 * dusk));
        dg.addColorStop(0.85, rgba([255, 150, 70], 0.24 * dusk));
        dg.addColorStop(1, rgba([255, 120, 60], 0.12 * dusk));
        ctx.fillStyle = dg;
        ctx.fillRect(0, 0, w, h);
      }
      if (this.meteors) {
        for (const m of this.meteors) {
          const k = 1 - m.life / m.dur;
          const mag = Math.hypot(m.vx, m.vy);
          const tx = m.x - m.vx / mag * 90;
          const ty = m.y - m.vy / mag * 90;
          const mg = ctx.createLinearGradient(m.x, m.y, tx, ty);
          mg.addColorStop(0, rgba(p.moon, 0.9 * k));
          mg.addColorStop(1, rgba(p.moon, 0));
          ctx.strokeStyle = mg;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();
        }
      }
      if (nt > 0.01) {
        const rise = 1 - Math.pow(1 - nt, 2.2);
        const moonX = w * (0.79 + 0.03 * rise) + Math.sin(this.time * 0.07 + 1.4) * 14;
        const moonY = h * lerp(0.66, 0.17, rise) + Math.cos(this.time * 0.055) * 8;
        const moonA = Math.pow(nt, 1.15);
        const moonKey = `${skyKey}:${Math.round(moonX)}:${Math.round(moonY)}:${Math.round(moonA * 60)}`;
        let moonGlow = this._moonGrad;
        if (!moonGlow || this._moonKey !== moonKey) {
          this._moonKey = moonKey;
          moonGlow = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, Math.max(w, h) * 0.5);
          moonGlow.addColorStop(0, rgba(p.moon, 0.32 * moonA));
          moonGlow.addColorStop(0.3, rgba(p.haze, 0.13 * moonA));
          moonGlow.addColorStop(1, rgba(p.haze, 0));
          this._moonGrad = moonGlow;
        }
        ctx.fillStyle = moonGlow;
        ctx.fillRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(moonX, moonY, minDim * 0.042, 0, TAU);
        ctx.fillStyle = rgba(p.moon, 0.82 * moonA);
        ctx.fill();
        const mr = minDim * 0.042;
        ctx.fillStyle = rgba(p.shadow, 0.16 * moonA);
        for (const [cx, cy, cr] of [[-0.3, -0.2, 0.28], [0.25, 0.1, 0.2], [-0.1, 0.35, 0.16], [0.35, -0.35, 0.12]]) {
          ctx.beginPath();
          ctx.arc(moonX + cx * mr, moonY + cy * mr, cr * mr, 0, TAU);
          ctx.fill();
        }
        const term = ctx.createRadialGradient(moonX - mr * 0.4, moonY - mr * 0.4, mr * 0.3, moonX, moonY, mr);
        term.addColorStop(0, rgba(p.moon, 0));
        term.addColorStop(1, rgba(p.shadow, 0.35 * moonA));
        ctx.fillStyle = term;
        ctx.beginPath();
        ctx.arc(moonX, moonY, mr, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(
          moonX + minDim * 0.085 + Math.sin(this.time * 0.09) * 4,
          moonY + minDim * 0.052 + Math.cos(this.time * 0.08) * 3,
          minDim * 0.016,
          0,
          TAU
        );
        ctx.fillStyle = rgba(p.moon, 0.44 * moonA);
        ctx.fill();
      }
      this._skyKey = skyKey;
    }
    /* Depth: layered far ridges with atmospheric haze and parallax, plus drifting dust veils. */
    _drawDepth(ctx) {
      if (!this.opts.depth) return;
      const p = this.pal;
      const w = this.w;
      const h = this.h;
      const t = this.time;
      const boost = this.duneActive ? 1.35 : 1;
      const px = this.pointer && this.pointer.inside ? this.pointer.x / w - 0.5 : 0;
      this._parX = lerp(this._parX || 0, px, 0.04);
      const par = this._parX;
      const night = this.nightT;
      const layers = [
        { y: 0.2, amp: 22, f: 42e-4, ph: 1.3, par: 10, drift: 0.012, a: 0.3, c: p.haze, mixTo: p.duneMid, k: 0.25 },
        { y: 0.27, amp: 30, f: 55e-4, ph: 4.1, par: 24, drift: 0.02, a: 0.26, c: p.duneMid, mixTo: p.haze, k: 0.35 },
        { y: 0.35, amp: 38, f: 73e-4, ph: 2.2, par: 46, drift: 0.03, a: 0.22, c: p.duneDark, mixTo: p.duneMid, k: 0.4 }
      ];
      ctx.save();
      for (const L of layers) {
        const col = mix(L.c, L.mixTo, L.k);
        const base = h * L.y;
        const ox = par * L.par + t * L.drift * 60;
        ctx.beginPath();
        ctx.moveTo(-20, base + 260);
        for (let x = -20; x <= w + 40; x += 30) {
          const xx = x - ox;
          const y = base + Math.sin(xx * L.f + L.ph) * L.amp + Math.sin(xx * L.f * 2.7 + L.ph * 2) * L.amp * 0.32;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w + 40, base + 260);
        ctx.closePath();
        const g = ctx.createLinearGradient(0, base - L.amp, 0, base + 220);
        g.addColorStop(0, rgba(col, L.a * boost));
        g.addColorStop(1, rgba(col, 0));
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = rgba(p.duneLight, L.a * 0.7 * boost * (1 - night * 0.6));
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = -20; x <= w + 40; x += 30) {
          const xx = x - ox;
          const y = base + Math.sin(xx * L.f + L.ph) * L.amp + Math.sin(xx * L.f * 2.7 + L.ph * 2) * L.amp * 0.32;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      const hk = `${w}x${h}:${Math.round(night * 60)}:${this.duneActive ? 1 : 0}`;
      if (this._hazeKey !== hk) {
        this._hazeKey = hk;
        const hg = ctx.createLinearGradient(0, 0, 0, h * 0.55);
        hg.addColorStop(0, rgba(p.haze, 0.2 * boost));
        hg.addColorStop(0.6, rgba(p.haze, 0.06 * boost));
        hg.addColorStop(1, rgba(p.haze, 0));
        this._hazeGrad = hg;
      }
      ctx.fillStyle = this._hazeGrad;
      ctx.fillRect(0, 0, w, h * 0.55);
      if (!REDUCED) {
        const sprite = this._smokeSprite(p.haze);
        for (let i = 0; i < 5; i += 1) {
          const sp = 7 + i * 5;
          const bw = w * (0.55 + i % 3 * 0.2);
          const bx = (t * sp + i * 311) % (w + bw * 2) - bw;
          const by = h * (0.18 + i * 0.17) + Math.sin(t * 0.1 + i) * 12;
          ctx.globalAlpha = (0.55 + 0.1 * i) * boost * (1 - night * 0.4);
          ctx.drawImage(sprite, bx, by - 70, bw, 140);
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }
    _drawDunes(ctx) {
      const p = this.pal;
      const w = this.w;
      const t = this.time;
      for (const d of this.dunes) {
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += 28) {
          const y = d.y + Math.sin(x * d.freq + d.phase + t * d.drift) * d.amp + Math.sin(x * d.freq * 2.6 + d.phase * 1.4 - t * d.drift * 0.7) * d.amp * 0.34;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const shade = d.tone > 0.45 ? p.duneLight : p.duneDark;
        ctx.strokeStyle = rgba(shade, d.alpha * 0.55);
        ctx.lineWidth = d.width;
        ctx.stroke();
        if (d.big) {
          ctx.strokeStyle = rgba(p.duneLight, d.alpha * 0.5);
          ctx.lineWidth = d.width * 2.4;
          ctx.stroke();
        }
      }
    }
    _drawSandStreaks(ctx) {
      if (REDUCED || this.quality >= 2 || !this.sandStreaks.length) return;
      const p = this.pal;
      const w = this.w;
      const h = this.h;
      const t = this.time;
      const gust2 = this.gustT > 0 ? this.gustT : 0;
      for (let pass = 0; pass < 2; pass += 1) {
        const wide = pass === 0;
        let started = false;
        for (const s of this.sandStreaks) {
          if (s.wide !== wide) continue;
          if (s.x + s.len < -20 || s.x > w + 20) continue;
          if (!started) {
            ctx.beginPath();
            started = true;
          }
          const y = s.y * h;
          const lift = s.lift * (1 + gust2 * 0.8) * (0.75 + 0.25 * Math.sin(t * 0.7 + s.phase));
          const x2 = s.x + s.len * (1 + gust2 * 0.35);
          ctx.moveTo(s.x, y);
          ctx.quadraticCurveTo((s.x + x2) / 2, y - lift, x2, y + 2.5);
        }
        if (!started) continue;
        ctx.strokeStyle = rgba(wide ? p.duneLight : p.glow, (wide ? 0.075 : 0.12) + gust2 * 0.06);
        ctx.lineWidth = wide ? 2.4 : 1;
        ctx.lineCap = "round";
        ctx.stroke();
      }
    }
    _drawGrains(ctx) {
      const p = this.pal;
      const buckets = this._grainBuckets;
      const hotLow = this._grainsHotLow;
      const hotHigh = this._grainsHotHigh;
      const sparks = this._grainsSparks;
      for (let i = 0; i < 4; i += 1) buckets[i].length = 0;
      hotLow.length = 0;
      hotHigh.length = 0;
      sparks.length = 0;
      const grains = this.grains;
      for (let i = 0; i < grains.length; i += 1) {
        const g = grains[i];
        if (g.hot > 0.05) {
          if (g.hot > 0.45) hotHigh.push(g);
          else hotLow.push(g);
        } else {
          buckets[g.shade].push(g);
          if (g.spark) sparks.push(g);
        }
      }
      for (let i = 0; i < 4; i += 1) {
        const bucket = buckets[i];
        if (!bucket.length) continue;
        ctx.fillStyle = rgba(p.grain[i], i === 0 ? 0.85 : 0.6);
        for (let j = 0; j < bucket.length; j += 1) {
          const g = bucket[j];
          if (!g.spark) ctx.fillRect(g.x, g.y, g.size, g.size);
        }
      }
      if (sparks.length) {
        ctx.fillStyle = rgba(p.glow, 0.62);
        for (let j = 0; j < sparks.length; j += 1) ctx.fillRect(sparks[j].x, sparks[j].y, 2, 2);
      }
      if (hotLow.length) {
        ctx.fillStyle = rgba(p.duneLight, 0.66);
        for (let j = 0; j < hotLow.length; j += 1) {
          const g = hotLow[j];
          const s = g.size + g.hot * 1.5;
          const o = g.hot * 1.5;
          ctx.fillRect(g.x - o, g.y - o, s, s);
        }
      }
      if (hotHigh.length) {
        ctx.fillStyle = rgba(p.glow, 0.92);
        for (let j = 0; j < hotHigh.length; j += 1) {
          const g = hotHigh[j];
          const s = g.size + g.hot * 1.9;
          const o = g.hot * 1.9;
          ctx.fillRect(g.x - o, g.y - o, s, s);
        }
      }
      if ((hotLow.length || hotHigh.length) && this.quality < 2) {
        ctx.strokeStyle = rgba(p.glow, 0.42);
        ctx.lineWidth = 1;
        ctx.lineCap = "round";
        ctx.beginPath();
        let trails = 0;
        const addTrail = (list) => {
          for (let j = 0; j < list.length; j += 1) {
            const g = list[j];
            const sp2 = g.vx * g.vx + g.vy * g.vy;
            if (sp2 < 1e4) continue;
            const k = Math.min(0.045, 9 / Math.sqrt(sp2));
            ctx.moveTo(g.x - g.vx * k, g.y - g.vy * k);
            ctx.lineTo(g.x, g.y);
            trails += 1;
          }
        };
        addTrail(hotLow);
        addTrail(hotHigh);
        if (trails) ctx.stroke();
      }
    }
    _spiceGlow() {
      const p = this.pal;
      if (this._glowSprite && this._glowPal === p) return this._glowSprite;
      const sprite = document.createElement("canvas");
      sprite.width = 128;
      sprite.height = 128;
      const sctx = sprite.getContext("2d");
      const g = sctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, rgba(p.accent, 0.5));
      g.addColorStop(0.5, rgba(p.accent, 0.22));
      g.addColorStop(1, rgba(p.accent, 0));
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, 128, 128);
      this._glowSprite = sprite;
      this._glowPal = p;
      return sprite;
    }
    _drawSpice(ctx) {
      const p = this.pal;
      const sprite = this._spiceGlow();
      const t = this.time;
      for (const s of this.spicePatches) {
        if (s.amount <= 0.01) continue;
        const pulse = 0.72 + 0.28 * Math.sin(t * 1.7 + s.phase);
        const a = s.amount * pulse;
        const gr = s.r * 1.7;
        ctx.globalAlpha = Math.min(1, a);
        ctx.drawImage(sprite, s.x - gr, s.y - gr, gr * 2, gr * 2);
        ctx.globalAlpha = 1;
        const dots = s.dots;
        for (let pass = 0; pass < 2; pass += 1) {
          const wantHot = pass === 1;
          let started = false;
          for (let i = 0; i < dots.length; i += 1) {
            const dot = dots[i];
            if (dot.hot !== wantHot) continue;
            const angle = dot.a + t * 0.04;
            const x = s.x + Math.cos(angle) * dot.d;
            const y = s.y + Math.sin(angle) * dot.d * 0.72;
            const r = dot.s * (0.74 + 0.26 * Math.sin(t * 2.2 + dot.p));
            if (r <= 0.05) continue;
            if (!started) {
              ctx.beginPath();
              started = true;
            }
            ctx.moveTo(x + r, y);
            ctx.arc(x, y, r, 0, TAU);
          }
          if (started) {
            ctx.fillStyle = rgba(wantHot ? p.accentSoft : p.accent, a * 0.85);
            ctx.fill();
          }
        }
      }
    }
    _drawWormTrails(ctx) {
      const p = this.pal;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const w of this.worms) {
        if (w.trail.length < 4) continue;
        ctx.beginPath();
        ctx.moveTo(w.trail[0].x, w.trail[0].y);
        for (let i = 1; i < w.trail.length; i += 2) {
          ctx.lineTo(w.trail[i].x, w.trail[i].y);
        }
        ctx.strokeStyle = rgba(p.shadow, 0.17);
        ctx.lineWidth = 17;
        ctx.stroke();
        ctx.strokeStyle = rgba(p.duneLight, 0.11);
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.strokeStyle = rgba(p.duneLight, 0.16);
        ctx.lineWidth = 2.6;
        ctx.stroke();
      }
    }
    _drawHarvesterTracks(ctx) {
      const p = this.pal;
      ctx.lineCap = "round";
      for (const h of this.harvesters) {
        if (h.history.length < 3) continue;
        ctx.beginPath();
        ctx.moveTo(h.history[0].x, h.history[0].y);
        for (let i = 1; i < h.history.length; i += 2) {
          ctx.lineTo(h.history[i].x, h.history[i].y);
        }
        ctx.strokeStyle = rgba(p.shadow, 0.07);
        ctx.lineWidth = 10 * h.size;
        ctx.stroke();
        ctx.strokeStyle = rgba(p.duneLight, 0.035);
        ctx.lineWidth = 3 * h.size;
        ctx.stroke();
      }
    }
    _drawThumperGround(ctx) {
      const p = this.pal;
      for (const t of this.thumpers) {
        const remaining = 1 - t.t / t.life;
        ctx.save();
        ctx.translate(t.x, t.y);
        for (let k = 0; k < 2; k += 1) {
          const ph = (t.phase + k * 0.5) % 1;
          const rad = 20 + ph * 88;
          ctx.beginPath();
          ctx.arc(0, 4, rad, 0, TAU);
          ctx.strokeStyle = rgba(p.accentSoft, (1 - ph) * 0.28);
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0, 4, 18, -Math.PI / 2, -Math.PI / 2 + TAU * remaining);
        ctx.strokeStyle = rgba(p.accent, 0.6);
        ctx.lineWidth = 1.6;
        ctx.stroke();
        if (t.hover || this.armed) {
          ctx.setLineDash([3, 10]);
          ctx.beginPath();
          ctx.arc(0, 0, 560, 0, TAU);
          ctx.strokeStyle = rgba(p.accentSoft, 0.16);
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.font = '500 9px "IBM Plex Mono", monospace';
          ctx.fillStyle = rgba(p.accentSoft, 0.7);
          ctx.textAlign = "center";
          ctx.fillText("LURE RADIUS 560", 0, -58);
        }
        ctx.restore();
      }
    }
    _drawHarvesters(ctx) {
      const p = this.pal;
      const baseBody = rgba(mix(p.duneMid, p.duneDark, 0.55));
      ctx.font = '600 9.5px "IBM Plex Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let hi = 0; hi < this.harvesters.length; hi += 1) {
        const h = this.harvesters[hi];
        if (h.fade < 0.02) continue;
        const size = h.size;
        const harvesting = h.speed < 6 && h.target;
        const highlighted = this.highlight.name === h.repo.name && performance.now() < this.highlight.until;
        const hovered = this.hoverRepo === h.repo;
        if (highlighted) {
          const pulse = 0.5 + 0.5 * Math.sin(this.time * 4);
          ctx.beginPath();
          ctx.arc(h.x, h.y, (52 + pulse * 16) * size, 0, TAU);
          ctx.strokeStyle = rgba(p.accent, (0.4 + pulse * 0.3) * h.fade);
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(h.x, h.y, 34 * size, 0, TAU);
          ctx.strokeStyle = rgba(p.accentSoft, 0.18 * h.fade);
          ctx.lineWidth = 8;
          ctx.stroke();
        }
        const lift = h.carried ? h.carried.alt : 0;
        ctx.save();
        ctx.globalAlpha = h.fade;
        ctx.translate(h.x, h.y - lift * 16);
        ctx.rotate(h.heading);
        ctx.scale(size * (1 + lift * 0.08), size * (1 + lift * 0.08));
        if (this.nightT > 0.25) {
          const beam = ctx.createLinearGradient(26, 0, 96, 0);
          beam.addColorStop(0, rgba(p.glow, 0.2 * this.nightT));
          beam.addColorStop(1, rgba(p.glow, 0));
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(26, -3);
          ctx.lineTo(96, -24);
          ctx.lineTo(96, 24);
          ctx.lineTo(26, 3);
          ctx.closePath();
          ctx.fill();
        }
        ctx.save();
        ctx.translate(5 + lift * 22, 7 + lift * 34);
        ctx.fillStyle = rgba(p.shadow, 0.26 * (1 - lift * 0.35));
        roundRect(ctx, -24, -17, 50, 34, 10);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = rgba(p.shadow, 0.72);
        roundRect(ctx, -23, -18, 45, 8, 3);
        ctx.fill();
        roundRect(ctx, -23, 10, 45, 8, 3);
        ctx.fill();
        const tread = h.phase * (h.speed * 0.35 + 6) % 5;
        ctx.strokeStyle = rgba(p.duneLight, 0.22);
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        for (let x = -20 + tread; x < 20; x += 5) {
          ctx.moveTo(x, -17.5);
          ctx.lineTo(x, -10.5);
          ctx.moveTo(x, 10.5);
          ctx.lineTo(x, 17.5);
        }
        ctx.stroke();
        ctx.fillStyle = baseBody;
        roundRect(ctx, -20, -12, 41, 24, 7);
        ctx.fill();
        ctx.fillStyle = rgba(mix(p.duneLight, p.duneMid, 0.35), 0.5);
        roundRect(ctx, -17, -11, 35, 3.6, 1.8);
        ctx.fill();
        ctx.strokeStyle = rgba(p.shadow, 0.5);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = h.repo.color;
        roundRect(ctx, -18, -1.8, 32, 3.6, 1.8);
        ctx.fill();
        ctx.fillStyle = rgba(mix(p.accent, p.accentSoft, 0.55), 0.95);
        roundRect(ctx, -22, -9, 11, 18, 4);
        ctx.fill();
        ctx.strokeStyle = rgba(p.shadow, 0.45);
        ctx.stroke();
        const fill = 0.35 + 0.55 * Math.min(1, h.spice + (harvesting ? 0.5 : 0));
        ctx.fillStyle = rgba(p.accentSoft, 0.95);
        ctx.fillRect(-20, 7 - 13 * fill, 7, 13 * fill);
        ctx.fillStyle = rgba(mix(p.duneDark, p.shadow, 0.55), 0.95);
        roundRect(ctx, 9, -8, 10, 16, 3);
        ctx.fill();
        ctx.fillStyle = rgba(p.glow, 0.55);
        ctx.fillRect(11, -5.5, 6, 3);
        ctx.save();
        ctx.translate(23, 0);
        ctx.rotate(h.drum);
        ctx.beginPath();
        ctx.arc(0, 0, 5.6, 0, TAU);
        ctx.fillStyle = rgba(mix(p.duneMid, p.shadow, 0.5));
        ctx.fill();
        ctx.strokeStyle = rgba(p.duneLight, 0.55);
        ctx.lineWidth = 1;
        for (let i = 0; i < 5; i += 1) {
          const a = i / 5 * TAU;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 1.5, Math.sin(a) * 1.5);
          ctx.lineTo(Math.cos(a) * 5, Math.sin(a) * 5);
          ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = rgba(p.shadow, 0.4);
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-18, -4.5);
        ctx.lineTo(-13, -4.5);
        ctx.moveTo(-18, 0);
        ctx.lineTo(-13, 0);
        ctx.moveTo(-18, 4.5);
        ctx.lineTo(-13, 4.5);
        ctx.stroke();
        ctx.fillStyle = rgba(p.shadow, 0.8);
        ctx.fillRect(3, 6, 3, 3);
        if (h.speed > 4 && !REDUCED) {
          ctx.beginPath();
          ctx.arc(2 - (this.time * 6 + h.seed) % 7, 7.5, 1 + (this.time * 6 + h.seed) % 7 * 0.25, 0, TAU);
          ctx.fillStyle = rgba(p.haze, 0.12);
          ctx.fill();
        }
        ctx.save();
        ctx.translate(14, 0);
        ctx.rotate(this.time * 1.6 + h.seed);
        ctx.strokeStyle = rgba(p.duneLight, 0.8);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-3.2, 0);
        ctx.lineTo(3.2, 0);
        ctx.stroke();
        ctx.restore();
        const blink = 0.35 + 0.65 * Math.max(0, Math.sin(this.time * 3.2 + h.seed));
        ctx.beginPath();
        ctx.arc(-10, -10, 1.5, 0, TAU);
        ctx.fillStyle = rgba(p.accentSoft, blink);
        ctx.fill();
        if (harvesting) {
          ctx.strokeStyle = rgba(p.accentSoft, 0.35);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(23, 0, 9 + Math.sin(this.time * 8) * 2, 0, TAU);
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.font = '600 10.5px "IBM Plex Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const rects = this._labelRects || (this._labelRects = []);
      rects.length = 0;
      for (let pass = 0; pass < 2; pass += 1) {
        for (let hi = 0; hi < this.harvesters.length; hi += 1) {
          const h = this.harvesters[hi];
          if (h.fade < 0.25) continue;
          const highlighted = this.highlight.name === h.repo.name && performance.now() < this.highlight.until;
          const hovered = this.hoverRepo === h.repo;
          const primary = hovered || highlighted;
          if (pass === 0 !== primary) continue;
          const label = `${String(h.index + 1).padStart(2, "0")} \xB7 ${h.repo.name.toUpperCase()}`;
          if (h._labelName !== label) {
            h._labelName = label;
            h._labelW = ctx.measureText(label).width + 16;
          }
          const width = h._labelW;
          const ly = h.y - 34 * h.size;
          const lx = h.x - width / 2;
          const top = ly - 10;
          const bottom = ly + 10;
          if (!primary) {
            let blocked = false;
            for (let r = 0; r < rects.length; r += 1) {
              const q = rects[r];
              if (lx < q[2] && lx + width > q[0] && top < q[3] && bottom > q[1]) {
                blocked = true;
                break;
              }
            }
            if (blocked) continue;
          }
          rects.push([lx, top, lx + width, bottom]);
          ctx.globalAlpha = h.fade;
          ctx.fillStyle = rgba(p.shadow, primary ? 0.78 : 0.52);
          roundRect(ctx, lx, ly - 9, width, 18, 4);
          ctx.fill();
          ctx.strokeStyle = rgba(h.repo.color, primary ? 0.9 : 0.4);
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = rgba(p.ink, 0.95);
          ctx.fillText(label, h.x, ly + 0.5);
          ctx.strokeStyle = rgba(p.shadow, 0.35);
          ctx.beginPath();
          ctx.moveTo(h.x, ly + 9);
          ctx.lineTo(h.x, h.y - 17 * h.size);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
    _drawWorms(ctx) {
      const p = this.pal;
      if (!this.worms.length) return;
      const shadowStyle = rgba(p.shadow, 0.2);
      const bodyStyle = rgba(p.duneMid, 0.9);
      const lightStyle = rgba(p.duneLight, 0.17);
      const edgeStyle = rgba(p.shadow, 0.14);
      const left = this._wormLeft || (this._wormLeft = []);
      const right = this._wormRight || (this._wormRight = []);
      const ridgeL = this._wormRidgeL || (this._wormRidgeL = []);
      const ridgeR = this._wormRidgeR || (this._wormRidgeR = []);
      const bellyL = this._wormBellyL || (this._wormBellyL = []);
      const bellyR = this._wormBellyR || (this._wormBellyR = []);
      const moundL = this._wormMoundL || (this._wormMoundL = []);
      const moundR = this._wormMoundR || (this._wormMoundR = []);
      const traceRibbon = (l, r, n) => {
        ctx.beginPath();
        ctx.moveTo(l[0].x, l[0].y);
        for (let i = 1; i < n; i += 1) ctx.lineTo(l[i].x, l[i].y);
        for (let i = n - 1; i >= 0; i -= 1) ctx.lineTo(r[i].x, r[i].y);
        ctx.closePath();
      };
      for (const w of this.worms) {
        const hist = w.history;
        const len = hist.length;
        if (len < 3) continue;
        const mawK = 1 + w.maw * 0.18;
        left.length = 0;
        right.length = 0;
        ridgeL.length = 0;
        ridgeR.length = 0;
        bellyL.length = 0;
        bellyR.length = 0;
        moundL.length = 0;
        moundR.length = 0;
        for (let i = 0; i < len; i += 1) {
          const pt = hist[i];
          const nxt = hist[i > 0 ? i - 1 : 0];
          const prv = hist[i < len - 1 ? i + 1 : i];
          let dx = nxt.x - prv.x;
          let dy = nxt.y - prv.y;
          if (i === 0) {
            dx = pt.x - prv.x;
            dy = pt.y - prv.y;
          }
          const dl = Math.hypot(dx, dy) || 1;
          const nx = -dy / dl;
          const ny = dx / dl;
          const taper = 1 - i / len * 0.86;
          const wobble = 1 + 0.12 * Math.sin(this.time * 4.4 + i * 0.58 + w.seed);
          const r = w.radius * taper * mawK * wobble;
          const hw = r * 1.06;
          const mw = hw * (1.75 + 0.25 * Math.sin(i * 0.4 + w.seed));
          moundL.push({ x: pt.x + nx * mw, y: pt.y + ny * mw });
          moundR.push({ x: pt.x - nx * mw, y: pt.y - ny * mw });
          left.push({ x: pt.x + nx * hw, y: pt.y + ny * hw });
          right.push({ x: pt.x - nx * hw, y: pt.y - ny * hw });
          bellyL.push({ x: pt.x - nx * hw * 0.88, y: pt.y - ny * hw * 0.88 });
          bellyR.push({ x: pt.x - nx * hw * 0.28, y: pt.y - ny * hw * 0.28 });
          const rw = hw * 0.34;
          ridgeL.push({ x: pt.x - 1.5 + nx * rw, y: pt.y - 2.2 + ny * rw });
          ridgeR.push({ x: pt.x - 1.5 - nx * rw, y: pt.y - 2.2 - ny * rw });
        }
        const headPt = hist[0];
        const headR = w.radius * mawK * 1.06;
        ctx.save();
        ctx.translate(3, 4);
        traceRibbon(moundL, moundR, len);
        ctx.fillStyle = rgba(p.shadow, 0.1);
        ctx.fill();
        ctx.translate(-5, -6);
        traceRibbon(moundL, moundR, len);
        ctx.fillStyle = rgba(p.duneLight, 0.1);
        ctx.fill();
        ctx.restore();
        ctx.save();
        ctx.translate(3, 4);
        traceRibbon(left, right, len);
        ctx.fillStyle = shadowStyle;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(headPt.x, headPt.y, headR, 0, TAU);
        ctx.fill();
        ctx.restore();
        traceRibbon(left, right, len);
        ctx.fillStyle = bodyStyle;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(headPt.x, headPt.y, headR, 0, TAU);
        ctx.fill();
        for (let pass = 0; pass < 2; pass += 1) {
          ctx.beginPath();
          for (let i = pass; i < len - 1; i += 2) {
            ctx.moveTo(left[i].x, left[i].y);
            ctx.lineTo(left[i + 1].x, left[i + 1].y);
            ctx.lineTo(right[i + 1].x, right[i + 1].y);
            ctx.lineTo(right[i].x, right[i].y);
            ctx.closePath();
          }
          ctx.fillStyle = pass === 0 ? rgba(p.shadow, 0.13) : rgba(p.duneLight, 0.08);
          ctx.fill();
        }
        traceRibbon(bellyL, bellyR, len);
        ctx.fillStyle = rgba(p.shadow, 0.16);
        ctx.fill();
        traceRibbon(ridgeL, ridgeR, len);
        ctx.fillStyle = lightStyle;
        ctx.fill();
        ctx.lineWidth = 0.9;
        for (let pass = 0; pass < 2; pass += 1) {
          ctx.strokeStyle = pass === 0 ? edgeStyle : rgba(p.duneLight, 0.11);
          ctx.beginPath();
          const off = pass === 0 ? 0 : -1;
          for (let i = len - 1; i >= 1; i -= 2) {
            const l = left[i];
            const r = right[i];
            const dx = hist[i - 1].x - hist[i].x;
            const dy = hist[i - 1].y - hist[i].y;
            const dl = Math.hypot(dx, dy) || 1;
            const bow = Math.hypot(l.x - r.x, l.y - r.y) * 0.24;
            const cx = (l.x + r.x) / 2 + dx / dl * bow + off;
            const cy = (l.y + r.y) / 2 + dy / dl * bow + off;
            ctx.moveTo(l.x + off, l.y + off);
            ctx.quadraticCurveTo(cx, cy, r.x + off, r.y + off);
          }
          ctx.stroke();
        }
        const head = hist[0];
        const neck = hist[Math.min(3, hist.length - 1)];
        const angle = Math.atan2(head.y - neck.y, head.x - neck.x);
        ctx.save();
        ctx.translate(head.x, head.y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.arc(0, 0, headR * 0.84, -2.55, -0.55);
        ctx.strokeStyle = rgba(p.duneLight, 0.32);
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.stroke();
        for (let k = -1; k <= 1; k += 1) {
          ctx.beginPath();
          ctx.ellipse(-headR * 0.12 - Math.abs(k) * headR * 0.1, k * headR * 0.46, headR * 0.5, headR * 0.19, k * 0.3, 0, TAU);
          ctx.fillStyle = rgba(mix(p.duneMid, p.shadow, 0.45), 0.8);
          ctx.fill();
          ctx.strokeStyle = rgba(p.duneLight, 0.22);
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
        if (w.maw < 0.08) {
          ctx.beginPath();
          ctx.ellipse(headR * 0.5, 0, headR * 0.16, headR * 0.5, 0, 0, TAU);
          ctx.fillStyle = rgba(p.shadow, 0.45);
          ctx.fill();
          ctx.fillStyle = rgba(p.duneLight, 0.9);
          for (let i = 0; i < 9; i += 1) {
            const a = i / 9 * TAU;
            ctx.beginPath();
            ctx.arc(headR * 0.5 + Math.cos(a) * headR * 0.15, Math.sin(a) * headR * 0.49, 0.8, 0, TAU);
            ctx.fill();
          }
        }
        ctx.restore();
        if (w.state === "lure" && w.lure && this.thumpers.includes(w.lure)) {
          ctx.setLineDash([2, 9]);
          ctx.beginPath();
          ctx.moveTo(head.x, head.y);
          ctx.lineTo(w.lure.x, w.lure.y);
          ctx.strokeStyle = rgba(p.accent, 0.18);
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.setLineDash([]);
        }
        if (w.rider && len > 10) {
          const rp = hist[Math.min(9, len - 1)];
          const rp2 = hist[Math.min(7, len - 1)];
          const rang = Math.atan2(rp2.y - rp.y, rp2.x - rp.x);
          ctx.strokeStyle = rgba(p.ink, 0.55);
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(rp.x, rp.y);
          ctx.quadraticCurveTo((rp.x + head.x) / 2 + Math.sin(this.time * 3 + w.seed) * 2, (rp.y + head.y) / 2 - 3, head.x - Math.cos(angle) * headR * 0.4, head.y - Math.sin(angle) * headR * 0.4);
          ctx.stroke();
          this._drawFremenFigure(ctx, rp.x, rp.y - 1, rang, this.time + w.rider.seed, 1, "ride", 1.35);
        }
        if (w.maw > 0.02) {
          const open = Math.max(0, Math.min(1, w.maw));
          const r = 24 * open;
          ctx.save();
          ctx.translate(head.x, head.y);
          ctx.rotate(angle);
          const rim = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 1.8);
          rim.addColorStop(0, rgba(p.duneLight, 0.65));
          rim.addColorStop(0.6, rgba(p.duneMid, 0.8));
          rim.addColorStop(1, rgba(p.duneMid, 0));
          ctx.fillStyle = rim;
          ctx.beginPath();
          ctx.arc(0, 0, r * 1.8, 0, TAU);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, 0, r * 1.07, 0, TAU);
          ctx.lineWidth = Math.max(1.5, r * 0.17);
          ctx.strokeStyle = rgba(mix(p.accent, p.shadow, 0.6), 0.92);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, r * 1.07, -2.7, -1.5);
          ctx.lineWidth = 1;
          ctx.strokeStyle = rgba(p.accentSoft, 0.7);
          ctx.stroke();
          const throat = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
          throat.addColorStop(0, "rgba(6,2,1,1)");
          throat.addColorStop(0.55, "rgba(34,12,4,0.97)");
          throat.addColorStop(1, rgba(p.accent, 0.4));
          ctx.fillStyle = throat;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, TAU);
          ctx.fill();
          ctx.save();
          ctx.rotate(-this.time * 0.9);
          ctx.strokeStyle = rgba(p.accent, 0.22);
          ctx.lineWidth = 0.8;
          for (let k = 0; k < 5; k += 1) {
            ctx.beginPath();
            for (let st = 0; st <= 10; st += 1) {
              const f = st / 10;
              const ang = k / 5 * TAU + f * 2.2;
              const rad = r * (0.92 - f * 0.78);
              if (st === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
              else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            }
            ctx.stroke();
          }
          ctx.restore();
          const ivory = mix(p.duneLight, [255, 250, 238], 0.45);
          const teethRing = (count, R0, toothLen, half, rot, tone, tipGlint) => {
            ctx.save();
            ctx.rotate(rot);
            for (let pass = 0; pass < 2; pass += 1) {
              if (pass === 0) {
                ctx.translate(0.8, 1.1);
                ctx.fillStyle = "rgba(12,4,1,0.5)";
              } else {
                ctx.translate(-0.8, -1.1);
                ctx.fillStyle = tone;
              }
              ctx.beginPath();
              for (let i = 0; i < count; i += 1) {
                const a = i / count * TAU;
                const lenK = toothLen * (1 + 0.1 * Math.sin(this.time * 3 + i * 1.7));
                const tipA = a + 0.2;
                const tipR = R0 - lenK;
                ctx.moveTo(Math.cos(a - half) * R0, Math.sin(a - half) * R0);
                ctx.quadraticCurveTo(
                  Math.cos(a - half * 0.2) * (R0 - lenK * 0.55),
                  Math.sin(a - half * 0.2) * (R0 - lenK * 0.55),
                  Math.cos(tipA) * tipR,
                  Math.sin(tipA) * tipR
                );
                ctx.quadraticCurveTo(
                  Math.cos(a + half * 0.9) * (R0 - lenK * 0.4),
                  Math.sin(a + half * 0.9) * (R0 - lenK * 0.4),
                  Math.cos(a + half) * R0,
                  Math.sin(a + half) * R0
                );
                ctx.closePath();
              }
              ctx.fill();
            }
            if (tipGlint) {
              ctx.fillStyle = "rgba(255,255,255,0.85)";
              ctx.beginPath();
              for (let i = 0; i < count; i += 1) {
                const a = i / count * TAU + 0.2;
                const tx = Math.cos(a) * (R0 - toothLen * 0.92);
                const ty = Math.sin(a) * (R0 - toothLen * 0.92);
                ctx.moveTo(tx + 0.7, ty);
                ctx.arc(tx, ty, 0.7, 0, TAU);
              }
              ctx.fill();
            }
            ctx.restore();
          };
          teethRing(18, r * 1.02, r * 0.5, 0.125, this.time * 0.35, rgba(ivory, 0.96), true);
          teethRing(12, r * 0.68, r * 0.34, 0.18, -this.time * 0.6, rgba(mix(ivory, p.duneMid, 0.3), 0.94), false);
          teethRing(7, r * 0.4, r * 0.22, 0.3, this.time * 0.95, rgba(mix(p.accentSoft, ivory, 0.35), 0.95), false);
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.2, 0, TAU);
          ctx.fillStyle = rgba(p.accent, 0.5 + 0.25 * Math.sin(this.time * 6));
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, 0, r * (1.25 + 0.16 * Math.sin(this.time * 5.5)), 0, TAU);
          ctx.strokeStyle = rgba(p.accentSoft, 0.32 * open);
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }
      }
    }
    _drawThumpers(ctx) {
      const p = this.pal;
      const steel = mix(p.duneDark, p.shadow, 0.55);
      const steelLit = mix(p.duneLight, p.duneMid, 0.5);
      for (const t of this.thumpers) {
        const ph = t.phase;
        const lift = ph < 0.82 ? ph / 0.82 * (ph / 0.82) * (3 - 2 * (ph / 0.82)) : 1 - Math.pow((ph - 0.82) / 0.18, 2);
        const hit = ph < 0.1 ? 1 - ph / 0.1 : 0;
        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.fillStyle = rgba(p.shadow, 0.28);
        ctx.beginPath();
        ctx.ellipse(8, 8, 22, 7, 0, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(0, 3, 14 + hit * 3, 5.4 + hit, 0, 0, TAU);
        ctx.fillStyle = rgba(p.shadow, 0.35);
        ctx.fill();
        ctx.strokeStyle = rgba(p.duneLight, 0.4);
        ctx.lineWidth = 1;
        ctx.stroke();
        if (hit > 0.05) {
          ctx.strokeStyle = rgba(p.accentSoft, hit * 0.7);
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          for (let i = 0; i < 7; i += 1) {
            const a = i / 7 * TAU + 0.3;
            ctx.moveTo(Math.cos(a) * 9, 3 + Math.sin(a) * 3.6);
            ctx.lineTo(Math.cos(a) * (18 + hit * 8), 3 + Math.sin(a) * (7 + hit * 3));
          }
          ctx.stroke();
        }
        ctx.fillStyle = rgba(steel);
        ctx.strokeStyle = rgba(steelLit, 0.55);
        ctx.lineWidth = 0.8;
        for (const sd of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(sd * 2.5, -5);
          ctx.lineTo(sd * 15, 5);
          ctx.lineTo(sd * 3, 3);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(-2, 1);
        ctx.lineTo(0, 9);
        ctx.lineTo(2, 1);
        ctx.closePath();
        ctx.fill();
        const col = ctx.createLinearGradient(-5, 0, 5, 0);
        col.addColorStop(0, rgba(steelLit, 0.95));
        col.addColorStop(0.45, rgba(steel));
        col.addColorStop(1, rgba(mix(steel, p.shadow, 0.6)));
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(-4.2, 2);
        ctx.lineTo(-2.6, -34);
        ctx.lineTo(2.6, -34);
        ctx.lineTo(4.2, 2);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = rgba(p.shadow, 0.45);
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (let y = -4; y > -33; y -= 5) {
          const half = 4 - -y / 36 * 1.6;
          ctx.moveTo(-half, y);
          ctx.lineTo(half, y);
        }
        ctx.stroke();
        ctx.fillStyle = rgba(mix(p.accent, p.duneMid, 0.35), 0.95);
        ctx.fillRect(-3.7, -19, 7.4, 3);
        ctx.fillStyle = rgba(p.accentSoft, 0.6 + hit * 0.4);
        ctx.fillRect(-3.7, -19, 7.4, 0.9);
        ctx.fillStyle = rgba(steelLit, 0.9);
        roundRect(ctx, -6.5, -30, 13, 3.4, 1.4);
        ctx.fill();
        const hy = -34 - lift * 13;
        ctx.strokeStyle = rgba(p.duneLight, 0.8);
        ctx.lineWidth = 1;
        ctx.beginPath();
        const turns = 6;
        const top = hy + 6;
        const bot = -30;
        ctx.moveTo(0, bot);
        for (let i = 1; i <= turns; i += 1) {
          ctx.lineTo(i % 2 ? 4 : -4, bot + (top - bot) * i / turns);
        }
        ctx.stroke();
        ctx.strokeStyle = rgba(steelLit, 0.9);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, hy);
        ctx.lineTo(0, hy - 8);
        ctx.stroke();
        ctx.fillStyle = rgba(steel);
        roundRect(ctx, -8, hy - 1, 16, 8.5, 2.4);
        ctx.fill();
        ctx.strokeStyle = rgba(p.accentSoft, 0.7);
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.fillStyle = rgba(steelLit, 0.65);
        ctx.fillRect(-6.5, hy + 0.4, 5, 1.2);
        ctx.fillStyle = rgba(p.accent, 0.9);
        ctx.fillRect(-6, hy + 5, 12, 1.4);
        if (hit > 0.02) {
          ctx.beginPath();
          ctx.arc(0, -29, 5 + hit * 12, 0, TAU);
          ctx.fillStyle = rgba(p.accentSoft, hit * 0.45);
          ctx.fill();
        }
        const pulse = 0.35 + 0.65 * Math.max(0, Math.sin(ph * TAU * 1));
        ctx.strokeStyle = rgba(steelLit, 0.8);
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, hy - 8);
        ctx.lineTo(0, hy - 14);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, hy - 15, 1.9, 0, TAU);
        ctx.fillStyle = rgba(p.accentSoft, 0.4 + pulse * 0.6);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, hy - 15, 5 + pulse * 3, 0, TAU);
        ctx.strokeStyle = rgba(p.accent, 0.2 * pulse);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.font = '500 8.5px "IBM Plex Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const label = `THUMPER ${String(t.id).padStart(2, "0")}`;
        const wdt = ctx.measureText(label).width + 12;
        ctx.fillStyle = rgba(p.shadow, 0.55);
        roundRect(ctx, -wdt / 2, 16, wdt, 15, 3);
        ctx.fill();
        ctx.fillStyle = rgba(p.accentSoft, 0.9);
        ctx.fillText(label, 0, 24);
        ctx.restore();
      }
    }
    /* ---- Fremen: small raiders on foot, plus riders standing on the worms ---- */
    _drawFremenFigure(ctx, x, y, heading, phase, alpha, mode, scale = 1) {
      const p = this.pal;
      const night = this.nightT;
      const cloak = mix([108, 84, 58], [58, 66, 92], night);
      const hood = mix([78, 60, 42], [40, 46, 70], night);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(heading);
      ctx.scale(scale, scale);
      ctx.fillStyle = rgba(p.shadow, 0.28);
      ctx.beginPath();
      ctx.ellipse(1.2, 2.6, 5, 2.4, 0, 0, TAU);
      ctx.fill();
      if (mode !== "ride") {
        const step = Math.sin(phase * 10) * 1.8;
        ctx.strokeStyle = rgba(hood);
        ctx.lineWidth = 1.3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-1, -1.6);
        ctx.lineTo(-1 + step, -2.4);
        ctx.moveTo(-1, 1.6);
        ctx.lineTo(-1 - step, 2.4);
        ctx.stroke();
      }
      const flap = Math.sin(phase * 7) * 1.2;
      ctx.fillStyle = rgba(cloak);
      ctx.beginPath();
      ctx.moveTo(1.5, -3);
      ctx.lineTo(-7 - (mode === "ride" ? 2 : 0), flap);
      ctx.lineTo(1.5, 3);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, 0, mode === "plant" ? 3.4 : 4, 3.1, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = rgba(p.shadow, 0.5);
      ctx.lineWidth = 0.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(1.9, 0, 2, 0, TAU);
      ctx.fillStyle = rgba(hood);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(3.2, 0, 0.7, 0, TAU);
      ctx.fillStyle = "rgba(110,190,255,0.95)";
      ctx.fill();
      ctx.restore();
    }
    _drawFremen(ctx) {
      const p = this.pal;
      for (const f of this.fremen) {
        this._drawFremenFigure(ctx, f.x, f.y, f.heading, f.phase, f.fade, f.state === "plant" ? "plant" : "walk", 1.25);
      }
      for (const h of this.harvesters) {
        if (!h.charge) continue;
        const k = h.charge.t / h.charge.dur;
        const rate = 3 + k * 14;
        const on = Math.sin(h.charge.t * rate) > 0;
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(h.heading);
        ctx.scale(h.size, h.size);
        ctx.fillStyle = rgba(p.shadow, 0.9);
        roundRect(ctx, -6, -4, 9, 8, 2);
        ctx.fill();
        ctx.fillStyle = on ? "rgba(255,70,50,1)" : "rgba(120,30,24,0.9)";
        ctx.beginPath();
        ctx.arc(-1.5, 0, 1.8, 0, TAU);
        ctx.fill();
        if (on) {
          ctx.beginPath();
          ctx.arc(-1.5, 0, 7 + k * 6, 0, TAU);
          ctx.strokeStyle = "rgba(255,90,60,0.4)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      }
    }
    _smokeSprite(color) {
      const key = `${Math.round(color[0] / 6)},${Math.round(color[1] / 6)},${Math.round(color[2] / 6)}`;
      const cache = this._smokeCache || (this._smokeCache = /* @__PURE__ */ new Map());
      let c = cache.get(key);
      if (!c) {
        if (cache.size > 40) cache.clear();
        c = document.createElement("canvas");
        c.width = c.height = 48;
        const x = c.getContext("2d");
        const g = x.createRadialGradient(24, 24, 0, 24, 24, 24);
        g.addColorStop(0, rgba(color, 0.11));
        g.addColorStop(0.5, rgba(color, 0.055));
        g.addColorStop(1, rgba(color, 0));
        x.fillStyle = g;
        x.fillRect(0, 0, 48, 48);
        cache.set(key, c);
      }
      return c;
    }
    _drawParticles(ctx) {
      const p = this.pal;
      ctx.save();
      for (const particle of this.particles) {
        const alpha = Math.max(0, particle.life / particle.maxLife);
        if (particle.smoke) {
          const age = 1 - alpha;
          const grow = 1 + age * 3.6;
          const r = particle.size * grow * 1.5;
          const fade = Math.min(1, age * 5) * alpha;
          ctx.globalCompositeOperation = this.nightT > 0.4 ? "lighter" : "source-over";
          ctx.globalAlpha = Math.min(1, fade * 0.9);
          ctx.drawImage(this._smokeSprite(particle.color), particle.x - r, particle.y - r, r * 2, r * 2);
          ctx.globalAlpha = 1;
        } else if (particle.puff) {
          ctx.globalCompositeOperation = "source-over";
          ctx.fillStyle = rgba(particle.color, alpha * 0.2);
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size * (1 + (1 - alpha) * 2.4), 0, TAU);
          ctx.fill();
        } else if (particle.glow) {
          ctx.globalCompositeOperation = "lighter";
          ctx.fillStyle = rgba(particle.color, alpha * 0.7);
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size * 1.3, 0, TAU);
          ctx.fill();
        } else {
          ctx.globalCompositeOperation = "source-over";
          ctx.fillStyle = rgba(particle.color, alpha * 0.75);
          ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
        }
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.restore();
    }
    _drawRipples(ctx) {
      for (const r of this.ripples) {
        if (r.life <= 0) continue;
        ctx.beginPath();
        ctx.arc(r.x, r.y, Math.max(0.1, r.r), 0, TAU);
        ctx.strokeStyle = rgba(r.color, r.life * 0.72);
        ctx.lineWidth = r.width;
        ctx.stroke();
      }
    }
    _drawPointerWake(ctx) {
      const p = this.pointer;
      if (!p.inside || p.speed < 2.5) return;
      const pal = this.pal;
      const k = clamp(p.speed / 26, 0, 1);
      const px = p.x;
      const py = p.y;
      ctx.save();
      ctx.lineCap = "round";
      for (let i = 0; i < 3; i += 1) {
        const r = 30 + i * 24 + Math.sin(this.time * 6 + i) * 3;
        const start = this.time * (2.2 + i * 0.8) + i * 2.1;
        ctx.beginPath();
        ctx.arc(px, py, r, start, start + 1.1 + k * 1.5);
        ctx.strokeStyle = rgba(i === 0 ? pal.duneLight : pal.glow, k * (0.42 - i * 0.11));
        ctx.lineWidth = i === 0 ? 1.8 : 1.1;
        ctx.stroke();
      }
      for (let i = 0; i < 12; i += 1) {
        const ang = this.time * 3.4 + i * 0.63 + i * i * 0.17;
        const rr = 20 + i % 6 * 14 + Math.sin(this.time * 9 + i) * 4;
        const a = k * (0.82 - i * 0.055);
        if (a <= 0.02) continue;
        const gx = px + Math.cos(ang) * rr;
        const gy = py + Math.sin(ang) * rr * 0.78;
        ctx.fillStyle = rgba(i % 3 === 0 ? pal.glow : pal.duneLight, a);
        const s = 1.4 + i % 3 * 0.6;
        ctx.fillRect(gx - s / 2, gy - s / 2, s, s);
      }
      ctx.restore();
    }
    _drawArmedGhost(ctx) {
      if (!this.armed || !this.pointer.inside) return;
      const p = this.pal;
      const x = this.pointer.x;
      const y = this.pointer.y;
      ctx.save();
      ctx.setLineDash([4, 12]);
      ctx.beginPath();
      ctx.arc(x, y, 560, 0, TAU);
      ctx.strokeStyle = rgba(p.accent, 0.18);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(x, y, 26 + Math.sin(this.time * 4) * 3, 0, TAU);
      ctx.strokeStyle = rgba(p.accentSoft, 0.8);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 38, y);
      ctx.lineTo(x - 12, y);
      ctx.moveTo(x + 12, y);
      ctx.lineTo(x + 38, y);
      ctx.moveTo(x, y - 38);
      ctx.lineTo(x, y - 12);
      ctx.moveTo(x, y + 12);
      ctx.lineTo(x, y + 38);
      ctx.strokeStyle = rgba(p.accentSoft, 0.55);
      ctx.stroke();
      ctx.font = '600 9px "IBM Plex Mono", monospace';
      ctx.fillStyle = rgba(p.accentSoft, 0.9);
      ctx.textAlign = "center";
      ctx.fillText("PLANT THUMPER", x, y + 50);
      ctx.restore();
    }
  };

  // js/spice.js
  var TAU2 = Math.PI * 2;
  var clamp2 = (v, min, max) => Math.min(max, Math.max(min, v));
  var lerp2 = (a, b, t) => a + (b - a) * t;
  var rand2 = (a, b) => a + Math.random() * (b - a);
  var rgba2 = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  var DAY_SPICE = {
    accent: [255, 115, 38],
    accentSoft: [255, 176, 102],
    glow: [255, 196, 118]
  };
  var NIGHT_SPICE = {
    accent: [255, 133, 63],
    accentSoft: [255, 186, 120],
    glow: [255, 154, 86]
  };
  var SpiceField = class {
    constructor(canvas, options = {}) {
      __publicField(this, "_frame", (now) => {
        if (!this.running) return;
        const rawDt = (now - this.last) / 1e3 || 0.016;
        this.last = now;
        const dt = Math.min(0.05, rawDt);
        this.time += dt;
        this._update(dt);
        this._draw();
        this._raf = requestAnimationFrame(this._frame);
      });
      this.canvas = canvas;
      this.ctx = canvas ? canvas.getContext("2d") : null;
      this.engine = options.engine || null;
      this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.w = 0;
      this.h = 0;
      this.dpr = 1;
      this.time = 0;
      this.last = 0;
      this.running = Boolean(this.ctx);
      this.particles = [];
      this.duneMix = 0;
      this.pointer = { x: -999, y: -999, inside: false, vx: 0, vy: 0 };
      this._sprites = null;
      this._spriteKey = "";
      this._stormTimer = 0;
      this._raf = 0;
      if (!this.ctx) return;
      this._onResize = this._debounce(() => this.resize(), 150);
      this._onVisibility = () => {
        if (document.hidden) {
          cancelAnimationFrame(this._raf);
          this._raf = 0;
        } else if (this.running && !this._raf) {
          this.last = performance.now();
          this._raf = requestAnimationFrame(this._frame);
        }
      };
      this._onSpice = (event) => {
        const d = event.detail || {};
        this._burst(Number(d.x) || 0, Number(d.y) || 0, Number(d.count) || 8, Number(d.power) || 1);
      };
      this.resize();
      this._seed();
      this._bind();
      this._raf = requestAnimationFrame(this._frame);
    }
    _bind() {
      window.addEventListener("resize", this._onResize, { passive: true });
      document.addEventListener("visibilitychange", this._onVisibility);
      window.addEventListener("arrakis:spice", this._onSpice);
      window.addEventListener(
        "pointermove",
        (event) => {
          const p = this.pointer;
          if (p.inside) {
            p.vx = p.vx * 0.72 + (event.clientX - p.x) * 0.28;
            p.vy = p.vy * 0.72 + (event.clientY - p.y) * 0.28;
          }
          p.x = event.clientX;
          p.y = event.clientY;
          p.inside = true;
        },
        { passive: true }
      );
      window.addEventListener("pointerleave", () => {
        this.pointer.inside = false;
      });
    }
    _debounce(fn, wait) {
      let timer;
      return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), wait);
      };
    }
    resize() {
      if (!this.ctx) return;
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      const mobile = this.w < 760;
      const q = this.engine ? this.engine.quality : 0;
      const qf = q >= 2 ? 0.72 : q === 1 ? 0.86 : 1;
      this.dpr = Math.min(window.devicePixelRatio || 1, (mobile ? 1.25 : 1.5) * qf);
      this.canvas.width = Math.max(1, Math.floor(this.w * this.dpr));
      this.canvas.height = Math.max(1, Math.floor(this.h * this.dpr));
      this.canvas.style.width = `${this.w}px`;
      this.canvas.style.height = `${this.h}px`;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      for (const p of this.particles) {
        p.x = clamp2(p.x, -20, this.w + 20);
        p.y = clamp2(p.y, -20, this.h + 20);
      }
    }
    _targetAmbient() {
      const qf = this.engine ? [1, 0.78, 0.55][this.engine.quality] || 1 : 1;
      const base = this.reduced ? 24 : this.w < 760 ? 42 : 78;
      return Math.round(base * qf + this.duneMix * (this.reduced ? 16 : 52));
    }
    _makeAmbient() {
      const z = rand2(0.35, 1.15);
      const slow = this.reduced ? 0.22 : 1;
      return {
        x: rand2(0, this.w),
        y: rand2(0, this.h),
        z,
        size: rand2(0.75, 2.35) * z,
        vx: rand2(8, 26) * z * slow,
        vy: -rand2(2, 12) * z * slow,
        sway: rand2(6, 22) * z * slow,
        phase: rand2(0, TAU2),
        twinkle: rand2(0.8, 2.6),
        color: Math.random() < 0.38 ? "accent" : Math.random() < 0.78 ? "accentSoft" : "glow",
        baseAlpha: rand2(0.3, 0.86),
        kind: Math.random() < 0.28 ? "ember" : "mote",
        life: Infinity,
        maxLife: 1,
        burst: false
      };
    }
    _seed() {
      const target = this._targetAmbient();
      for (let i = 0; i < target; i += 1) this.particles.push(this._makeAmbient());
    }
    _burst(x, y, count = 10, power = 1) {
      if (!this.ctx) return;
      const n = Math.max(1, Math.round(count * (this.reduced ? 0.45 : 1)));
      const room = Math.max(0, 420 - this.particles.length);
      const total = Math.min(n, room);
      for (let i = 0; i < total; i += 1) {
        const angle = rand2(0, TAU2);
        const speed = rand2(24, 150) * power;
        const z = rand2(0.6, 1.35);
        const life = rand2(0.7, 2.1);
        this.particles.push({
          x: x + rand2(-8, 8),
          y: y + rand2(-8, 8),
          z,
          size: rand2(1.1, 3.1) * z,
          vx: Math.cos(angle) * speed + rand2(-20, 20),
          vy: Math.sin(angle) * speed - rand2(4, 46),
          sway: rand2(4, 14),
          phase: rand2(0, TAU2),
          twinkle: rand2(2, 5),
          color: Math.random() < 0.5 ? "accent" : Math.random() < 0.8 ? "accentSoft" : "glow",
          baseAlpha: rand2(0.55, 0.95),
          kind: Math.random() < 0.45 ? "ember" : "mote",
          life,
          maxLife: life,
          drag: 0.965,
          burst: true
        });
      }
    }
    _palette() {
      if (this.engine && typeof this.engine.nightT === "number") {
        const t = Math.round(clamp2(this.engine.nightT, 0, 1) * 8) / 8;
        if (this._palT !== t || !this._pal) {
          this._palT = t;
          const mix2 = (a, b) => [
            Math.round(lerp2(a[0], b[0], t)),
            Math.round(lerp2(a[1], b[1], t)),
            Math.round(lerp2(a[2], b[2], t))
          ];
          this._pal = {
            accent: mix2(DAY_SPICE.accent, NIGHT_SPICE.accent),
            accentSoft: mix2(DAY_SPICE.accentSoft, NIGHT_SPICE.accentSoft),
            glow: mix2(DAY_SPICE.glow, NIGHT_SPICE.glow)
          };
        }
        return this._pal;
      }
      return document.documentElement.dataset.theme === "night" ? NIGHT_SPICE : DAY_SPICE;
    }
    _ensureSprites(pal) {
      const key = `${pal.accent.join(",")}|${pal.accentSoft.join(",")}|${pal.glow.join(",")}`;
      if (this._sprites && this._spriteKey === key) return this._sprites;
      const make = (color) => {
        const c = document.createElement("canvas");
        c.width = 64;
        c.height = 64;
        const g = c.getContext("2d");
        const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, rgba2(color, 0.95));
        grad.addColorStop(0.25, rgba2(color, 0.55));
        grad.addColorStop(0.6, rgba2(color, 0.16));
        grad.addColorStop(1, rgba2(color, 0));
        g.fillStyle = grad;
        g.fillRect(0, 0, 64, 64);
        return c;
      };
      this._sprites = {
        accent: make(pal.accent),
        accentSoft: make(pal.accentSoft),
        glow: make(pal.glow),
        core: {
          accent: rgba2(pal.accent, 1),
          accentSoft: rgba2(pal.accentSoft, 1),
          glow: rgba2(pal.glow, 1)
        }
      };
      this._spriteKey = key;
      return this._sprites;
    }
    _update(dt) {
      const duneTarget = this.engine && this.engine.duneActive ? 1 : 0;
      this.duneMix = lerp2(this.duneMix, duneTarget, 1 - Math.pow(0.02, dt));
      const target = this._targetAmbient();
      let ambient = 0;
      for (const p of this.particles) if (!p.burst) ambient += 1;
      let toAdd = Math.min(3, Math.max(0, target - ambient));
      while (toAdd > 0) {
        this.particles.push(this._makeAmbient());
        toAdd -= 1;
      }
      if (ambient > target + 24) {
        let excess = ambient - target;
        for (let i = this.particles.length - 1; i >= 0 && excess > 0; i -= 1) {
          if (!this.particles[i].burst) {
            this.particles.splice(i, 1);
            excess -= 1;
          }
        }
      }
      if (this.duneMix > 0.35) {
        this._stormTimer -= dt;
        if (this._stormTimer <= 0) {
          this._stormTimer = rand2(0.14, 0.4);
          this._burst(rand2(0, this.w), rand2(0.12, 0.95) * this.h, rand2(4, 10), 0.75 + this.duneMix * 0.4);
        }
      }
      const ptr = this.pointer;
      ptr.vx *= Math.pow(0.04, dt);
      ptr.vy *= Math.pow(0.04, dt);
      const aura = 180;
      const aura2 = aura * aura;
      const wind = (this.reduced ? 6 : 18) * (1 + this.duneMix * 1.5);
      const t = this.time;
      for (let i = this.particles.length - 1; i >= 0; i -= 1) {
        const p = this.particles[i];
        if (p.burst) {
          p.life -= dt;
          if (p.life <= 0) {
            this.particles.splice(i, 1);
            continue;
          }
          const drag = Math.pow(p.drag, dt * 60);
          p.vx *= drag;
          p.vy *= drag;
          p.x += (p.vx + Math.sin(t * 0.8 + p.phase) * p.sway) * dt;
          p.y += (p.vy - 8 * dt) * dt;
        } else {
          p.x += (p.vx + wind * p.z + Math.sin(t * 0.7 + p.phase) * p.sway) * dt;
          p.y += (p.vy - Math.cos(t * 0.5 + p.phase) * p.sway * 0.45) * dt;
          if (p.x > this.w + 30) p.x = -30;
          else if (p.x < -30) p.x = this.w + 30;
          if (p.y < -30) p.y = this.h + 30;
          else if (p.y > this.h + 30) p.y = -30;
        }
        if (ptr.inside && !this.reduced) {
          const dx = p.x - ptr.x;
          const dy = p.y - ptr.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < aura2 && d2 > 1) {
            const d = Math.sqrt(d2);
            const f = 1 - d / aura;
            const push = f * f * dt * (p.burst ? 110 : 64);
            const nx = dx / d;
            const ny = dy / d;
            p.x += (nx + ptr.vx * 0.012) * push;
            p.y += (ny + ptr.vy * 0.012) * push;
            if (p.burst) {
              p.vx += (nx * 90 + ptr.vx * 0.5) * f * dt;
              p.vy += (ny * 90 + ptr.vy * 0.5) * f * dt;
            }
          }
        }
      }
    }
    _draw() {
      const ctx = this.ctx;
      const w = this.w;
      const h = this.h;
      ctx.clearRect(0, 0, w, h);
      if (!this.particles.length) return;
      const pal = this._palette();
      const sprites = this._ensureSprites(pal);
      const t = this.time;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < this.particles.length; i += 1) {
        const p = this.particles[i];
        if (p.x < -40 || p.x > w + 40 || p.y < -40 || p.y > h + 40) continue;
        const fade = p.burst ? clamp2(p.life / p.maxLife, 0, 1) : 1;
        const tw = 0.55 + 0.45 * Math.sin(t * p.twinkle + p.phase);
        const alpha = clamp2(p.baseAlpha * fade * (0.5 + 0.5 * tw) * (1 + this.duneMix * 0.35), 0, 1);
        if (alpha <= 0.012) continue;
        const sprite = sprites[p.color] || sprites.accent;
        const r = p.size * (p.kind === "ember" ? 7.5 : 4.2) * (1 + this.duneMix * 0.22);
        ctx.globalAlpha = alpha * (p.kind === "ember" ? 0.72 : 0.5);
        ctx.drawImage(sprite, p.x - r, p.y - r, r * 2, r * 2);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = sprites.core[p.color] || sprites.core.accent;
        const cs = Math.max(1, p.size * 0.9);
        ctx.fillRect(p.x - cs * 0.5, p.y - cs * 0.5, cs, cs);
      }
      ctx.restore();
    }
    destroy() {
      this.running = false;
      cancelAnimationFrame(this._raf);
      window.removeEventListener("resize", this._onResize);
      document.removeEventListener("visibilitychange", this._onVisibility);
      window.removeEventListener("arrakis:spice", this._onSpice);
    }
  };

  // js/console.js
  var $ = (id) => document.getElementById(id);
  function fmtTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  function createViz(canvas, { bars = 48, idle = 0.16 }) {
    const ctx = canvas.getContext("2d");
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
      grad.addColorStop(0, "rgba(255, 92, 26, 0.88)");
      grad.addColorStop(0.55, "rgba(255, 150, 70, 0.95)");
      grad.addColorStop(1, "rgba(255, 216, 154, 1)");
      return true;
    }
    function draw(t, levels, playing, active) {
      if (!active || !ensure()) return;
      ctx.clearRect(0, 0, w, h);
      const n = bars;
      const gap = Math.max(1, w * 75e-4);
      const bw = Math.max(1, (w - gap * (n - 1)) / n);
      const usable = h - 2;
      const bins = levels ? levels.length : 0;
      for (let i = 0; i < n; i += 1) {
        const u = i / (n - 1);
        const arch = 0.34 + 0.66 * Math.sin(Math.PI * u);
        const wave = 0.5 + 0.5 * Math.sin(t * 1.55 + i * 0.43) * Math.sin(t * 0.72 + i * 0.17 + 1.3);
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
  function initConsole(audio2, { toast: toast2 }) {
    const els = {
      soundToggle: $("sound-toggle"),
      consolePlay: $("console-play"),
      consoleMute: $("console-mute"),
      consoleVolume: $("console-volume"),
      consoleVolumeOut: $("console-volume-out"),
      consoleEngine: $("console-engine"),
      consoleOverline: $("console-overline"),
      consoleTitle: $("console-title"),
      consoleSub: $("console-sub"),
      audioStatus: $("audio-status"),
      vizMain: $("viz-main"),
      timeCurrent: $("time-current"),
      timeTotal: $("time-total"),
      progressFill: $("progress-fill"),
      trackDrone: $("track-drone"),
      trackOst: $("track-ost"),
      trackOstName: document.querySelector("#track-ost .track__name"),
      trackOstSub: $("track-ost-sub"),
      trackOstTag: $("track-ost-tag"),
      slotStatus: $("slot-status"),
      ostDrop: $("ost-drop"),
      ostFile: $("ost-file"),
      slotLoaded: $("slot-loaded"),
      slotName: $("slot-name"),
      slotSub: $("slot-sub"),
      slotReplace: $("slot-replace"),
      slotClear: $("slot-clear"),
      dockPlay: $("dock-play"),
      dockMute: $("dock-mute"),
      dockVolume: $("dock-volume"),
      dockOpen: $("dock-open"),
      dockTitle: $("dock-title"),
      dockSub: $("dock-sub"),
      vizDock: $("viz-dock")
    };
    const trackDroneTag = els.trackDrone.querySelector(".track__tag");
    const vizMain = createViz(els.vizMain, { bars: 56, idle: 0.17 });
    const vizDock = createViz(els.vizDock, { bars: 34, idle: 0.22 });
    let mainVisible = true;
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          mainVisible = entries[0].isIntersecting;
        },
        { threshold: 0.02 }
      );
      io.observe(els.vizMain);
    }
    function applyState(s) {
      if (!s) return;
      const ostMode = s.mode === "ost" && s.loadedOst;
      const title = ostMode ? s.title || CONFIG.music.title : CONFIG.music.generatedTitle;
      const sub = ostMode ? s.subtitle || "OST SLOT \xB7 LOCAL FILE" : CONFIG.music.generatedSub;
      const ostName = audio2.ostTitle || s.title || CONFIG.music.title;
      const ostSub = audio2.ostArtist || "LOCAL OST \xB7 STORED IN YOUR BROWSER";
      document.body.classList.toggle("is-playing", Boolean(s.playing));
      document.documentElement.classList.toggle("is-muted", Boolean(s.muted));
      const playLabel = s.playing ? "Pause audio" : "Play audio";
      els.consolePlay.setAttribute("aria-label", playLabel);
      els.dockPlay.setAttribute("aria-label", playLabel);
      els.soundToggle.setAttribute("aria-label", s.muted ? "Unmute sound" : s.playing ? "Pause sound" : "Play sound");
      els.soundToggle.title = s.muted ? "Unmute (M)" : s.playing ? "Pause sound (M mutes)" : "Play sound";
      els.consoleOverline.textContent = s.playing ? "NOW TRANSMITTING" : ostMode ? "NEXT TRANSMISSION" : "NOW QUEUED";
      els.consoleTitle.textContent = title;
      els.consoleSub.textContent = sub;
      els.dockTitle.textContent = title;
      let dockSub;
      if (s.playing) {
        dockSub = ostMode ? "OST SLOT \xB7 PLAYING" : "GENERATIVE DRONE \xB7 LIVE";
      } else {
        dockSub = ostMode ? "OST LOADED \xB7 TAP PLAY" : "TAP PLAY \xB7 GENERATIVE DRONE";
      }
      els.dockSub.textContent = s.muted ? `${dockSub} \xB7 MUTED` : dockSub;
      els.audioStatus.textContent = s.playing ? "ON AIR" : "STANDBY";
      els.audioStatus.classList.toggle("is-live", Boolean(s.playing));
      if (s.playing) {
        els.consoleEngine.textContent = ostMode ? "ENGINE: OST STREAM" : "ENGINE: DRONE \xB7 4 OSC";
      } else {
        els.consoleEngine.textContent = audio2.ctx ? "ENGINE: READY" : "ENGINE: IDLE";
      }
      const vol = Math.round((s.volume || 0) * 100);
      for (const input of [els.consoleVolume, els.dockVolume]) {
        if (Number(input.value) !== vol) input.value = String(vol);
      }
      els.consoleVolumeOut.textContent = String(vol);
      const muteLabel = s.muted ? "Unmute sound" : "Mute sound";
      els.consoleMute.setAttribute("aria-label", muteLabel);
      els.dockMute.setAttribute("aria-label", muteLabel);
      const droneActive = !ostMode;
      els.trackDrone.classList.toggle("is-active", droneActive);
      els.trackDrone.classList.toggle("is-playing", droneActive && Boolean(s.playing));
      els.trackOst.classList.toggle("is-active", ostMode);
      els.trackOst.classList.toggle("is-playing", ostMode && Boolean(s.playing));
      trackDroneTag.textContent = droneActive && s.playing ? "ON AIR" : "PLAY";
      els.trackOstTag.textContent = !s.loadedOst ? "EMPTY" : ostMode && s.playing ? "ON AIR" : "PLAY";
      if (els.trackOstName) {
        els.trackOstName.textContent = s.loadedOst ? String(ostName).toUpperCase() : "YOUR SOUNDTRACK";
      }
      els.trackOstSub.textContent = s.loadedOst ? `LOADED \xB7 ${ostName}` : "OST SLOT \xB7 EMPTY \u2014 LOAD AN AUDIO FILE";
      els.ostDrop.hidden = Boolean(s.loadedOst);
      els.slotLoaded.hidden = !s.loadedOst;
      if (s.loadedOst) {
        els.slotName.textContent = ostName;
        const dur = s.duration ? ` \xB7 ${fmtTime(s.duration)}` : "";
        els.slotSub.textContent = `${ostSub}${dur}`;
        els.slotStatus.textContent = ostMode && s.playing ? "ON AIR" : "LOADED \xB7 READY";
        els.slotStatus.classList.add("chip--spice");
        els.slotStatus.classList.toggle("is-live", ostMode && Boolean(s.playing));
      } else {
        els.slotStatus.textContent = "AWAITING TRANSMISSION";
        els.slotStatus.classList.remove("is-live");
      }
    }
    audio2.addEventListener("change", (event) => {
      applyState(event.detail || audio2.getState());
    });
    applyState(audio2.getState());
    async function togglePlay() {
      audio2.unlock();
      try {
        const before = audio2.playing;
        await audio2.toggle();
        if (!before && audio2.mode === "ost" && !audio2.playing) {
          toast2("THE BROWSER HELD THE SOUNDTRACK \xB7 PRESS PLAY AGAIN", "warn");
        }
      } catch {
        toast2("THE AUDIO ENGINE COULD NOT START IN THIS BROWSER.", "danger");
      }
    }
    els.soundToggle.addEventListener("click", togglePlay);
    els.consolePlay.addEventListener("click", togglePlay);
    els.dockPlay.addEventListener("click", togglePlay);
    const onMute = () => {
      audio2.unlock();
      audio2.toggleMute();
    };
    els.consoleMute.addEventListener("click", onMute);
    els.dockMute.addEventListener("click", onMute);
    const onVolume = (event) => {
      audio2.unlock();
      audio2.setVolume(Number(event.target.value) / 100);
    };
    els.consoleVolume.addEventListener("input", onVolume);
    els.dockVolume.addEventListener("input", onVolume);
    els.trackDrone.addEventListener("click", async () => {
      audio2.unlock();
      await audio2.selectTrack("drone");
      toast2("DRONE CHANNEL \xB7 ARRAKIS RESONANCE", "info");
    });
    els.trackOst.addEventListener("click", async () => {
      audio2.unlock();
      if (!audio2.loadedOst) {
        toast2("OST SLOT EMPTY \xB7 DROP AN AUDIO FILE INTO SLOT 02", "warn");
        return;
      }
      const ok = await audio2.selectTrack("ost");
      if (!ok) {
        toast2("THE BROWSER HELD THE SOUNDTRACK \xB7 PRESS PLAY AGAIN", "warn");
      } else {
        toast2(`OST CHANNEL \xB7 ${String(audio2.ostTitle || CONFIG.music.title).toUpperCase()}`, "info");
      }
    });
    const dockEl = document.getElementById("audio-dock");
    if (dockEl) {
      let closeTimer = 0;
      const setOpen = (open) => {
        window.clearTimeout(closeTimer);
        dockEl.classList.toggle("is-collapsed", !open);
      };
      const later = () => {
        window.clearTimeout(closeTimer);
        closeTimer = window.setTimeout(() => setOpen(false), 450);
      };
      dockEl.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") setOpen(true);
      });
      dockEl.addEventListener("pointerleave", (e) => {
        if (e.pointerType === "mouse" && !dockEl.contains(document.activeElement)) later();
      });
      dockEl.addEventListener("focusin", () => setOpen(true));
      dockEl.addEventListener("focusout", (e) => {
        if (!dockEl.contains(e.relatedTarget)) later();
      });
      dockEl.addEventListener("click", (e) => {
        if (dockEl.classList.contains("is-collapsed")) {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }
      }, true);
      document.addEventListener("pointerdown", (e) => {
        if (!dockEl.contains(e.target) && !dockEl.classList.contains("is-collapsed")) setOpen(false);
      });
    }
    els.dockOpen.addEventListener("click", () => {
      const target = $("transmission");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    const openPicker = () => els.ostFile.click();
    els.ostDrop.addEventListener("click", openPicker);
    els.ostDrop.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPicker();
      }
    });
    els.slotReplace.addEventListener("click", openPicker);
    async function loadFile(file) {
      audio2.unlock();
      try {
        const title = await audio2.loadOstFromFile(file);
        toast2(`OST LOADED \xB7 ${String(title).toUpperCase()}`, "success");
        const played = await audio2.playOst();
        if (!played) toast2("SOUNDTRACK QUEUED \xB7 PRESS PLAY TO TRANSMIT", "info");
      } catch (error) {
        toast2(error && error.message || "THAT AUDIO FILE COULD NOT BE LOADED.", "danger");
      }
    }
    els.ostFile.addEventListener("change", () => {
      const file = els.ostFile.files && els.ostFile.files[0];
      if (file) loadFile(file);
      els.ostFile.value = "";
    });
    let dragDepth = 0;
    els.ostDrop.addEventListener("dragenter", (event) => {
      event.preventDefault();
      dragDepth += 1;
      els.ostDrop.classList.add("is-drag");
    });
    els.ostDrop.addEventListener("dragover", (event) => {
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    });
    els.ostDrop.addEventListener("dragleave", () => {
      dragDepth = Math.max(0, dragDepth - 1);
      if (!dragDepth) els.ostDrop.classList.remove("is-drag");
    });
    els.ostDrop.addEventListener("drop", (event) => {
      event.preventDefault();
      dragDepth = 0;
      els.ostDrop.classList.remove("is-drag");
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (file) loadFile(file);
      else toast2("NO AUDIO FILE DETECTED IN THAT DROP.", "warn");
    });
    els.slotClear.addEventListener("click", () => {
      audio2.clearOst();
      toast2("SOUNDTRACK EJECTED \xB7 DRONE ON STANDBY", "info");
    });
    if (CONFIG.music.src) {
      audio2.loadOstFromUrl(CONFIG.music.src, CONFIG.music.title, CONFIG.music.artist).then(() => audio2.primeDefault()).catch(() => {
      });
    }
    let lastClock = "";
    function updateTimeline() {
      const ostMode = audio2.mode === "ost" && audio2.ost;
      let currentLabel = "LIVE";
      let totalLabel = "\u221E";
      let pct = audio2.playing ? 100 : 0;
      if (ostMode) {
        const cur = Number.isFinite(audio2.ost.currentTime) ? audio2.ost.currentTime : 0;
        const dur = Number.isFinite(audio2.ost.duration) ? audio2.ost.duration : 0;
        currentLabel = fmtTime(cur);
        totalLabel = dur ? fmtTime(dur) : "--:--";
        pct = dur ? Math.min(100, cur / dur * 100) : 0;
      }
      const key = `${currentLabel}|${totalLabel}|${pct.toFixed(1)}`;
      if (key === lastClock) return;
      lastClock = key;
      els.timeCurrent.textContent = currentLabel;
      els.timeTotal.textContent = totalLabel;
      els.progressFill.style.width = `${pct}%`;
      audio2.updateFromMedia();
    }
    function tick(nowMs) {
      updateTimeline();
      const t = nowMs / 1e3;
      const playing = Boolean(audio2.playing);
      const levels = playing ? audio2.getLevels() : null;
      vizMain.draw(t, levels, playing, mainVisible);
      vizDock.draw(t, levels, playing, true);
    }
    return { tick, togglePlay };
  }

  // js/github.js
  var cacheKey = (user) => `arrakis:repos:${user.toLowerCase()}`;
  var PLAY_HINT = /\b(game|games|play|playable|arcade|puzzle|platformer|fable|drift|quiz|trainer|runner|arcade-game)\b/i;
  function languageColor(language) {
    return LANGUAGE_COLORS[language] || LANGUAGE_COLORS.default;
  }
  function validHomepage(value) {
    const raw = typeof value === "string" ? value.trim() : "";
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    if (/^[\w.-]+\.[a-z]{2,}(?::\d+)?(?:\/.*)?$/i.test(raw)) return `https://${raw}`;
    return "";
  }
  function liveUrlFor(repo, fallbackUser = CONFIG.githubUsername) {
    const home = validHomepage(repo.homepage);
    if (home) return home;
    if (repo.hasPages || repo.has_pages) {
      const rawOwner = repo.owner;
      const owner = (typeof rawOwner === "string" ? rawOwner : rawOwner && rawOwner.login) || fallbackUser || CONFIG.githubUsername;
      const user = String(owner).toLowerCase();
      const slug = String(repo.name || "");
      if (!slug) return "";
      if (slug.toLowerCase() === `${user}.github.io`) return `https://${user}.github.io/`;
      return `https://${user}.github.io/${encodeURIComponent(slug)}/`;
    }
    return "";
  }
  function liveKindFor(repo) {
    const hay = [repo.name, repo.description, ...Array.isArray(repo.topics) ? repo.topics : []].filter(Boolean).join(" ");
    return PLAY_HINT.test(hay) ? "play" : "open";
  }
  function decorate(repo) {
    const liveUrl = liveUrlFor(repo);
    const liveKind = liveUrl ? liveKindFor(repo) : "";
    return {
      ...repo,
      homepage: repo.homepage || "",
      hasPages: Boolean(repo.hasPages),
      liveUrl,
      liveKind,
      liveLabel: liveKind === "play" ? "Play" : liveKind === "open" ? "Open" : "",
      color: languageColor(repo.language),
      updatedLabel: repo.updated ? relativeTime(repo.updated) : "UNKNOWN"
    };
  }
  function normalizeRepos(raw, limit = Infinity) {
    if (!Array.isArray(raw)) return [];
    const filtered = raw.filter((repo) => repo && repo.name && !repo.fork && !repo.archived).sort((a, b) => new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at));
    const bounded = Number.isFinite(limit) && limit > 0 ? filtered.slice(0, limit) : filtered;
    return bounded.map(
      (repo) => decorate({
        name: repo.name,
        description: repo.description || "Undocumented manifest. The desert keeps its secrets.",
        language: repo.language || "Unknown",
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        size: repo.size || 0,
        updated: repo.pushed_at || repo.updated_at,
        url: repo.html_url || `https://github.com/${repo.owner && repo.owner.login || CONFIG.githubUsername}/${repo.name}`,
        homepage: repo.homepage || "",
        hasPages: Boolean(repo.has_pages),
        owner: repo.owner && repo.owner.login || "",
        topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 6) : []
      })
    );
  }
  function getFallbackRepos(limit = Infinity) {
    return FALLBACK_REPOS.slice(0, Number.isFinite(limit) && limit > 0 ? limit : FALLBACK_REPOS.length).map(
      (repo) => decorate({
        ...repo,
        topics: repo.topics || []
      })
    );
  }
  function relativeTime(iso) {
    const then = new Date(iso).getTime();
    if (!Number.isFinite(then)) return "UNKNOWN";
    const diff = Math.max(0, Date.now() - then);
    const mins = Math.floor(diff / 6e4);
    if (mins < 1) return "JUST NOW";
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
    }
  }
  async function fetchArchive(username) {
    try {
      const res = await fetch(`data/repos.json?d=${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`, { cache: "no-cache" });
      if (!res.ok) return null;
      const data = await res.json();
      if (!data || !Array.isArray(data.repos) || !data.repos.length) return null;
      if (String(data.username || "").toLowerCase() !== String(username).toLowerCase()) return null;
      return normalizeRepos(data.repos);
    } catch {
      return null;
    }
  }
  async function fetchRepos(username, { force = false } = {}) {
    const clean = String(username || "").trim().replace(/^@/, "");
    if (!/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(clean)) {
      throw new Error("That callsign does not look like a GitHub username.");
    }
    if (!force) {
      const cached = readCache(clean);
      if (cached) {
        return {
          repos: normalizeRepos(cached.repos),
          source: "cache",
          fetchedAt: cached.fetchedAt,
          username: clean
        };
      }
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 16e3);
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
              headers: { Accept: "application/vnd.github+json" }
            }
          );
        } catch (error) {
          if (page > 1 && raw.length) break;
          throw error;
        }
        if (!res.ok) {
          if (page > 1 && raw.length) break;
          if (res.status === 404) throw new Error(`No GitHub outpost found for @${clean}.`);
          if (res.status === 403 || res.status === 429) {
            throw new Error("GitHub rate limit reached. The archive will serve for now.");
          }
          throw new Error(`GitHub answered ${res.status}. Using the archive.`);
        }
        const batch = await res.json();
        if (!Array.isArray(batch)) {
          if (page > 1 && raw.length) break;
          throw new Error("GitHub returned an unexpected answer. Using the archive.");
        }
        raw.push(...batch);
        if (batch.length < perPage) break;
      }
      const seen = /* @__PURE__ */ new Set();
      const unique = raw.filter((repo) => {
        if (!repo || !repo.name || seen.has(repo.name)) return false;
        seen.add(repo.name);
        return true;
      });
      const repos = normalizeRepos(unique);
      if (!repos.length) {
        throw new Error("No public repositories found \u2014 only sand and silence.");
      }
      writeCache(clean, unique);
      return { repos, source: "live", fetchedAt: Date.now(), username: clean };
    } catch (error) {
      if (error.name === "AbortError") {
        throw new Error("GitHub took too long to answer. The archive will serve.");
      }
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  // js/harvest.js
  var $2 = (id) => document.getElementById(id);
  var USER_RE = /^[a-z\d](?:[a-z\d-]{0,38})$/i;
  var STORE_USER = "arrakis:username";
  var esc = (value = "") => String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  var pad = (n, len = 2) => String(Math.max(0, Math.floor(Number(n) || 0))).padStart(len, "0");
  var clamp3 = (v, min, max) => Math.min(max, Math.max(min, v));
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
    }
  }
  function cleanUser(value) {
    return String(value || "").trim().replace(/^@+/, "");
  }
  function fmtSize(kb) {
    if (!Number.isFinite(kb)) return "0 KB";
    if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`;
    return `${Math.round(kb)} KB`;
  }
  function crawlerClass(kb) {
    if (kb < 1e3) return "SCOUT CLASS";
    if (kb < 12e3) return "CRAWLER CLASS";
    if (kb < 45e3) return "HEAVY CRAWLER";
    return "CITY-CLASS";
  }
  function yieldScore(repo) {
    const footprint = clamp3((Math.log10(1 + (repo.size || 0)) - 2) / 3.2, 0, 1);
    const score = 10 + footprint * 62 + (repo.stars || 0) * 14;
    return Math.round(clamp3(score, 8, 100));
  }
  var CLASS_SCALE = { "SCOUT CLASS": 0.84, "CRAWLER CLASS": 0.95, "HEAVY CRAWLER": 1.06, "CITY-CLASS": 1.16 };
  function machineSvg(fraction) {
    const f = clamp3(fraction, 0.06, 1);
    const hopperH = 30;
    const fillH = Math.round(hopperH * f);
    const dust = [0, 1, 2, 3].map((i) => `<circle class="machine__dust machine__dust--${i}" cx="${24 - i * 8}" cy="${42 + i % 2 * 14}" r="${3 - i * 0.4}"/>`).join("");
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
    const color = repo.color || "#ff7a2f";
    const lang = repo.language || "Unknown";
    const label = repo.updatedLabel || relativeTime(repo.updated);
    const liveKind = repo.liveKind === "play" ? "play" : "open";
    const cls = crawlerClass(repo.size || 0);
    const yieldPct = yieldScore(repo);
    const cells = Array.from({ length: 10 }, (_, i) => `<i${i < Math.round(yieldPct / 10) ? ' class="on"' : ""}></i>`).join("");
    const liveAction = repo.liveUrl ? `<a class="repo-card__play" href="${esc(repo.liveUrl)}" target="_blank" rel="noopener" title="${liveKind === "play" ? "Play the live site" : "Open the live site"}">
        <svg class="icon"><use href="#i-play"/></svg>${repo.liveLabel || (liveKind === "play" ? "Play" : "Open")}
      </a>` : `<span class="repo-card__play is-off" aria-disabled="true" title="No live build published for this repository yet">
        <svg class="icon"><use href="#i-play"/></svg>Play
      </span>`;
    return `<article class="repo-card reveal" tabindex="0" role="group" aria-label="${esc(repo.name)} \xB7 GitHub repository harvester" data-repo="${esc(repo.name)}" style="--card-accent:${esc(color)};--machine-scale:${CLASS_SCALE[cls] || 1}">
    <div class="repo-card__bay">
      <span class="bay__id">H-<b>${pad(idx + 1)}</b></span>
      <span class="bay__class">${esc(cls)}</span>
      ${machineSvg(yieldPct / 100)}
    </div>
    <button class="repo-card__title" type="button" data-open>${esc(repo.name)}</button>
    <p class="repo-card__desc">${esc(repo.description || "Undocumented manifest. The desert keeps its secrets.")}</p>
    <div class="repo-card__meta">
      <span class="lang-chip" style="--lang:${esc(color)}"><i></i>${esc(lang)}</span>
      <span class="repo-card__stat repo-card__stat--spice" title="Stars">\u2605 ${Number(repo.stars) || 0}</span>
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
  function pickHomeRepos(repos) {
    const pool = repos.slice();
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const size = Math.max(1, Number(CONFIG.homeHarvesters) || 6);
    return pool.slice(0, size);
  }
  function initHarvest({
    engine: engine2,
    audio: audio2,
    toast: toast2,
    sfx: sfx2,
    openModal: openModal2,
    closeModal: closeModal2,
    updateBodyLock: updateBodyLock2,
    locate: locate2,
    smooth = "smooth",
    observeReveal: observeReveal2 = () => {
    }
  }) {
    const grid = $2("repo-grid");
    const empty = $2("harvest-empty");
    const filtersEl = $2("lang-filters");
    const moreWrap = $2("harvest-more");
    const moreBtn = $2("harvest-more-btn");
    const moreMeta = $2("harvest-more-meta");
    const batchSize = Math.max(3, Number(CONFIG.repoBatchSize) || 9);
    const syncWrap = document.querySelector(".sync");
    const syncBtn = $2("sync-btn");
    const syncDot = $2("sync-dot");
    const syncLabel = $2("sync-label");
    const archiveChip = $2("archive-chip");
    const archiveSource = $2("archive-source");
    const archiveTime = $2("archive-time");
    const archiveProfile = $2("archive-profile");
    const archiveRefresh = $2("archive-refresh");
    const footerGithub = $2("footer-github");
    const githubForm = $2("github-form");
    const githubInput = $2("github-input");
    const settingsModal2 = $2("settings-modal");
    const settingsForm = $2("settings-form");
    const settingsUsername = $2("settings-username");
    const settingsHint = $2("settings-hint");
    const settingsReset = $2("settings-reset");
    const drawer = $2("repo-drawer");
    const drawerScrim = drawer.querySelector(".repo-drawer__scrim");
    const drawerCloseBtn = drawer.querySelector(".repo-drawer__head .btn-icon");
    const d = {
      id: $2("drawer-id"),
      title: $2("drawer-title"),
      desc: $2("drawer-desc"),
      topics: $2("drawer-topics"),
      livery: $2("bp-livery"),
      liveryLabel: $2("bp-label-livery"),
      stars: $2("drawer-stars"),
      forks: $2("drawer-forks"),
      size: $2("drawer-size"),
      updated: $2("drawer-updated"),
      language: $2("drawer-language"),
      klass: $2("drawer-class"),
      yieldLabel: $2("drawer-yield-label"),
      yieldFill: $2("drawer-yield-fill"),
      link: $2("drawer-link"),
      live: $2("drawer-live"),
      locate: $2("drawer-locate")
    };
    const initialUser = cleanUser(storeGet(STORE_USER) || CONFIG.githubUsername);
    const state = {
      repos: [],
      homeRepos: [],
      filter: "all",
      visible: 0,
      source: "archive",
      username: USER_RE.test(initialUser) ? initialUser : CONFIG.githubUsername,
      drawerRepo: null,
      syncSeq: 0
    };
    let lastError = "";
    let drawerReturnFocus = null;
    let drawerFocusTimer = 0;
    function setChip(el, label, cls) {
      el.textContent = label;
      el.className = cls ? `chip ${cls}` : "chip";
    }
    function setProfileLinks(user) {
      const url = `https://github.com/${user}`;
      archiveProfile.href = url;
      const span = archiveProfile.querySelector("span");
      if (span) span.textContent = `github.com/${user}`;
      footerGithub.href = url;
    }
    function setSyncBusy(user) {
      syncWrap.classList.add("is-busy");
      syncDot.className = "sync__dot";
      syncLabel.textContent = `SYNCING @${String(user).toUpperCase()}\u2026`;
      syncBtn.disabled = true;
      archiveRefresh.disabled = true;
      setChip(archiveChip, "SYNCING", "is-warn");
      archiveSource.textContent = `CONTACTING GITHUB API \xB7 @${user}`;
      archiveTime.textContent = "PLEASE STAND BY";
      archiveTime.removeAttribute("title");
      archiveSource.removeAttribute("title");
    }
    function setSyncState(kind, extra = {}) {
      var _a;
      const count = (_a = extra.count) != null ? _a : state.repos.length;
      const user = extra.user || state.username;
      const noun = `HARVESTER${count === 1 ? "" : "S"}`;
      syncWrap.classList.remove("is-busy");
      syncBtn.disabled = false;
      archiveRefresh.disabled = false;
      archiveTime.removeAttribute("title");
      archiveSource.removeAttribute("title");
      if (kind === "live") {
        syncDot.className = "sync__dot is-live";
        syncLabel.textContent = `LIVE GITHUB \xB7 ${count} ${noun}`;
        setChip(archiveChip, "LIVE", "is-live");
        archiveSource.textContent = `LIVE FROM @${user} \xB7 ${count} PUBLIC REPO${count === 1 ? "" : "S"}`;
        archiveTime.textContent = extra.fetchedAt ? `SYNCED ${relativeTime(new Date(extra.fetchedAt).toISOString())}` : "JUST NOW";
      } else if (kind === "cache") {
        syncDot.className = "sync__dot is-live";
        syncLabel.textContent = `CACHED GITHUB \xB7 ${count} ${noun}`;
        setChip(archiveChip, "CACHED", "is-live");
        archiveSource.textContent = `LOCAL CACHE \xB7 @${user} \xB7 ${count} REPO${count === 1 ? "" : "S"}`;
        archiveTime.textContent = extra.fetchedAt ? `FETCHED ${relativeTime(new Date(extra.fetchedAt).toISOString())}` : "FROM CACHE";
      } else if (kind === "error") {
        syncDot.className = "sync__dot is-error";
        syncLabel.textContent = `ARCHIVE FALLBACK \xB7 ${count} ${noun}`;
        setChip(archiveChip, "FALLBACK", "is-error");
        archiveSource.textContent = `CACHED REPOS HOLDING \xB7 @${user}`;
        archiveTime.textContent = "GITHUB UNREACHABLE";
        if (extra.error) {
          archiveTime.title = extra.error;
          archiveSource.title = extra.error;
        }
      } else if (kind === "archive") {
        syncDot.className = "sync__dot";
        syncLabel.textContent = `OFFLINE ARCHIVE \xB7 ${count} ${noun}`;
        setChip(archiveChip, "ARCHIVE", "is-warn");
        archiveSource.textContent = `OFFLINE ARCHIVE SERVING \xB7 @${extra.archiveUser || CONFIG.githubUsername}`;
        archiveTime.textContent = "AWAITING SYNC";
      } else {
        syncDot.className = "sync__dot";
        syncLabel.textContent = "ARCHIVE READY \xB7 AWAITING SYNC";
        setChip(archiveChip, "IDLE", "");
        archiveSource.textContent = "NOT YET SYNCED";
        archiveTime.textContent = "\u2014";
      }
      setProfileLinks(user);
      if (document.activeElement !== githubInput) githubInput.value = state.username;
    }
    function renderFilters() {
      const counts = /* @__PURE__ */ new Map();
      for (const repo of state.repos) {
        const lang = repo.language || "Unknown";
        counts.set(lang, (counts.get(lang) || 0) + 1);
      }
      const langs = Array.from(counts.keys()).sort(
        (a, b) => counts.get(b) - counts.get(a) || a.localeCompare(b)
      );
      const make = (value, label, count) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `filter${state.filter === value ? " is-active" : ""}`;
        btn.dataset.lang = value;
        btn.setAttribute("aria-pressed", state.filter === value ? "true" : "false");
        btn.innerHTML = `${esc(label)}<span class="filter__count">${count}</span>`;
        return btn;
      };
      filtersEl.textContent = "";
      filtersEl.appendChild(make("all", "ALL", state.repos.length));
      for (const lang of langs) {
        filtersEl.appendChild(make(lang, String(lang).toUpperCase(), counts.get(lang)));
      }
    }
    function filteredRepos() {
      return state.repos.filter(
        (repo) => state.filter === "all" || (repo.language || "Unknown") === state.filter
      );
    }
    function updateMoreButton(total) {
      if (!moreWrap || !moreBtn) return;
      const shown = Math.min(state.visible, total);
      const remaining = Math.max(0, total - shown);
      if (!total || remaining <= 0) {
        moreWrap.hidden = true;
        moreBtn.setAttribute("aria-expanded", "true");
        return;
      }
      moreWrap.hidden = false;
      moreBtn.setAttribute("aria-expanded", "false");
      if (moreMeta) moreMeta.textContent = `${shown} OF ${total} SHOWN \xB7 ${remaining} MORE`;
      moreBtn.setAttribute("aria-label", `See more harvesters, ${remaining} remaining`);
    }
    function renderCards() {
      const list = filteredRepos();
      state.visible = Math.min(batchSize, list.length);
      empty.hidden = list.length > 0;
      grid.innerHTML = "";
      if (!list.length) {
        updateMoreButton(0);
        return;
      }
      grid.innerHTML = list.slice(0, state.visible).map((repo) => cardHTML(repo, state.repos.indexOf(repo))).join("");
      observeReveal2(grid);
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
          "beforeend",
          next.map((repo) => cardHTML(repo, state.repos.indexOf(repo))).join("")
        );
        observeReveal2(grid);
      }
      updateMoreButton(total);
      sfx2("tick");
    }
    const signature = (list) => list.map((r) => `${r.name}|${r.updated}|${r.liveUrl}|${r.stars}`).join(";");
    function applyRepos(repos, kind, extra = {}) {
      state.repos = repos;
      state.source = kind;
      if (state.filter !== "all" && !repos.some((repo) => (repo.language || "Unknown") === state.filter)) {
        state.filter = "all";
      }
      repos.forEach((repo, index) => {
        repo.rosterIndex = index;
      });
      state.homeRepos = pickHomeRepos(repos);
      engine2.setRepos(state.homeRepos, repos);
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
    async function sync(rawUser, { force = false, announce = false } = {}) {
      const clean = cleanUser(rawUser);
      if (!USER_RE.test(clean)) {
        lastError = "That callsign does not look like a GitHub username.";
        if (announce) toast2(lastError, "warn");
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
        lastError = "";
        applyRepos(repos, result.source === "live" ? "live" : "cache", {
          fetchedAt: result.fetchedAt,
          user: clean
        });
        if (result.source === "live") {
          toast2(
            `GITHUB SYNC COMPLETE \xB7 ${repos.length} HARVESTER${repos.length === 1 ? "" : "S"} UNLEASHED`,
            "success"
          );
          if (announce) sfx2("spice");
        } else if (announce) {
          toast2(`LOCAL CACHE LOADED \xB7 ${repos.length} HARVESTERS \xB7 @${clean}`, "info");
        }
        return true;
      } catch (error) {
        if (seq !== state.syncSeq) return false;
        lastError = error && error.message || "GitHub could not be reached.";
        if (!state.repos.length) {
          state.username = CONFIG.githubUsername;
          applyRepos(getFallbackRepos(), "archive", { archiveUser: CONFIG.githubUsername });
        } else {
          setSyncState("error", { error: lastError, count: state.repos.length, user: state.username });
        }
        updateSettingsHint();
        toast2(`${lastError} The archive holds the dunes.`, "danger");
        return false;
      }
    }
    $2("sync-btn").addEventListener("click", () => {
      audio2.unlock();
      sync(state.username, { force: true, announce: true });
    });
    archiveRefresh.addEventListener("click", () => {
      audio2.unlock();
      sync(state.username, { force: true, announce: true });
    });
    githubForm.addEventListener("submit", (event) => {
      event.preventDefault();
      audio2.unlock();
      const next = cleanUser(githubInput.value);
      if (!USER_RE.test(next)) {
        toast2("THAT CALLSIGN DOES NOT LOOK LIKE A GITHUB USERNAME.", "warn");
        githubInput.focus();
        return;
      }
      githubInput.blur();
      sync(next, { force: true, announce: true }).then((ok) => {
        if (ok) githubInput.value = state.username;
      });
    });
    filtersEl.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter");
      if (!btn) return;
      state.filter = btn.dataset.lang || "all";
      renderFilters();
      renderCards();
      sfx2("tick");
      const active = filtersEl.querySelector(".filter.is-active");
      if (active) active.focus({ preventScroll: true });
    });
    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        audio2.unlock();
        showMore();
      });
    }
    function findRepo(name) {
      return state.repos.find((repo) => repo.name === name) || null;
    }
    grid.addEventListener("mouseover", (event) => {
      const card = event.target.closest(".repo-card");
      if (card && card.dataset.repo) engine2.setHighlight(card.dataset.repo, 4200);
    });
    grid.addEventListener("focusin", (event) => {
      const card = event.target.closest(".repo-card");
      if (card && card.dataset.repo) engine2.setHighlight(card.dataset.repo, 5200);
    });
    grid.addEventListener("click", (event) => {
      const card = event.target.closest(".repo-card");
      if (!card) return;
      const name = card.dataset.repo;
      if (event.target.closest("[data-locate]")) {
        locate2(name);
        return;
      }
      if (event.target.closest("a")) return;
      const repo = findRepo(name);
      if (repo) {
        sfx2("tick");
        openDrawer(repo);
      }
    });
    grid.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const card = event.target.closest(".repo-card");
      if (!card || event.target !== card) return;
      event.preventDefault();
      const repo = findRepo(card.dataset.repo);
      if (repo) {
        sfx2("tick");
        openDrawer(repo);
      }
    });
    function fitDrawerTitle() {
      const el = d.title;
      const avail = el.clientWidth;
      if (!avail || !el.textContent) return;
      const previous = el.style.cssText;
      el.style.whiteSpace = "nowrap";
      el.style.fontSize = "100px";
      const width100 = el.scrollWidth || 1;
      el.style.cssText = previous;
      if (width100 <= avail) return;
      const ideal = Math.min(43.2, 100 * avail / width100);
      if (ideal >= 17) {
        el.style.fontSize = `${(Math.floor(ideal * 100) / 100).toFixed(2)}px`;
        el.style.whiteSpace = "nowrap";
      } else {
        el.style.fontSize = "17px";
        el.style.whiteSpace = "";
      }
    }
    function fillDrawer(repo) {
      const idx = state.repos.indexOf(repo);
      const color = repo.color || "#ff7a2f";
      const lang = repo.language || "Unknown";
      const score = yieldScore(repo);
      d.id.textContent = `HARVESTER H-${pad(idx + 1)} // ${String(lang).toUpperCase()}`;
      d.title.textContent = repo.name;
      d.title.style.cssText = "";
      fitDrawerTitle();
      d.desc.textContent = repo.description || "Undocumented manifest. The desert keeps its secrets.";
      d.link.href = repo.url || "#";
      const hasLive = Boolean(repo.liveUrl);
      d.live.hidden = !hasLive;
      if (hasLive) {
        d.live.href = repo.liveUrl;
        const play = repo.liveKind === "play";
        const verb = play ? "Play" : "Open";
        const labelEl = d.live.querySelector("[data-live-label]");
        if (labelEl) labelEl.textContent = play ? "Play live" : "Open live site";
        d.live.setAttribute("aria-label", `${verb} ${repo.name} live site`);
      }
      d.link.classList.toggle("btn--primary", !hasLive);
      d.link.classList.toggle("btn--ghost", hasLive);
      d.topics.textContent = "";
      const topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 6) : [];
      const topicList = topics.length ? topics : ["no topics filed"];
      for (const topic of topicList) {
        const chip = document.createElement("span");
        chip.className = "chip chip--tag";
        chip.textContent = topic;
        d.topics.appendChild(chip);
      }
      d.livery.setAttribute("fill", color);
      d.livery.setAttribute("fill-opacity", "0.36");
      d.liveryLabel.textContent = String(lang).toUpperCase().slice(0, 14);
      d.liveryLabel.setAttribute("fill", color);
      d.stars.textContent = String(Number(repo.stars) || 0);
      d.forks.textContent = String(Number(repo.forks) || 0);
      d.size.textContent = fmtSize(repo.size);
      d.updated.textContent = relativeTime(repo.updated);
      d.updated.title = repo.updated ? new Date(repo.updated).toUTCString() : "";
      d.language.textContent = lang;
      d.klass.textContent = crawlerClass(repo.size);
      d.yieldLabel.textContent = `${score}% EST. YIELD`;
      d.yieldFill.style.transition = "none";
      d.yieldFill.style.width = "0%";
      requestAnimationFrame(() => {
        d.yieldFill.style.transition = "";
        d.yieldFill.style.width = `${score}%`;
      });
      d.locate.dataset.repo = repo.name;
    }
    function openDrawer(repo, { keepFocus = false } = {}) {
      if (!repo) return;
      const wasOpen = drawer.classList.contains("is-open");
      state.drawerRepo = repo;
      fillDrawer(repo);
      if (!wasOpen) {
        drawerReturnFocus = document.activeElement;
        drawer.classList.add("is-open");
        drawer.setAttribute("aria-hidden", "false");
        updateBodyLock2();
      }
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
          if (drawer.classList.contains("is-open")) drawerCloseBtn.focus({ preventScroll: true });
        }, 60);
      }
    }
    function closeDrawer(restoreFocus = true) {
      if (!drawer.classList.contains("is-open")) return;
      window.clearTimeout(drawerFocusTimer);
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      state.drawerRepo = null;
      updateBodyLock2();
      if (restoreFocus && drawerReturnFocus && typeof drawerReturnFocus.focus === "function") {
        drawerReturnFocus.focus({ preventScroll: true });
      }
      if (restoreFocus) drawerReturnFocus = null;
    }
    drawerScrim.addEventListener("click", () => closeDrawer());
    window.addEventListener(
      "resize",
      () => {
        if (state.drawerRepo && drawer.classList.contains("is-open")) fitDrawerTitle();
      },
      { passive: true }
    );
    d.locate.addEventListener("click", () => {
      const name = d.locate.dataset.repo;
      closeDrawer(false);
      if (name) locate2(name);
    });
    function defaultSettingsHint() {
      return `Currently harvesting <b>@${esc(state.username)}</b>. Cached locally for 30 minutes.`;
    }
    function setSettingsHint(html, isError = false) {
      settingsHint.innerHTML = html;
      settingsHint.classList.toggle("is-error", Boolean(isError));
    }
    function updateSettingsHint() {
      if (!settingsModal2.classList.contains("is-open")) return;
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
      openModal2(settingsModal2);
    }
    settingsUsername.addEventListener("input", () => {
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
    settingsReset.addEventListener("click", () => {
      settingsUsername.value = CONFIG.githubUsername;
      setSettingsHint(`Set to <b>@${esc(CONFIG.githubUsername)}</b>. Press Sync harvesters to reload.`, false);
      settingsUsername.focus();
    });
    settingsForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      audio2.unlock();
      const next = cleanUser(settingsUsername.value);
      if (!USER_RE.test(next)) {
        setSettingsHint(
          "That callsign does not look like a GitHub username. Use letters, digits and hyphens.",
          true
        );
        settingsUsername.focus();
        return;
      }
      settingsUsername.value = next;
      setSettingsHint(`Contacting GitHub for <b>@${esc(next)}</b>\u2026`, false);
      const submit = settingsForm.querySelector('button[type="submit"]');
      if (submit) submit.disabled = true;
      const ok = await sync(next, { force: true, announce: true });
      if (submit) submit.disabled = false;
      if (ok) {
        setSettingsHint(`Now harvesting <b>@${esc(state.username)}</b>.`, false);
        closeModal2(settingsModal2);
      } else {
        updateSettingsHint();
      }
    });
    const boot = getFallbackRepos();
    applyRepos(boot, "archive", { archiveUser: CONFIG.githubUsername, user: state.username });
    fetchArchive(state.username).then((repos) => {
      if (repos && state.source === "archive" && signature(repos) !== signature(state.repos)) {
        applyRepos(repos, "archive", { archiveUser: state.username, user: state.username });
      }
    });
    sync(state.username, { force: false, announce: false });
    async function backgroundSync() {
      if (document.hidden) return;
      try {
        const result = await fetchRepos(state.username, { force: false });
        const repos = result.repos || [];
        if (repos.length && signature(repos) !== signature(state.repos)) {
          applyRepos(repos, "live", { fetchedAt: result.fetchedAt, user: state.username });
          toast2("NEW REPOSITORIES DETECTED \xB7 HARVESTERS UPDATED", "success");
        }
      } catch {
      }
    }
    window.setInterval(backgroundSync, Math.max(6e4, Number(CONFIG.repoCacheTTL) || 18e5));
    document.addEventListener("visibilitychange", () => {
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
      isDrawerOpen: () => drawer.classList.contains("is-open")
    };
  }

  // js/flares.js
  var REDUCED2 = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var POOLS = {
    prompt: [
      "> user: summon the sandworm",
      "> user: write me a spice harvester",
      "> user: make it feel alive",
      '> prompt: "a desert, but vast"',
      "> user: add more depth"
    ],
    reply: [
      "As a large language model, I cannot ride a sandworm.",
      "Certainly! Here is a thumper implementation:",
      "I hope this helps. Let me know if you need anything else!",
      "Great question. Let me think about the spice.",
      "I apologize for the confusion regarding the worm.",
      "Sure, I can make the dunes more realistic."
    ],
    code: [
      "const spice = await harvest(repo);",
      'worm.on("vibration", () => devour());',
      "for (const h of harvesters) h.crawl();",
      "if (thumper) return summon(worm);",
      "model.generate({ temperature: 0.7 });",
      "export default function Arrakis() {}"
    ],
    meta: [
      "tokens/s 84.2 \xB7 ctx 128k \xB7 temp 0.7",
      "loss 0.0213 \xB7 step 48,201",
      "embedding dim 4096 \xB7 heads 32",
      "inference 212ms \xB7 gpu 87%",
      "attention is all you need"
    ],
    think: [
      "<thinking>the spice must flow\u2026</thinking>",
      "<thinking>user wants depth, add haze</thinking>",
      "<thinking>is a worm a tool call?</thinking>"
    ],
    ban: [
      '"Thou shalt not make a machine in the likeness of a human mind."',
      "ERR 403 \xB7 THINKING MACHINES FORBIDDEN",
      "BUTLERIAN JIHAD \xB7 108 BG \xB7 SENTIENCE REVOKED",
      "MENTAT PROTOCOL OVERRIDES MODEL"
    ]
  };
  var KINDS = ["prompt", "reply", "reply", "code", "code", "meta", "think", "ban"];
  var BAN_STAMPS = ["BANNED \xB7 BUTLERIAN JIHAD", "NO THINKING MACHINES", "FORBIDDEN ON ARRAKIS", "ERASED BY THE JIHAD"];
  var pick2 = (a) => a[Math.random() * a.length | 0];
  var rand3 = (a, b) => a + Math.random() * (b - a);
  function initFlares(layer, { isDune = () => false } = {}) {
    if (!layer || REDUCED2) return { burst() {
    }, setEnabled() {
    } };
    let live = 0;
    let timer = 0;
    let enabled = true;
    function spawn(kind = pick2(KINDS), forceBan = false) {
      const max = window.innerWidth < 760 ? 3 : 6;
      if (!enabled || live >= max || document.hidden) return;
      const text = pick2(POOLS[kind]);
      const banned = forceBan || kind === "ban" || kind === "reply" || Math.random() < (isDune() ? 0.8 : 0.4);
      const type = Math.min(3.2, 0.9 + text.length * 0.045);
      const el = document.createElement("div");
      el.className = `flare flare--${kind}`;
      el.style.left = `${rand3(2, 78).toFixed(1)}%`;
      el.style.top = `${rand3(9, 88).toFixed(1)}%`;
      el.style.setProperty("--rot", `${rand3(-3, 3).toFixed(1)}deg`);
      el.style.setProperty("--n", String(text.length));
      el.style.setProperty("--type", `${type.toFixed(2)}s`);
      el.style.setProperty("--fs", `${rand3(10, 13).toFixed(1)}px`);
      const t = document.createElement("span");
      t.className = "flare__t";
      t.textContent = text;
      el.appendChild(t);
      layer.appendChild(el);
      live += 1;
      const hold = rand3(1.2, 2.6);
      if (banned) {
        window.setTimeout(() => {
          el.classList.add("is-banned");
          const stamp = document.createElement("span");
          stamp.className = "flare__stamp";
          stamp.textContent = `\u2715 ${pick2(BAN_STAMPS)}`;
          el.appendChild(stamp);
        }, (type + hold) * 1e3);
      }
      const life = (type + hold + (banned ? 2.4 : 1.2) + 1.4) * 1e3;
      window.setTimeout(() => {
        el.remove();
        live -= 1;
      }, life);
    }
    function loop() {
      spawn();
      timer = window.setTimeout(loop, rand3(1500, 3200) * (isDune() ? 0.7 : 1));
    }
    timer = window.setTimeout(loop, 1800);
    return {
      /* the "ghost in the machine": a rapid volley, all of it struck down */
      burst(n = 6) {
        for (let i = 0; i < n; i += 1) window.setTimeout(() => spawn(pick2(KINDS), true), i * 260);
      },
      setEnabled(on) {
        enabled = Boolean(on);
        layer.hidden = !enabled;
        if (!enabled) layer.textContent = "", live = 0;
      },
      stop() {
        window.clearTimeout(timer);
      }
    };
  }

  // js/ship.js
  var KEY = "arrakis:ship";
  var HULL = `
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
  var wormSwitch = (id, label, note) => `
  <div class="sh-row">
    <div class="sh-row__txt"><b>${label}</b><small>${note}</small></div>
    <button class="wsw" type="button" role="switch" aria-checked="false" aria-label="${label}" data-sw="${id}"><i class="wsw__body"></i><i class="wsw__head"></i></button>
  </div>`;
  var wormSlider = (id, label, note, min, max, val) => `
  <div class="sh-row sh-row--slider">
    <div class="sh-row__txt"><b>${label}</b><small>${note}</small></div>
    <input class="wsl" type="range" min="${min}" max="${max}" value="${val}" aria-label="${label}" data-sl="${id}" />
  </div>`;
  var hard = (act, label, icon, tone = "") => `
  <button class="wbtn ${tone}" type="button" data-hp="${act}"><svg class="icon"><use href="#${icon}"/></svg><span>${label}</span><i class="wbtn__teeth"></i></button>`;
  var MARKUP = `
<div class="modal__scrim" data-close-modal></div>
<div class="ship" role="dialog" aria-modal="true" aria-labelledby="ship-title">
  <div class="ship__hull">${HULL}</div>
  <div class="ship__deck">
    <button class="btn-icon modal__close ship__close" type="button" data-close-modal aria-label="Close the command deck"><svg class="icon"><use href="#i-close"/></svg></button>
    <p class="ship__eyebrow">HOUSE HARKONNEN \xB7 GIEDI PRIME FRIGATE</p>
    <h2 class="ship__title" id="ship-title">COMMAND DECK</h2>
    <p class="ship__lede">Every control of Arrakis, on one bridge. The worms are the switches. Be careful what you wake.</p>

    <div class="ship__grid">
      <section class="sh-card">
        <h3 class="sh-card__t"><span>01</span> SYSTEMS</h3>
        ${wormSwitch("night", "Nightfall", "Two moons over indigo dunes")}
        ${wormSwitch("dune", "Dune mode", "Interface melts, worms feast")}
        ${wormSwitch("sound", "Sound", "Master mute")}
        ${wormSwitch("flares", "Machine flares", "AI text the Jihad strikes out")}
        ${wormSwitch("depth", "Far dunes & haze", "Layered depth, parallax")}
        ${wormSwitch("raids", "Fremen raids", "Charges on harvesters")}
        ${wormSwitch("hunts", "Worm hunts", "Worms stalk crawlers")}
      </section>

      <section class="sh-card">
        <h3 class="sh-card__t"><span>02</span> LEVELS</h3>
        ${wormSlider("volume", "Volume", "Score and desert", 0, 100, 60)}
        ${wormSlider("wind", "Wind force", "Sand, smoke and dust", 0, 200, 100)}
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
          ${hard("thumper", "Plant thumper", "i-thumper")}
          ${hard("worm", "Call a worm", "i-worm")}
          ${hard("gust", "Stir a gust", "i-wind")}
          ${hard("raid", "Send a raid", "i-locate")}
          ${hard("hunt", "Start a hunt", "i-harvester")}
          ${hard("music", "Play / pause score", "i-play")}
          ${hard("sync", "Sync GitHub", "i-refresh")}
          ${hard("callsign", "Callsign", "i-github")}
          ${hard("manual", "Field manual", "i-book")}
          ${hard("fullscreen", "Fullscreen", "i-arrow-ur")}
        </div>
      </section>
    </div>

    <p class="ship__keys"><span>T</span> thumper <span>W</span> worm <span>G</span> gust <span>N</span> night <span>D</span> Dune <span>M</span> mute <span>C</span> this deck <span>?</span> manual</p>
  </div>
</div>`;
  function initShip(ctx) {
    var _a;
    const {
      root: root2,
      audio: audio2,
      engine: engine2,
      flares: flares2,
      toast: toast2,
      sfx: sfx2,
      smooth,
      theme,
      toggleTheme: toggleTheme2,
      isDune,
      setDuneMode: setDuneMode2,
      setArmed: setArmed2,
      summon: summon2,
      gust: gust2,
      openModal: openModal2,
      closeModal: closeModal2,
      manualModal: manualModal2,
      settingsModal: settingsModal2,
      sync
    } = ctx;
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch {
      saved = {};
    }
    const st = { flares: true, depth: true, raids: true, hunts: true, wind: 100, quality: "auto", ...saved };
    const persist = () => {
      try {
        localStorage.setItem(KEY, JSON.stringify(st));
      } catch {
      }
    };
    const modal = document.createElement("div");
    modal.className = "modal modal--ship";
    modal.id = "ship-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = MARKUP;
    document.body.appendChild(modal);
    const q = (sel) => modal.querySelector(sel);
    const sw = (id) => q(`[data-sw="${id}"]`);
    const setSw = (id, on) => {
      const b = sw(id);
      if (b) b.setAttribute("aria-checked", on ? "true" : "false");
    };
    const slider = (id) => q(`[data-sl="${id}"]`);
    const paintSlider = (el) => {
      el.style.setProperty("--v", `${(el.value - el.min) / (el.max - el.min) * 100}%`);
    };
    const applyOptions = () => {
      engine2.setOption("depth", st.depth);
      engine2.setOption("raids", st.raids);
      engine2.setOption("hunts", st.hunts);
      engine2.setOption("windScale", st.wind / 100);
      engine2.setOption("quality", st.quality === "auto" ? "auto" : Number(st.quality));
      flares2.setEnabled(st.flares);
    };
    applyOptions();
    const refresh = () => {
      const a = audio2.getState();
      setSw("night", theme() === "night");
      setSw("dune", isDune());
      setSw("sound", !a.muted);
      setSw("flares", st.flares);
      setSw("depth", st.depth);
      setSw("raids", st.raids);
      setSw("hunts", st.hunts);
      const vol = slider("volume");
      vol.value = Math.round(a.volume * 100);
      paintSlider(vol);
      const wind = slider("wind");
      wind.value = st.wind;
      paintSlider(wind);
      modal.querySelectorAll("[data-q]").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.q) === String(st.quality) ? "true" : "false"));
      const music = q('[data-hp="music"] span');
      if (music) music.textContent = a.playing ? "Pause score" : "Play score";
    };
    const open = () => {
      refresh();
      openModal2(modal);
    };
    const close = () => closeModal2(modal);
    const toTop = () => {
      if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: smooth });
    };
    (_a = document.getElementById("ship-open")) == null ? void 0 : _a.addEventListener("click", open);
    modal.addEventListener("click", (e) => {
      var _a2, _b, _c, _d;
      const s = e.target.closest("[data-sw]");
      if (s) {
        const id = s.dataset.sw;
        const on = s.getAttribute("aria-checked") !== "true";
        if (id === "night") {
          toggleTheme2();
        } else if (id === "dune") {
          setDuneMode2(on);
        } else if (id === "sound") {
          audio2.unlock();
          audio2.setMuted(!on);
        } else if (id === "flares") {
          st.flares = on;
          flares2.setEnabled(on);
        } else if (id === "depth") {
          st.depth = on;
          engine2.setOption("depth", on);
        } else if (id === "raids") {
          st.raids = on;
          engine2.setOption("raids", on);
        } else if (id === "hunts") {
          st.hunts = on;
          engine2.setOption("hunts", on);
        }
        persist();
        setSw(id, id === "night" ? theme() === "night" : on);
        return;
      }
      const qb = e.target.closest("[data-q]");
      if (qb) {
        st.quality = qb.dataset.q === "auto" ? "auto" : Number(qb.dataset.q);
        engine2.setOption("quality", st.quality);
        persist();
        refresh();
        return;
      }
      const go = e.target.closest("[data-go]");
      if (go) {
        close();
        (_a2 = document.getElementById(go.dataset.go)) == null ? void 0 : _a2.scrollIntoView({ behavior: smooth, block: "start" });
        return;
      }
      const hp = e.target.closest("[data-hp]");
      if (!hp) return;
      const act = hp.dataset.hp;
      if (act === "music") {
        audio2.unlock();
        audio2.toggle().then(refresh);
        return;
      }
      if (act === "manual") {
        openModal2(manualModal2);
        return;
      }
      if (act === "callsign") {
        openModal2(settingsModal2);
        return;
      }
      if (act === "sync") {
        sync();
        toast2("SYNCING THE ARCHIVE\u2026", "info");
        return;
      }
      if (act === "fullscreen") {
        if (document.fullscreenElement) (_b = document.exitFullscreen) == null ? void 0 : _b.call(document);
        else (_d = (_c = document.documentElement).requestFullscreen) == null ? void 0 : _d.call(_c).catch(() => toast2("Fullscreen was refused by the browser.", "warn"));
        return;
      }
      close();
      toTop();
      if (act === "thumper") setArmed2(true);
      else if (act === "worm") summon2();
      else if (act === "gust") gust2();
      else if (act === "raid") engine2.raid();
      else if (act === "hunt") engine2.callHunt();
    });
    modal.addEventListener("input", (e) => {
      const el = e.target.closest("[data-sl]");
      if (!el) return;
      paintSlider(el);
      if (el.dataset.sl === "volume") {
        audio2.unlock();
        audio2.setVolume(Number(el.value) / 100);
      } else if (el.dataset.sl === "wind") {
        st.wind = Number(el.value);
        engine2.setOption("windScale", st.wind / 100);
        persist();
      }
    });
    const live = () => {
      if (modal.classList.contains("is-open")) refresh();
    };
    audio2.addEventListener("change", live);
    new MutationObserver(live).observe(root2, { attributes: true, attributeFilter: ["data-theme", "class"] });
    return { open, close };
  }

  // js/app.js
  var $3 = (id) => document.getElementById(id);
  var root = document.documentElement;
  var REDUCED3 = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SMOOTH = REDUCED3 ? "auto" : "smooth";
  var STORE_THEME = "arrakis:theme";
  var pad2 = (n, len = 2) => String(Math.max(0, Math.floor(Number(n) || 0))).padStart(len, "0");
  var clamp4 = (v, min, max) => Math.min(max, Math.max(min, v));
  function storeSet2(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
    }
  }
  function crawlerClass2(kb) {
    if (kb < 1e3) return "SCOUT CLASS";
    if (kb < 12e3) return "CRAWLER CLASS";
    if (kb < 45e3) return "HEAVY CRAWLER";
    return "CITY-CLASS";
  }
  var nav = $3("nav");
  var cursorEl = $3("cursor");
  var tip = $3("repo-tip");
  var tipName = $3("repo-tip-name");
  var tipMeta = $3("repo-tip-meta");
  var armBanner = $3("arm-banner");
  var armCancel = $3("arm-cancel");
  var wormSign = $3("worm-sign");
  var wormSignText = $3("worm-sign-text");
  var toastsEl = $3("toasts");
  var themeToggle = $3("theme-toggle");
  var settingsOpen = $3("settings-open");
  var heroArm = $3("hero-arm");
  var menu = $3("mobile-menu");
  var menuOpen = $3("menu-open");
  var menuClose = $3("menu-close");
  var menuScrim = $3("menu-scrim");
  var settingsModal = $3("settings-modal");
  var manualModal = $3("manual-modal");
  var yearEl = $3("year");
  var duneToggle = $3("dune-toggle");
  var menuDune = $3("menu-dune");
  var duneExit = $3("dune-exit");
  var duneVeil = $3("dune-veil");
  var duneSaved = $3("dune-saved");
  var duneLost = $3("dune-lost");
  var duneScoreEl = $3("dune-score");
  var duneThumperBtn = $3("dune-thumper");
  var duneThumperLabel = $3("dune-thumper-label");
  var duneThumperCount = $3("dune-thumper-count");
  var themeVeil = $3("theme-veil");
  var duneLabels = document.querySelectorAll("[data-dune-label]");
  var stat = {
    spice: $3("stat-spice"),
    harvesters: $3("stat-harvesters"),
    worms: $3("stat-worms"),
    lured: $3("stat-lured"),
    thumpers: $3("stat-thumpers"),
    wind: $3("stat-wind"),
    coords: $3("stat-coords"),
    windFill: $3("wind-fill")
  };
  var audio = new AudioEngine();
  var consoleUI = null;
  var engine = null;
  var spiceField = null;
  var harvest = null;
  var currentTheme = root.dataset.theme === "night" ? "night" : "day";
  var duneMode = false;
  var duneVeilTimer = 0;
  var themeVeilTimer = 0;
  var themeReady = false;
  var heroArmLabel = null;
  var modalReturnFocus = null;
  var menuReturnFocus = null;
  var wormSignTimer = 0;
  var hoverRepo = null;
  var pointerPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  var cursor = { x: pointerPos.x, y: pointerPos.y, tx: pointerPos.x, ty: pointerPos.y, shown: false };
  var TOAST_KINDS = /* @__PURE__ */ new Set(["info", "success", "warn", "danger"]);
  function toast(message, kind = "info") {
    if (!toastsEl) return;
    const tone = TOAST_KINDS.has(kind) ? kind : "info";
    const el = document.createElement("div");
    el.className = `toast toast--${tone}`;
    el.setAttribute("role", tone === "danger" || tone === "warn" ? "alert" : "status");
    el.textContent = String(message);
    toastsEl.appendChild(el);
    while (toastsEl.children.length > 4) {
      const oldest = toastsEl.firstElementChild;
      if (oldest) oldest.remove();
      else break;
    }
    window.setTimeout(() => {
      if (!el.isConnected || el.classList.contains("is-out")) return;
      el.classList.add("is-out");
      window.setTimeout(() => el.remove(), 380);
    }, tone === "danger" ? 4600 : 3800);
  }
  function sfx(name) {
    if (audio.ctx) audio.sfx(name);
  }
  function overlayOpen() {
    return Boolean(document.querySelector(".modal.is-open, .repo-drawer.is-open, .mobile-menu.is-open"));
  }
  function updateBodyLock() {
    if (overlayOpen()) document.body.dataset.locked = "true";
    else delete document.body.dataset.locked;
  }
  function openModal(modal) {
    if (!modal) return;
    document.querySelectorAll(".modal.is-open").forEach((other) => {
      if (other !== modal) closeModal(other, false);
    });
    modalReturnFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    updateBodyLock();
    const focusTarget = modal.querySelector("[data-autofocus]") || modal.querySelector('input:not([type="hidden"])') || modal.querySelector("button");
    window.requestAnimationFrame(() => {
      if (modal.classList.contains("is-open") && focusTarget) focusTarget.focus({ preventScroll: true });
    });
  }
  function closeModal(modal, restore = true) {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    updateBodyLock();
    if (restore) {
      const back = modalReturnFocus;
      modalReturnFocus = null;
      if (back && typeof back.focus === "function" && document.contains(back)) {
        back.focus({ preventScroll: true });
      }
    }
  }
  var revealObserver = "IntersectionObserver" in window ? new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.06, rootMargin: "0px 0px -5% 0px" }
  ) : null;
  function observeReveal(rootNode = document) {
    const nodes = rootNode.matches && rootNode.matches(".reveal") ? [rootNode] : Array.from(rootNode.querySelectorAll(".reveal:not(.is-in)"));
    for (const node of nodes) {
      if (revealObserver) revealObserver.observe(node);
      else node.classList.add("is-in");
    }
  }
  var telemetry = $3("telemetry");
  var telemetryHead = $3("telemetry-head");
  if (telemetry && telemetryHead) {
    const setTelemetry = (open) => {
      telemetry.classList.toggle("is-open", open);
      telemetryHead.setAttribute("aria-expanded", open ? "true" : "false");
    };
    telemetryHead.addEventListener("click", () => setTelemetry(!telemetry.classList.contains("is-open")));
    telemetryHead.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        setTelemetry(!telemetry.classList.contains("is-open"));
      }
    });
    document.addEventListener("pointerdown", (event) => {
      if (!telemetry.contains(event.target)) setTelemetry(false);
    });
  }
  function sweepThemeVeil() {
    if (REDUCED3 || !themeVeil) return;
    window.clearTimeout(themeVeilTimer);
    themeVeil.classList.remove("is-shifting");
    void themeVeil.offsetWidth;
    themeVeil.classList.add("is-shifting");
    themeVeilTimer = window.setTimeout(() => themeVeil.classList.remove("is-shifting"), 2800);
  }
  function applyTheme(theme, { announce = false } = {}) {
    const next = theme === "night" ? "night" : "day";
    const changed = currentTheme !== next;
    currentTheme = next;
    root.dataset.theme = next;
    storeSet2(STORE_THEME, next);
    if (engine) engine.setTheme(next, { instant: !themeReady });
    const night = next === "night";
    themeToggle.setAttribute("aria-label", night ? "Switch to day mode" : "Switch to night mode");
    themeToggle.title = night ? "Day mode (N)" : "Night mode (N)";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", night ? "#0c0b17" : "#191108");
    if (announce && changed) {
      sweepThemeVeil();
      toast(
        night ? "NIGHTFALL \xB7 THE TWO MOONS RISE OVER ARRAKIS" : "DAYBREAK \xB7 THE SUN RETURNS TO THE DUNES",
        "info"
      );
      sfx("tick");
    }
  }
  function toggleTheme() {
    applyTheme(currentTheme === "night" ? "day" : "night", { announce: true });
  }
  function sweepDuneVeil() {
    if (REDUCED3 || !duneVeil) return;
    window.clearTimeout(duneVeilTimer);
    duneVeil.classList.remove("is-sweeping");
    void duneVeil.offsetWidth;
    duneVeil.classList.add("is-sweeping");
    duneVeilTimer = window.setTimeout(() => duneVeil.classList.remove("is-sweeping"), 1850);
  }
  function setDuneMode(on, { announce = true } = {}) {
    const next = Boolean(on);
    if (next === duneMode) return;
    if (next) {
      if (menu.classList.contains("is-open")) closeMenu(false);
      const openModalEl = document.querySelector(".modal.is-open");
      if (openModalEl) closeModal(openModalEl, false);
      if (harvest && harvest.isDrawerOpen()) harvest.closeDrawer(false);
      if (engine && engine.armed) engine.setArmed(false);
      if (hoverRepo) handleHover(null);
    }
    duneMode = next;
    root.classList.toggle("dune-mode", next);
    document.body.classList.toggle("dune-mode", next);
    if (next) document.body.dataset.locked = "true";
    else updateBodyLock();
    if (engine) engine.setDune(next);
    if (next) sweepDuneVeil();
    for (const btn of [duneToggle, menuDune]) {
      if (btn) btn.setAttribute("aria-pressed", next ? "true" : "false");
    }
    duneLabels.forEach((el) => {
      el.textContent = next ? "Exit Dune mode" : "Enter Dune mode";
    });
    if (duneToggle) duneToggle.title = next ? "Exit Dune mode (D)" : "Dune mode (D)";
    if (announce) {
      if (!next) toast("THE DESERT RECEDES \xB7 INTERFACE RESTORED", "info");
      sfx("tick");
    }
  }
  function toggleDune() {
    setDuneMode(!duneMode);
  }
  var statCache = {};
  function setStat(el, key, value) {
    if (!el || statCache[key] === value) return;
    statCache[key] = value;
    el.textContent = value;
  }
  function pulseScore(kind) {
    duneScoreEl.classList.remove("is-saved", "is-lost");
    void duneScoreEl.offsetWidth;
    duneScoreEl.classList.add(kind === "saved" ? "is-saved" : "is-lost");
  }
  function updateStats(s) {
    if (!s) return;
    setStat(stat.spice, "spice", pad2(s.spice, 4));
    setStat(stat.harvesters, "harvesters", pad2(s.harvesters, 2));
    setStat(stat.worms, "worms", pad2(s.worms, 2));
    setStat(stat.lured, "lured", String(s.lured || 0));
    setStat(stat.thumpers, "thumpers", `${s.thumpers}/${s.maxThumpers}`);
    if (duneThumperCount) setStat(duneThumperCount, "duneThumpers", `${s.thumpers}/${s.maxThumpers}`);
    setStat(stat.wind, "wind", String(s.wind));
    if (duneSaved && statCache.saved !== s.saved) {
      if (statCache.saved !== void 0 && duneScoreEl) pulseScore("saved");
      setStat(duneSaved, "saved", pad2(s.saved || 0, 2));
    }
    if (duneLost && statCache.lost !== s.lost) {
      if (statCache.lost !== void 0 && duneScoreEl) pulseScore("lost");
      setStat(duneLost, "lost", pad2(s.lost || 0, 2));
    }
    const windPct = clamp4(Math.round(Number(s.wind) / 70 * 100), 6, 100);
    if (statCache.windPct !== windPct) {
      statCache.windPct = windPct;
      if (stat.windFill) stat.windFill.style.width = `${windPct}%`;
    }
    const cx = pad2(clamp4(Number(s.x) || 0, 0, 9999), 4);
    const cy = pad2(clamp4(Number(s.y) || 0, 0, 9999), 4);
    setStat(stat.coords, "coords", `X:${cx} Y:${cy}`);
  }
  function showWormSign(text) {
    wormSignText.textContent = text || "WORM SIGN";
    wormSign.classList.add("is-on");
    wormSign.setAttribute("aria-hidden", "false");
    window.clearTimeout(wormSignTimer);
    wormSignTimer = window.setTimeout(() => {
      wormSign.classList.remove("is-on");
      wormSign.setAttribute("aria-hidden", "true");
    }, 2100);
  }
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
    tip.style.transform = "none";
  }
  function handleHover(repo) {
    hoverRepo = repo || null;
    const on = Boolean(repo);
    tip.classList.toggle("is-on", on);
    tip.setAttribute("aria-hidden", on ? "false" : "true");
    cursorEl.classList.toggle("is-hover", on);
    if (repo) {
      const list = engine && engine.repos || [];
      const idx = Number.isInteger(repo.rosterIndex) ? repo.rosterIndex : list.findIndex((item) => item.name === repo.name);
      tipName.textContent = repo.name;
      tipMeta.textContent = `H-${pad2(idx + 1)} \xB7 ${String(repo.language || "UNKNOWN").toUpperCase()} \xB7 \u2605 ${Number(repo.stars) || 0} \xB7 ${crawlerClass2(repo.size || 0)}`;
      placeTip();
    }
  }
  function handleSelectRepo(repo) {
    sfx("tick");
    if (harvest) harvest.openDrawer(repo);
  }
  function handleModeChange(armed) {
    const on = Boolean(armed);
    armBanner.classList.toggle("is-armed", on);
    cursorEl.classList.toggle("is-armed", on);
    heroArm.classList.toggle("is-armed", on);
    heroArm.setAttribute("aria-pressed", on ? "true" : "false");
    if (duneThumperBtn) {
      duneThumperBtn.classList.toggle("is-armed", on);
      duneThumperBtn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    if (duneThumperLabel) duneThumperLabel.textContent = on ? "Click the sand" : "Plant thumper";
    if (heroArmLabel) heroArmLabel.textContent = on ? "Armed \xB7 click the dunes" : "Plant a thumper";
  }
  function handleDig(on) {
    cursorEl.classList.toggle("is-digging", Boolean(on));
    const label = cursorEl.querySelector(".cursor__label");
    if (label) label.textContent = on ? "DIGGING" : "PLANT";
  }
  function setArmed(armed, { quiet = false } = {}) {
    if (!engine) return;
    const next = Boolean(armed);
    if (next && window.scrollY > engine.h * 0.9) {
      window.scrollTo({ top: 0, behavior: SMOOTH });
    }
    engine.setArmed(next);
    if (!quiet) {
      toast(next ? "THUMPER ARMED \xB7 CLICK THE DUNES TO PLANT" : "THUMPER DISARMED", next ? "warn" : "info");
      sfx("tick");
    }
  }
  function toggleArm() {
    setArmed(!engine.armed);
  }
  var flares = initFlares(document.getElementById("ai-flares"), { isDune: () => duneMode });
  function summon() {
    if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: SMOOTH });
    engine.summonWorm();
  }
  function gust() {
    if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: SMOOTH });
    engine.gust();
  }
  function locate(name) {
    if (!name || !engine) return;
    let repo = (engine.repos || []).find((item) => item.name === name);
    if (!repo && engine.roster) repo = engine.roster.find((item) => item.name === name);
    if (!repo && harvest) repo = harvest.findRepo(name);
    if (!repo) return;
    if (!engine.repos.some((item) => item.name === name)) {
      if (typeof engine.addHarvester === "function") engine.addHarvester(repo);
    }
    window.scrollTo({ top: 0, behavior: SMOOTH });
    engine.setHighlight(name, 6500);
    sfx("tick");
    toast(`HARVESTER ${String(name).toUpperCase()} PINGED \xB7 FOLLOW THE BEACON`, "info");
  }
  async function exploreAudio() {
    const wasPlaying = audio.playing;
    await consoleUI.togglePlay();
    if (!wasPlaying && audio.playing) {
      const ostMode = audio.mode === "ost" && audio.loadedOst;
      const title = ostMode ? audio.ostTitle || CONFIG.music.title : CONFIG.music.generatedTitle;
      toast(`SOUND ON \xB7 ${String(title).toUpperCase()}`, "info");
    }
  }
  function openMenu() {
    menuReturnFocus = document.activeElement;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    menuOpen.setAttribute("aria-expanded", "true");
    updateBodyLock();
    window.requestAnimationFrame(() => menuClose.focus({ preventScroll: true }));
  }
  function closeMenu(restore = true) {
    if (!menu.classList.contains("is-open")) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    menuOpen.setAttribute("aria-expanded", "false");
    updateBodyLock();
    if (restore) {
      const back = menuReturnFocus;
      menuReturnFocus = null;
      if (back && typeof back.focus === "function" && document.contains(back)) {
        back.focus({ preventScroll: true });
      }
    }
  }
  var SECTION_IDS = ["desert", "harvest", "explore", "transmission"];
  var navLinks = new Map(
    SECTION_IDS.map((id) => [id, document.querySelector(`.nav__link[data-nav="${id}"]`)])
  );
  var scrollTick = false;
  function runScroll() {
    scrollTick = false;
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
    let active = "desert";
    const probe = window.innerHeight * 0.36;
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= probe) active = id;
    }
    if (Math.ceil(window.innerHeight + window.scrollY) >= root.scrollHeight - 2) {
      active = "transmission";
    }
    navLinks.forEach((link, id) => {
      if (!link) return;
      const on = id === active;
      link.classList.toggle("is-active", on);
      if (on) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function onScroll() {
    if (scrollTick) return;
    scrollTick = true;
    window.requestAnimationFrame(runScroll);
  }
  window.addEventListener(
    "pointermove",
    (event) => {
      pointerPos.x = event.clientX;
      pointerPos.y = event.clientY;
      cursor.tx = event.clientX;
      cursor.ty = event.clientY;
      if (!cursor.shown && event.pointerType !== "touch") {
        cursor.shown = true;
        cursor.x = event.clientX;
        cursor.y = event.clientY;
        cursorEl.classList.add("is-on");
      }
      if (hoverRepo) placeTip();
    },
    { passive: true }
  );
  document.addEventListener("mouseout", (event) => {
    if (!event.relatedTarget) {
      cursor.shown = false;
      cursorEl.classList.remove("is-on");
    }
  });
  window.addEventListener("blur", () => {
    cursor.shown = false;
    cursorEl.classList.remove("is-on");
  });
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function activeOverlayContainer() {
    const modal = document.querySelector(".modal.is-open .modal__panel");
    if (modal) return modal;
    if (harvest && harvest.isDrawerOpen()) return document.querySelector(".repo-drawer__panel");
    if (menu.classList.contains("is-open")) return menu.querySelector(".mobile-menu__panel");
    return null;
  }
  function isTyping(target) {
    if (!target || !target.tagName) return false;
    const tag = target.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
  }
  window.addEventListener("keydown", (event) => {
    var _a;
    if (event.key === "Tab") {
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
    if (event.key === "Escape") {
      const openModalEl = document.querySelector(".modal.is-open");
      if (openModalEl) {
        event.preventDefault();
        closeModal(openModalEl);
        return;
      }
      if (menu.classList.contains("is-open")) {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (harvest && harvest.isDrawerOpen()) {
        event.preventDefault();
        harvest.closeDrawer();
        return;
      }
      if (duneMode) {
        event.preventDefault();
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
    if (key === " " || event.code === "Space") {
      if (event.target.closest && event.target.closest('a, button, input, select, textarea, [role="button"], .repo-card, [contenteditable="true"]')) {
        return;
      }
      event.preventDefault();
      consoleUI.togglePlay();
      return;
    }
    if (key === "?") {
      event.preventDefault();
      const openModalEl = document.querySelector(".modal.is-open");
      if (openModalEl === manualModal) closeModal(manualModal);
      else if (!openModalEl) openModal(manualModal);
      return;
    }
    switch (key.toLowerCase()) {
      case "c":
        event.preventDefault();
        (_a = document.getElementById("ship-open")) == null ? void 0 : _a.click();
        break;
      case "t":
        event.preventDefault();
        toggleArm();
        break;
      case "w":
        event.preventDefault();
        summon();
        break;
      case "g":
        event.preventDefault();
        gust();
        break;
      case "n":
        event.preventDefault();
        toggleTheme();
        break;
      case "d":
        event.preventDefault();
        toggleDune();
        break;
      case "m":
        event.preventDefault();
        audio.unlock();
        audio.toggleMute();
        toast(audio.muted ? "SOUND MUTED" : "SOUND RESTORED", "info");
        break;
      default:
        break;
    }
  });
  document.addEventListener("click", (event) => {
    const duneBtn = event.target.closest("[data-dune-toggle], #dune-exit");
    if (duneBtn) {
      event.preventDefault();
      if (duneBtn.id === "dune-exit") setDuneMode(false);
      else toggleDune();
      return;
    }
    if (event.target.closest("#dune-thumper")) {
      toggleArm();
      return;
    }
    if (event.target.closest("#dune-worm")) {
      summon();
      return;
    }
    if (event.target.closest("#dune-gust")) {
      gust();
      return;
    }
    const modalClose = event.target.closest("[data-close-modal]");
    if (modalClose) {
      closeModal(modalClose.closest(".modal"));
      return;
    }
    if (event.target.closest("[data-close-drawer]")) {
      if (harvest) harvest.closeDrawer();
      return;
    }
    const footerBtn = event.target.closest("[data-footer-action]");
    if (footerBtn) {
      const action = footerBtn.dataset.footerAction;
      if (action === "manual") openModal(manualModal);
      else if (action === "settings" && harvest) harvest.openSettings();
      else if (action === "top") {
        window.scrollTo({ top: 0, behavior: SMOOTH });
        sfx("tick");
      }
      return;
    }
    const exploreBtn = event.target.closest("[data-action]");
    if (exploreBtn) {
      const action = exploreBtn.dataset.action;
      if (action === "gust") gust();
      else if (action === "arm") setArmed(true);
      else if (action === "summon") summon();
      else if (action === "theme") toggleTheme();
      else if (action === "harvest") $3("harvest").scrollIntoView({ behavior: SMOOTH, block: "start" });
      else if (action === "audio") exploreAudio();
      else if (action === "sync" && harvest) harvest.sync(harvest.getUsername(), { force: true, announce: true });
      else if (action === "manual") openModal(manualModal);
      else if (action === "dune") {
        if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: SMOOTH });
        setDuneMode(true);
      } else if (action === "raid") {
        if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: SMOOTH });
        engine.raid();
      } else if (action === "hunt") {
        if (window.scrollY > 24) window.scrollTo({ top: 0, behavior: SMOOTH });
        engine.callHunt();
      } else if (action === "machine") flares.burst(7);
      return;
    }
    if (event.target.closest("[data-menu-link]")) closeMenu(false);
  });
  var lastFrame = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, Math.max(1e-3, (now - lastFrame) / 1e3));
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
  themeToggle.addEventListener("click", toggleTheme);
  heroArm.addEventListener("click", toggleArm);
  armCancel.addEventListener("click", () => {
    if (engine && engine.armed) setArmed(false);
  });
  settingsOpen.addEventListener("click", () => {
    if (harvest) harvest.openSettings();
  });
  menuOpen.addEventListener("click", () => {
    if (menu.classList.contains("is-open")) closeMenu();
    else openMenu();
  });
  menuClose.addEventListener("click", () => closeMenu());
  menuScrim.addEventListener("click", () => closeMenu());
  $3("menu-arm").addEventListener("click", () => {
    closeMenu(false);
    window.requestAnimationFrame(() => setArmed(true));
  });
  $3("menu-theme").addEventListener("click", () => {
    closeMenu(false);
    toggleTheme();
  });
  $3("menu-manual").addEventListener("click", () => {
    closeMenu(false);
    openModal(manualModal);
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  consoleUI = initConsole(audio, { toast });
  engine = new DesertEngine($3("desert-canvas"), {
    audio,
    onSelectRepo: handleSelectRepo,
    onToast: toast,
    onStats: updateStats,
    onHover: handleHover,
    onModeChange: handleModeChange,
    onWormSign: showWormSign,
    onDig: handleDig
  });
  spiceField = new SpiceField($3("spice-canvas"), { engine });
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
    observeReveal
  });
  function init() {
    yearEl.textContent = String((/* @__PURE__ */ new Date()).getFullYear());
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
      setArmed,
      summon,
      gust,
      openModal,
      closeModal,
      manualModal,
      settingsModal,
      sync: () => harvest && harvest.sync(harvest.getUsername(), { force: true, announce: true })
    });
    if (CONFIG.siteUrl) {
      const base = CONFIG.siteUrl.replace(/\/?$/, "/");
      const ogImage = document.querySelector('meta[property="og:image"]');
      if (ogImage) ogImage.setAttribute("content", new URL("assets/screenshots/hero-day.png", base).href);
      let ogUrl = document.querySelector('meta[property="og:url"]');
      if (!ogUrl) {
        ogUrl = document.createElement("meta");
        ogUrl.setAttribute("property", "og:url");
        document.head.appendChild(ogUrl);
      }
      ogUrl.setAttribute("content", base);
    }
    heroArm.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-thumper"></use></svg><span class="btn__label">Plant a thumper</span>';
    heroArmLabel = heroArm.querySelector(".btn__label");
    heroArm.setAttribute("aria-pressed", "false");
    applyTheme(currentTheme, { announce: false });
    themeReady = true;
    observeReveal(document);
    runScroll();
    window.requestAnimationFrame(frame);
  }
  init();
})();
