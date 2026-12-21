/* ============================================================
   ARRAKIS — living desert engine
   Canvas 2D · sand grains · dune light · spice · harvesters
   Shai-Hulud · thumpers · wind · day/night palette
   ============================================================ */

import { CONFIG } from './config.js';

const TAU = Math.PI * 2;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[(Math.random() * list.length) | 0];
const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
const angleDiff = (a, b) => {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
};
const rgba = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const rgbShadow = (p) => p.shadow;

const DAY = {
  skyTop: [246, 229, 194],
  skyBot: [206, 165, 108],
  duneLight: [252, 238, 203],
  duneMid: [224, 193, 143],
  duneDark: [166, 123, 74],
  grain: [
    [252, 239, 208],
    [235, 210, 165],
    [201, 166, 115],
    [151, 113, 69],
  ],
  shadow: [84, 55, 28],
  accent: [255, 115, 38],
  accentSoft: [255, 176, 102],
  ink: [36, 23, 12],
  glow: [255, 196, 118],
  moon: [255, 247, 222],
  haze: [255, 228, 178],
};

const NIGHT = {
  skyTop: [16, 20, 44],
  skyBot: [62, 52, 86],
  duneLight: [170, 156, 196],
  duneMid: [102, 92, 134],
  duneDark: [48, 42, 74],
  grain: [
    [186, 168, 204],
    [144, 128, 174],
    [98, 86, 128],
    [62, 54, 92],
  ],
  shadow: [10, 9, 24],
  accent: [255, 133, 63],
  accentSoft: [255, 186, 120],
  ink: [235, 221, 198],
  glow: [255, 154, 86],
  moon: [206, 220, 255],
  haze: [112, 136, 204],
};

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function mix(a, b, t) {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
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

/* first-person terrain: real dune heights shared by the ground pass and the billboards */
const dunesH = (x, y) =>
  46 * (0.6 * Math.sin(x * 0.0062 + 1.3 * Math.sin(y * 0.0051)) + 0.4 * Math.sin(y * 0.0093 - x * 0.0031)) +
  7 * Math.sin((x + y) * 0.021);
const FPV_Z = (() => {
  const a = [];
  let z = 10;
  while (z < 2800) {
    a.push(z);
    z += 2 + z * 0.022;
  }
  return Float32Array.from(a);
})();
const FPV_SNAP = 6;

export class DesertEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.onSelectRepo = options.onSelectRepo || (() => {});
    this.onToast = options.onToast || (() => {});
    this.onStats = options.onStats || (() => {});
    this.onHover = options.onHover || (() => {});
    this.onModeChange = options.onModeChange || (() => {});
    this.onWormSign = options.onWormSign || (() => {});
    this.onDig = options.onDig || (() => {});
    this.onWarn = options.onWarn || (() => {});
    this.rhythm = { dist: 0, ang: null, last: 0, warned: false, lureUntil: 0, x: 0, y: 0 };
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
    this.cam = { mode: 'top', rx: 0, rz: 0, s: 1, fx: 0, fy: 0, str: '', inv: null, org: '', ready: false };
    this.raidTimer = 12;
    this.grooves = [];
    this.game = null;
    this.stormK = 0;
    this.onGame = options.onGame || (() => {});
    this.onGameEnd = options.onGameEnd || (() => {});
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
      moved: 0,
    };
    this.armed = false;
    this.hoverRepo = null;
    this.highlight = { name: '', until: 0 };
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
    this.opts = { depth: true, raids: true, hunts: true, windScale: 1, wormSpeed: 1, harvSpeed: 1, grooves: true, shake: true, accent: null, tone: null };
    this.qualityLock = false;
    this.quality = 0; // 0 = full, 1 = trimmed, 2 = light (auto-tuned from frame rate)
    this._perfFrames = 0;
    this._perfTime = 0;
    this._perfGrace = 2;
    this._hiddenAccum = 0;
    this._gradKey = '';
    this._skyKey = '';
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
      this._draw(); // repaint at once so a resized (cleared) canvas never shows a blank frame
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
    window.addEventListener('resize', this._onResize, { passive: true });
    document.addEventListener('visibilitychange', this._onVisibility);

    window.addEventListener(
      'pointermove',
      (e) => {
        const p = this.pointer;
        const dx = this._camPt(e).x - p.x;
        const dy = this._camPt(e).y - p.y;
        p.moved = Math.hypot(dx, dy);
        if (p.inside) {
          p.speed = Math.min(90, p.speed * 0.72 + p.moved * 0.9);
          this._stir(this._camPt(e).x, this._camPt(e).y, dx, dy);
          if (this.opts.grooves) this._addGroove(this._camPt(e).x, this._camPt(e).y);
          this._trackRhythm(this._camPt(e).x, this._camPt(e).y, dx, dy);
          const c = this._pitCand;
          if (c && !this.pit && Math.hypot(this._camPt(e).x - c.x, this._camPt(e).y - c.y) > 36) this._pitCand = null;
        } else {
          p.speed = 0;
        }
        p.x = this._camPt(e).x;
        p.y = this._camPt(e).y;
        p.inside = true;
        this.tooltipCooldown = 0.05;
      },
      { passive: true }
    );

    window.addEventListener('pointerdown', (e) => {
      const p = this.pointer;
      p.downX = this._camPt(e).x;
      p.downY = this._camPt(e).y;
      p.moved = 0;
      p.inside = true;
      p.x = this._camPt(e).x;
      p.y = this._camPt(e).y;
      if (this.audio) this.audio.unlock();
      this._pitCand = null;
      if ((e.button === undefined || e.button === 0) && !this.armed && this.sceneVisible) {
        const t = e.target;
        const onUi =
          t &&
          t.closest &&
          t.closest(
            'a,button,input,select,textarea,label,[role="button"],.repo-card,.modal,.repo-drawer,.nav,.audio-dock,.arm-banner,.mobile-menu,.dune-exit,.dune-tools,.telemetry'
          );
        if (!onUi && !this.game) this._pitCand = { x: this._camPt(e).x, y: this._camPt(e).y, t0: performance.now() };
      }
    });

    window.addEventListener(
      'pointerup',
      (e) => {
        if (e.button !== undefined && e.button > 0) return;
        this._pitCand = null;
        if (this.pit) {
          this._releasePit(true);
          return;
        }
        const moved = Math.hypot(this._camPt(e).x - this.pointer.downX, this._camPt(e).y - this.pointer.downY);
        if (moved > 16) return;
        if (performance.now() - this._pitDug < 250) return;
        const target = e.target;
        if (
          target &&
          target.closest &&
          target.closest(
            'a,button,input,select,textarea,label,[role="button"],.repo-card,.modal,.repo-drawer,.nav,.audio-dock,.arm-banner,.mobile-menu,.dune-exit'
          )
        ) {
          return;
        }

        if (this.game) {
          const g = this.game;
          if (!g.over && (e.pointerType !== 'touch' || g.armed)) this.gamePlant(this._camPt(e).x, this._camPt(e).y);
          return;
        }

        // Thumpers are only ever planted by the player: armed first, then one click.
        if (this.armed) {
          if (!this.duneActive && window.scrollY > this.h * 0.9) {
            this.onToast('Return to the desert to plant a thumper.', 'warn');
            return;
          }
          this.placeThumper(this._camPt(e).x, this._camPt(e).y);
          return;
        }

        if (window.scrollY < this.h * 0.85) {
          const hit = this._hitHarvester(this._camPt(e).x, this._camPt(e).y);
          if (hit) this.onSelectRepo(hit.repo);
        }
      },
      { passive: true }
    );

    window.addEventListener('pointerleave', () => {
      this.pointer.inside = false;
    });

    // survival game input: keyboard steering (captured before the site's own shortcuts) and touch steering
    const gameKey = (down) => (e) => {
      if (!this.game || this.game.over) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (t && t.closest && t.closest('input,textarea,select,[contenteditable="true"]')) return;
      if (this.gameKey(e, down)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    };
    window.addEventListener('keydown', gameKey(true), true);
    window.addEventListener('keyup', gameKey(false), true);
    const steer = (e) => {
      const g = this.game;
      if (!g || g.over || e.pointerType !== 'touch') return;
      const t = e.target;
      if (t && t.closest && t.closest('a,button,input,.dune-exit,.game-hud,.game-over')) return;
      if (g.armed) return;
      g.steer = { x: this._camPt(e).x, y: this._camPt(e).y };
    };
    window.addEventListener('pointerdown', steer, { passive: true });
    window.addEventListener('pointermove', (e) => { if (this.game && this.game.steer) steer(e); }, { passive: true });
    const unsteer = () => { if (this.game) this.game.steer = null; };
    window.addEventListener('pointerup', unsteer, { passive: true });
    window.addEventListener('pointercancel', unsteer, { passive: true });
    window.addEventListener('pointercancel', () => {
      this._pitCand = null;
      if (this.pit) this._releasePit(false);
    });
    window.addEventListener('blur', () => {
      this._pitCand = null;
      if (this.pit) this._releasePit(false);
    });

    window.addEventListener(
      'scroll',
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
    const caps = mobile ? [1.25, 1.1, 1.0] : [1.35, 1.15, 1.0];
    this.dpr = Math.min(window.devicePixelRatio || 1, caps[this.quality] || 1);
    this.canvas.width = Math.floor(this.w * this.dpr);
    this.canvas.height = Math.floor(this.h * this.dpr);
    this.canvas.style.width = `${this.w}px`;
    this.canvas.style.height = `${this.h}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.sceneVisible = this.duneActive || window.scrollY < this.h * 0.82;

    // the landscape is fixed: same seed every time, rebuilt only if the window size really changed
    const lk = `${this.w}x${this.h}`;
    if (this._landKey !== lk) {
      this._landKey = lk;
      this._buildWall();
      this._buildRocks();
    }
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

  /* ------------------------------------------------------------
     rock outcroppings, cliffs and the Harkonnen settlement under the Shield Wall
     ------------------------------------------------------------ */

  _seeded(seed) {
    let s = seed * 9301 + 49297;
    const next = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    const f = (a, b) => a + next() * (b - a);
    f.next = next;
    return f;
  }

  _buildRocks() {
    const rand = this._seeded(7);
    const rocks = [];
    const circles = [];
    const seedBoulder = (rx, ry, hgt) => {
      const n = 9;
      const base = [];
      const top = [];
      for (let i = 0; i < n; i += 1) {
        const a = (i / n) * TAU + rand(-0.12, 0.12);
        const k = rand(0.78, 1.22);
        base.push([Math.cos(a) * rx * k, Math.sin(a) * ry * k, a]);
      }
      for (let i = 0; i < n; i += 1) {
        const b = base[i];
        top.push([b[0] * 0.66 + rand(-3, 3), b[1] * 0.66 - hgt + rand(-3, 3)]);
      }
      return { base, top, hgt, cracks: [(rand.next() * n) | 0, (rand.next() * n) | 0] };
    };
    const reserve = this.wall.w + 60;
    const spots = [];
    const tryPlace = (minGap) => {
      for (let n = 0; n < 40; n += 1) {
        const x = rand(this.w * 0.05, this.w - reserve);
        const y = rand(this.h * 0.22, this.h * 0.93);
        // keep the hero headline area (upper left) free of big rocks
        if (this.w > 760 && ((y < this.h * 0.56 && x < this.w * 0.88) || (x < this.w * 0.52 && y < this.h * 0.95))) continue;
        if (spots.every((s) => dist(s.x, s.y, x, y) > minGap)) {
          spots.push({ x, y });
          return { x, y };
        }
      }
      return null;
    };
    const small = this.w < 760 ? 0.6 : 1;
    // long cliffs: a chain of tall slabs along a ridge line
    for (let c = 0; c < 3; c += 1) {
      const at = tryPlace(260);
      if (!at) continue;
      const ang = rand(-0.5, 0.5);
      const boulders = [];
      const len = (3 + ((rand.next() * 3) | 0));
      for (let i = 0; i < len; i += 1) {
        const t = (i - len / 2) * 38 * small;
        boulders.push({
          ox: Math.cos(ang) * t + rand(-6, 6),
          oy: Math.sin(ang) * t + rand(-8, 8),
          b: seedBoulder(rand(20, 34) * small, rand(11, 18) * small, rand(40, 72) * small),
        });
        circles.push({ x: at.x + Math.cos(ang) * t, y: at.y + Math.sin(ang) * t, r: 28 * small });
      }
      rocks.push({ x: at.x, y: at.y, boulders, cliff: true, pebbles: Array.from({ length: 9 }, () => ({ x: rand(-70, 80) * small, y: rand(-10, 26) * small, s: rand(1.2, 3.2) })) });
    }
    // scattered outcroppings
    for (let c = 0; c < 6; c += 1) {
      const at = tryPlace(170);
      if (!at) continue;
      const boulders = [];
      const cnt = 2 + ((rand.next() * 3) | 0);
      for (let i = 0; i < cnt; i += 1) {
        boulders.push({
          ox: rand(-26, 26) * small,
          oy: rand(-12, 14) * small,
          b: seedBoulder(rand(11, 22) * small, rand(7, 12) * small, rand(16, 34) * small),
        });
      }
      rocks.push({ x: at.x, y: at.y, boulders, cliff: false, pebbles: Array.from({ length: 6 }, () => ({ x: rand(-40, 46) * small, y: rand(-6, 24) * small, s: rand(1, 2.6) })) });
      circles.push({ x: at.x, y: at.y, r: 34 * small });
    }
    rocks.sort((a, b) => a.y - b.y);
    this.rocks = rocks;
    this.rockCircles = circles;
  }

  _drawRocks(ctx) {
    if (!this.rocks) return;
    // rocks never move, so they are painted once per size / time-of-day and then blitted
    const key = `${this.w}x${this.h}:${Math.round(this.nightT * 14)}:${this.pal.duneLight.join(',')}`;
    if (this._rockKey !== key) {
      this._rockKey = key;
      const c = this._rockCanvas || (this._rockCanvas = document.createElement('canvas'));
      const s = Math.min(this.dpr, 1.25);
      c.width = Math.ceil(this.w * s);
      c.height = Math.ceil(this.h * s);
      const g = c.getContext('2d');
      g.setTransform(s, 0, 0, s, 0, 0);
      g.clearRect(0, 0, this.w, this.h);
      this._renderRocks(g);
    }
    ctx.drawImage(this._rockCanvas, 0, 0, this.w, this.h);
  }

  _renderRocks(g) {
    const p = this.pal;
    const night = this.nightT;
    const dark = mix(mix([62, 46, 36], [24, 21, 34], night), p.shadow, 0.3);
    const mid = mix(mix([124, 94, 68], [58, 54, 80], night), p.duneMid, 0.2);
    const light = mix(mix([196, 156, 112], [104, 98, 134], night), p.duneLight, 0.25);
    const Lx = -0.72;
    const Ly = -0.69;
    for (const r of this.rocks) {
      // soft ground shadow: a long penumbra then a tighter, darker core
      for (const bl of r.boulders) {
        const { base, hgt } = bl.b;
        for (let pass = 0; pass < 2; pass += 1) {
          const k = pass === 0 ? 1.28 : 1.0;
          g.fillStyle = rgba(p.shadow, pass === 0 ? 0.13 : 0.24);
          g.beginPath();
          base.forEach((pt, i) => {
            const x = r.x + bl.ox + pt[0] * k + hgt * 1.15 * (pass === 0 ? 1.15 : 1);
            const y = r.y + bl.oy + pt[1] * k + hgt * 0.62;
            if (i === 0) g.moveTo(x, y);
            else g.lineTo(x, y);
          });
          g.closePath();
          g.fill();
        }
        // contact darkening where rock meets sand
        const ao = g.createRadialGradient(r.x + bl.ox, r.y + bl.oy + 3, 2, r.x + bl.ox, r.y + bl.oy + 3, Math.max(base[0][0], 12) * 1.7);
        ao.addColorStop(0, rgba(p.shadow, 0.4));
        ao.addColorStop(1, rgba(p.shadow, 0));
        g.fillStyle = ao;
        g.fillRect(r.x + bl.ox - 60, r.y + bl.oy - 40, 120, 90);
      }
      const list = r.boulders.slice().sort((a, b) => a.oy - b.oy);
      for (const bl of list) {
        const cx = r.x + bl.ox;
        const cy = r.y + bl.oy;
        const { base, top } = bl.b;
        const n = base.length;
        for (let i = 0; i < n; i += 1) {
          const j = (i + 1) % n;
          const a = base[i][2];
          const b2 = base[j][2];
          const m = (a + (b2 < a ? b2 + TAU : b2)) / 2;
          const nx = Math.cos(m);
          const ny = Math.sin(m);
          if (ny < -0.35) continue;
          const lam = clamp((nx * Lx + ny * Ly) * 0.5 + 0.5, 0, 1);
          const sideTop = mix(dark, light, lam * 0.9);
          const sideBase = mix(dark, p.shadow, 0.55 - lam * 0.2);
          const mx = (base[i][0] + base[j][0]) / 2;
          const myb = (base[i][1] + base[j][1]) / 2;
          const myt = (top[i][1] + top[j][1]) / 2;
          // vertical falloff: occluded at the foot, lit near the lip
          const grad = g.createLinearGradient(cx + mx, cy + myb, cx + mx, cy + myt);
          grad.addColorStop(0, rgba(sideBase));
          grad.addColorStop(0.55, rgba(mix(sideBase, sideTop, 0.7)));
          grad.addColorStop(1, rgba(sideTop));
          g.fillStyle = grad;
          g.beginPath();
          g.moveTo(cx + base[i][0], cy + base[i][1]);
          g.lineTo(cx + base[j][0], cy + base[j][1]);
          g.lineTo(cx + top[j][0], cy + top[j][1]);
          g.lineTo(cx + top[i][0], cy + top[i][1]);
          g.closePath();
          g.fill();
          // sedimentary strata running along the wall, plus a vertical fissure
          g.strokeStyle = rgba(p.shadow, 0.2 + (1 - lam) * 0.15);
          g.lineWidth = 0.9;
          g.beginPath();
          for (const t of [0.3, 0.62]) {
            g.moveTo(cx + lerp(base[i][0], top[i][0], t), cy + lerp(base[i][1], top[i][1], t));
            g.lineTo(cx + lerp(base[j][0], top[j][0], t), cy + lerp(base[j][1], top[j][1], t));
          }
          g.stroke();
          g.strokeStyle = rgba(light, lam * 0.35);
          g.beginPath();
          g.moveTo(cx + lerp(base[i][0], top[i][0], 0.88), cy + lerp(base[i][1], top[i][1], 0.88));
          g.lineTo(cx + lerp(base[j][0], top[j][0], 0.88), cy + lerp(base[j][1], top[j][1], 0.88));
          g.stroke();
        }
        // sun-baked top plateau with a soft gradient
        const tg = g.createLinearGradient(cx - 12, cy + top[0][1] - 8, cx + 14, cy + top[0][1] + 12);
        tg.addColorStop(0, rgba(mix(light, p.duneLight, 0.45)));
        tg.addColorStop(1, rgba(mix(mid, light, 0.5)));
        g.fillStyle = tg;
        g.beginPath();
        top.forEach((pt, i) => {
          if (i === 0) g.moveTo(cx + pt[0], cy + pt[1]);
          else g.lineTo(cx + pt[0], cy + pt[1]);
        });
        g.closePath();
        g.fill();
        // bright rim on the light-facing lip, dark on the far side: this sells the height
        for (let i = 0; i < n; i += 1) {
          const j = (i + 1) % n;
          const a = base[i][2];
          const b2 = base[j][2];
          const m = (a + (b2 < a ? b2 + TAU : b2)) / 2;
          const facing = Math.cos(m) * Lx + Math.sin(m) * Ly;
          g.strokeStyle = facing > 0.2 ? rgba(p.duneLight, 0.85) : rgba(p.shadow, 0.5);
          g.lineWidth = facing > 0.2 ? 1.4 : 0.9;
          g.beginPath();
          g.moveTo(cx + top[i][0], cy + top[i][1]);
          g.lineTo(cx + top[j][0], cy + top[j][1]);
          g.stroke();
        }
        g.strokeStyle = rgba(dark, 0.5);
        g.lineWidth = 0.8;
        g.beginPath();
        for (const k of bl.b.cracks) {
          g.moveTo(cx + top[k][0] * 0.3, cy + top[k][1] * 0.3 - 2);
          g.lineTo(cx + top[k][0], cy + top[k][1]);
        }
        g.stroke();
      }
      // scree and pebbles scattered around the foot
      for (const pb of r.pebbles || []) {
        g.fillStyle = rgba(p.shadow, 0.3);
        g.beginPath();
        g.ellipse(r.x + pb.x + pb.s * 0.8, r.y + pb.y + pb.s * 0.7, pb.s * 1.1, pb.s * 0.6, 0, 0, TAU);
        g.fill();
        g.fillStyle = rgba(mix(mid, light, 0.4));
        g.beginPath();
        g.ellipse(r.x + pb.x, r.y + pb.y, pb.s, pb.s * 0.75, 0, 0, TAU);
        g.fill();
      }
      // wind-blown sand drifting up against the weather side
      const f = r.boulders[0];
      g.fillStyle = rgba(p.duneLight, 0.3);
      g.beginPath();
      g.ellipse(r.x + f.ox + 18, r.y + f.oy + 14, 34, 6, -0.2, 0, TAU);
      g.fill();
    }
  }

  _buildWall() {
    const rand = this._seeded(19);
    const narrow = this.w < 760;
    const ww = narrow ? 46 : clamp(this.w * 0.085, 96, 150);
    const pts = [];
    for (let y = -30; y <= this.h + 30; y += 24) pts.push([Math.sin(y * 0.021) * 9 + Math.sin(y * 0.063 + 1) * 5 + rand(-4, 4), y]);
    const blds = [];
    for (let y = 10; y < this.h - 20; y += rand(42, 86)) {
      const w = rand(narrow ? 14 : 22, narrow ? 24 : 46);
      blds.push({ y, w, h: rand(24, 64), x: rand(10, Math.max(12, ww - w - 18)), tower: rand.next() < 0.25, seed: rand.next() });
    }
    const strata = [];
    for (let i = 0; i < 46; i += 1) {
      strata.push({ y: rand(0, this.h), lit: rand.next() < 0.5, lw: rand(0.8, 2.4), a: rand(-4, 20), b1: rand(-8, 8), b2: rand(-10, 10), b3: rand(-12, 12) });
    }
    this.wall = { w: ww, pts, blds, strata, padY: this.h * 0.52, cache: null, key: '' };
  }

  _wallRender() {
    const wl = this.wall;
    const p = this.pal;
    const night = this.nightT;
    const ww = wl.w;
    const c = document.createElement('canvas');
    c.width = Math.ceil(ww + 40);
    c.height = Math.ceil(this.h);
    const g = c.getContext('2d');
    const x0 = 40; // room on the left for the rim light and soft shadow
    const rock0 = mix(mix([96, 72, 54], [40, 36, 54], night), p.shadow, 0.2);
    const rock1 = mix(mix([46, 34, 26], [16, 14, 26], night), p.shadow, 0.3);
    // cliff body
    const body = g.createLinearGradient(x0, 0, x0 + ww, 0);
    body.addColorStop(0, rgba(rock0));
    body.addColorStop(1, rgba(rock1));
    g.beginPath();
    g.moveTo(x0 + wl.pts[0][0], wl.pts[0][1]);
    for (const q of wl.pts) g.lineTo(x0 + q[0], q[1]);
    g.lineTo(x0 + ww + 20, this.h + 30);
    g.lineTo(x0 + ww + 20, -30);
    g.closePath();
    g.fillStyle = body;
    g.fill();
    // strata and fissures across the rock face
    g.save();
    g.clip();
    for (const st of wl.strata) {
      g.strokeStyle = st.lit ? rgba(p.duneLight, 0.1) : rgba(p.shadow, 0.28);
      g.lineWidth = st.lw;
      g.beginPath();
      g.moveTo(x0 + st.a, st.y);
      g.bezierCurveTo(x0 + ww * 0.3, st.y + st.b1, x0 + ww * 0.6, st.y + st.b2, x0 + ww + 10, st.y + st.b3);
      g.stroke();
    }
    g.restore();
    // sunlit rim on the cliff edge and the shadow it throws back toward the wall
    g.beginPath();
    for (let i = 0; i < wl.pts.length; i += 1) {
      const q = wl.pts[i];
      if (i === 0) g.moveTo(x0 + q[0], q[1]);
      else g.lineTo(x0 + q[0], q[1]);
    }
    g.strokeStyle = rgba(p.duneLight, 0.75);
    g.lineWidth = 2.4;
    g.stroke();
    g.strokeStyle = rgba(p.shadow, 0.35);
    g.lineWidth = 7;
    g.translate(5, 0);
    g.stroke();
    g.translate(-5, 0);

    // the settlement: a curtain wall with crenellations and brutalist blocks
    const steel = mix([58, 60, 68], [22, 24, 34], night);
    const steelLit = mix([112, 114, 124], [58, 62, 82], night);
    const wallX = x0 + 14;
    g.fillStyle = rgba(mix(steel, p.shadow, 0.3));
    g.fillRect(wallX - 4, 0, 6, this.h);
    g.fillStyle = rgba(steelLit, 0.8);
    for (let y = 4; y < this.h; y += 14) g.fillRect(wallX - 6, y, 4, 7); // battlements
    for (const b of wl.blds) {
      const bx = x0 + 18 + b.x;
      g.fillStyle = rgba(rgbShadow(p), 0.35);
      g.fillRect(bx + 5, b.y + 5, b.w, b.h);
      g.fillStyle = rgba(steel);
      g.fillRect(bx, b.y, b.w, b.h);
      g.fillStyle = rgba(steelLit, 0.9);
      g.fillRect(bx, b.y, b.w, 3);
      g.fillRect(bx, b.y, 2.5, b.h);
      if (b.tower) {
        g.fillStyle = rgba(mix(steel, steelLit, 0.4));
        g.fillRect(bx + b.w * 0.25, b.y - 12, b.w * 0.5, 12);
        g.fillStyle = 'rgba(255,60,40,0.9)';
        g.fillRect(bx + b.w * 0.45, b.y - 15, 3, 3);
      }
      // windows: small warm slits
      const cols = Math.max(2, Math.floor(b.w / 8));
      const rows = Math.max(2, Math.floor(b.h / 10));
      for (let cx = 0; cx < cols; cx += 1) {
        for (let cy = 0; cy < rows; cy += 1) {
          if (((cx * 7 + cy * 13 + Math.floor(b.seed * 100)) % 5) === 0) continue;
          g.fillStyle = `rgba(255,${170 + ((cx + cy) % 3) * 20},96,${0.28 + night * 0.62})`;
          g.fillRect(bx + 4 + cx * 8, b.y + 8 + cy * 10, 4, 2.2);
        }
      }
    }
    // red Harkonnen standard strips
    g.fillStyle = 'rgba(160,26,18,0.8)';
    for (let y = 90; y < this.h; y += 260) g.fillRect(wallX - 2, y, 3, 34);
    return c;
  }

  _drawWall(ctx) {
    const wl = this.wall;
    if (!wl) return;
    const key = `${this.w}x${this.h}:${Math.round(this.nightT * 24)}`;
    if (wl.key !== key) {
      wl.key = key;
      wl.cache = this._wallRender();
    }
    const x = this.w - wl.w - 40;
    ctx.drawImage(wl.cache, x, 0);
    const p = this.pal;
    const night = this.nightT;
    const t = this.time;
    const padX = this.w - wl.w * 0.42;
    const padY = wl.padY;

    // landing pad with a pulsing ring of lights
    ctx.save();
    ctx.translate(padX, padY);
    ctx.fillStyle = 'rgba(20,20,26,0.92)';
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(190,60,40,0.9)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = 'rgba(190,60,40,0.9)';
    ctx.fillRect(-9, -8, 3, 16);
    ctx.fillRect(6, -8, 3, 16);
    ctx.fillRect(-7, -1.5, 14, 3);
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * TAU;
      const on = (Math.floor(t * 4) + i) % 12 < 3;
      ctx.fillStyle = on ? 'rgba(255,200,120,1)' : 'rgba(255,120,70,0.35)';
      ctx.fillRect(Math.cos(a) * 30 - 1.2, Math.sin(a) * 30 - 1.2, 2.4, 2.4);
    }
    ctx.restore();

    // sweeping searchlights fan out over the sand (stronger after dark)
    ctx.save();
    ctx.globalCompositeOperation = night > 0.4 ? 'lighter' : 'source-over';
    for (let i = 0; i < 2; i += 1) {
      const ox = x + 56;
      const oy = this.h * (0.22 + i * 0.5);
      const a = Math.PI + Math.sin(t * 0.35 + i * 2.1) * 0.55;
      const len = 380;
      const g = ctx.createLinearGradient(ox, oy, ox + Math.cos(a) * len, oy + Math.sin(a) * len);
      g.addColorStop(0, `rgba(255,236,200,${0.14 + night * 0.2})`);
      g.addColorStop(1, 'rgba(255,236,200,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + Math.cos(a - 0.09) * len, oy + Math.sin(a - 0.09) * len);
      ctx.lineTo(ox + Math.cos(a + 0.09) * len, oy + Math.sin(a + 0.09) * len);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // blinking warning lights and a patrol vehicle on the wall road
    for (let y = 60; y < this.h; y += 120) {
      const on = Math.sin(t * 2.4 + y) > 0.3;
      ctx.fillStyle = on ? 'rgba(255,70,50,0.95)' : 'rgba(120,30,24,0.6)';
      ctx.fillRect(x + 52, y, 3, 3);
    }
    const vy = ((t * 18) % (this.h + 60)) - 30;
    ctx.fillStyle = 'rgba(255,230,170,0.9)';
    ctx.fillRect(x + 66, vy, 2, 2);
    ctx.fillStyle = 'rgba(255,60,40,0.8)';
    ctx.fillRect(x + 66, vy + 6, 2, 2);
    void p;
  }

  _avoidObstacles(x, y, desired) {
    let dx = Math.cos(desired);
    let dy = Math.sin(desired);
    let hit = false;
    if (this.rockCircles) {
      for (const c of this.rockCircles) {
        const d = dist(x, y, c.x, c.y);
        if (d < c.r + 34) {
          const k = (c.r + 34 - d) / (c.r + 34);
          dx += ((x - c.x) / (d || 1)) * k * 2.4;
          dy += ((y - c.y) / (d || 1)) * k * 2.4;
          hit = true;
        }
      }
    }
    const lim = this.w - this.wall.w - 60;
    if (x > lim) {
      dx -= ((x - lim) / 60) * 2.2;
      hit = true;
    }
    return hit ? Math.atan2(dy, dx) : desired;
  }

  _buildDunes() {
    const count = Math.ceil(this.h / 32) + 8;
    this.dunes = Array.from({ length: count }, (_, i) => ({
      y: (i / count) * (this.h + 80) - 40 + rand(-14, 14),
      amp: rand(5, 15),
      freq: rand(0.0032, 0.0115),
      phase: rand(0, TAU),
      drift: rand(0.035, 0.15) * (Math.random() > 0.5 ? 1 : -1),
      width: rand(1, 2.8),
      alpha: rand(0.045, 0.15),
      tone: Math.random(),
      big: Math.random() > 0.78,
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
        hgt += Math.sin(X * 0.004 + seed) * 0.1 + Math.sin(Y * 0.006 + X * 0.002) * 0.08;
        hgt += Math.sin(along / 6.5 + Math.sin(across * 0.09) * 2.4) * 0.014;
        H[y * pw + x] = hgt;
      }
    }
    const mk = () => {
      const c = document.createElement('canvas');
      c.width = pw;
      c.height = ph;
      return c;
    };
    const lightC = mk();
    const shadeC = mk();
    const lctx = lightC.getContext('2d');
    const sctx = shadeC.getContext('2d');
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
          li.data[o] = 255; li.data[o + 1] = 236; li.data[o + 2] = 200;
          li.data[o + 3] = Math.min(255, lit * 255);
        } else {
          si.data[o] = 22; si.data[o + 1] = 10; si.data[o + 2] = 4;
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
    ctx.imageSmoothingQuality = 'low';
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
      wide: Math.random() < 0.28,
    }));
  }

  _seedGrains() {
    const mobile = this.w < 760;
    const base = REDUCED ? 700 : mobile ? 1100 : 2300;
    const qf = [1, 0.74, 0.52][this.quality] || 1;
    const count = Math.max(
      300,
      Math.floor(base * qf * Math.min(1.25, (this.w * this.h) / (1440 * 900)) + 220 * qf)
    );
    this.grains = Array.from({ length: count }, () => ({
      x: rand(0, this.w),
      y: rand(0, this.h),
      vx: 0,
      vy: 0,
      hot: 0,
      shade: Math.random() < 0.16 ? 0 : Math.random() < 0.46 ? 1 : Math.random() < 0.82 ? 2 : 3,
      size: Math.random() < 0.78 ? 1.2 : 2,
      spark: Math.random() < 0.055,
    }));
  }

  _seedStars() {
    this.stars = Array.from({ length: 150 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.72,
      r: rand(0.4, 1.5),
      phase: rand(0, TAU),
      bright: rand(0.3, 1),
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
        hot: Math.random() < 0.3,
      })),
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
        state: 'roam',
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
        rider: i % 2 === 0 ? { seed: rand(0, 100) } : null,
      };
      for (let j = 0; j < 38; j += 1) {
        worm.history.push({
          x: x - Math.cos(heading) * j * 3.6,
          y: y - Math.sin(heading) * j * 3.6,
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
      x: prev ? prev.x : rand(startX, this.w - this.wall.w - 40),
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
      leaving: false,
    };
  }

  _castSize() {
    const full = this.roster.length || this.repos.length;
    const base = this.w < 760 ? CONFIG.homeHarvestersMobile || 4 : CONFIG.homeHarvesters || 6;
    return Math.max(1, Math.min(full, base));
  }

  setRepos(repos, roster) {
    this._castArgs = [repos.slice(), roster];
    const full = Array.isArray(roster) && roster.length ? roster.slice() : repos.slice();
    this.roster = full;
    const old = new Map(this.harvesters.map((h) => [h.repo.name, h]));
    const active = [];
    const seen = new Set();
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
      // every Carryall flies out of the Harkonnen settlement on the right edge
      const sy = clamp(this.wall.padY + rand(-60, 60), 40, this.h - 40);
      const heading = Math.atan2(ty - sy, tx - (this.w + 120));
      const c = {
        x: this.w + 120,
        y: sy,
        heading,
        tx,
        ty,
        alt: 1,
        state: 'in',
        t: 0,
        speed: rand(190, 240),
        rotor: rand(0, TAU),
        dustT: 0,
        seed: rand(0, 100),
        h,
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
  /* ---------------- camera: CSS 3D over the canvases, pointer mapped back through the inverse ---------------- */

  cameraModes() {
    return this.game && !this.game.over ? ['top', 'tilt', 'iso', 'low', 'chase', 'fpv', 'cine'] : ['top', 'tilt', 'iso', 'low', 'cine'];
  }

  setCamera(mode) {
    const c = this.cam;
    if (!this.cameraModes().includes(mode)) mode = 'tilt';
    c.mode = mode;
    return mode;
  }

  cycleCamera() {
    const list = this.cameraModes();
    const at = list.indexOf(this.cam.mode);
    return this.setCamera(list[(at + 1) % list.length]);
  }

  _camPt(e) {
    const inv = this.cam.inv;
    if (!inv) return { x: e.clientX, y: e.clientY };
    const x = e.clientX;
    const y = e.clientY;
    const X = inv[0] * x + inv[1] * y + inv[2];
    const Y = inv[3] * x + inv[4] * y + inv[5];
    const W = inv[6] * x + inv[7] * y + inv[8];
    return W ? { x: X / W, y: Y / W } : { x, y };
  }

  _updateView(dt) {
    const c = this.cam;
    const g = this.game;
    if (!this.duneActive && c.mode !== 'top') c.mode = 'top';
    if ((c.mode === 'chase' || c.mode === 'fpv') && !(g && !g.over)) c.mode = 'tilt';
    const wantFpv = c.mode === 'fpv';
    if (wantFpv !== !!this._fpvOn) {
      this._fpvOn = wantFpv;
      this._fpvToggle(wantFpv);
    }
    const t = this.time;
    const W = this.w;
    const H = this.h;
    let rx = 0;
    let rz = 0;
    let sc = 1;
    let fx = W / 2;
    let fy = H / 2;
    if (c.mode === 'tilt') {
      rx = 48; sc = 1.9; fy = H * 0.6;
    } else if (c.mode === 'iso') {
      rx = 56; rz = 38; sc = 2.5; fy = H * 0.58;
    } else if (c.mode === 'low') {
      rx = 66; sc = 2.9; fy = H * 0.5;
    } else if (c.mode === 'chase') {
      const p = g && g.player;
      rx = 52; sc = 2.25;
      if (p) { fx = p.x + Math.cos(p.heading) * 90; fy = p.y + Math.sin(p.heading) * 90; }
    } else if (c.mode === 'cine') {
      rx = 42 + 8 * Math.sin(t * 0.13);
      rz = 6 * Math.sin(t * 0.08);
      sc = 1.95;
      fx = W / 2 + Math.sin(t * 0.07) * W * 0.2;
      fy = H * 0.58 + Math.cos(t * 0.05) * H * 0.1;
    }
    if (!c.ready) { c.rx = rx; c.rz = rz; c.s = sc; c.fx = fx; c.fy = fy; c.ready = true; }
    const k = 1 - Math.pow(c.mode === 'chase' ? 0.004 : 0.03, dt);
    c.rx = lerp(c.rx, rx, k);
    c.rz = lerp(c.rz, rz, k);
    c.s = lerp(c.s, sc, k);
    c.fx = lerp(c.fx, fx, c.mode === 'chase' ? 1 - Math.pow(0.0008, dt) : k);
    c.fy = lerp(c.fy, fy, c.mode === 'chase' ? 1 - Math.pow(0.0008, dt) : k);
    const active = c.mode !== 'top' || c.rx > 0.2 || Math.abs(c.s - 1) > 0.003;
    if (!active) {
      if (c.str) {
        c.str = '';
        c.inv = null;
        this._camApply('', '');
      }
      return;
    }
    const org = `${c.fx.toFixed(1)}px ${c.fy.toFixed(1)}px`;
    const str = `translate(${(W / 2 - c.fx).toFixed(1)}px,${(H / 2 - c.fy).toFixed(1)}px) perspective(1100px) rotateX(${c.rx.toFixed(2)}deg) rotateZ(${c.rz.toFixed(2)}deg) scale(${c.s.toFixed(3)})`;
    if (str === c.str) return;
    c.str = str;
    this._camApply(str, org);
    try {
      const m = new DOMMatrix().translate(c.fx, c.fy).multiply(new DOMMatrix(str)).translate(-c.fx, -c.fy);
      const h = [m.m11, m.m21, m.m41, m.m12, m.m22, m.m42, m.m14, m.m24, m.m44];
      const [a, b, cc, d, e, f, gg, hh, ii] = h;
      const det = a * (e * ii - f * hh) - b * (d * ii - f * gg) + cc * (d * hh - e * gg);
      if (Math.abs(det) > 1e-12) {
        c.inv = [
          (e * ii - f * hh) / det, (cc * hh - b * ii) / det, (b * f - cc * e) / det,
          (f * gg - d * ii) / det, (a * ii - cc * gg) / det, (cc * d - a * f) / det,
          (d * hh - e * gg) / det, (b * gg - a * hh) / det, (a * e - b * d) / det,
        ];
      }
    } catch {
      c.inv = null;
    }
  }

  /* ---------------- first-person view (survival) + seismic map ---------------- */

  _fpvEnsure() {
    if (this._fpv) return this._fpv;
    const cv = document.createElement('canvas');
    cv.className = 'fpv-canvas';
    cv.setAttribute('aria-hidden', 'true');
    const mm = document.createElement('canvas');
    mm.className = 'fpv-map';
    mm.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    document.body.appendChild(mm);
    const lo = document.createElement('canvas');
    const stars = [];
    for (let i = 0; i < 70; i += 1) stars.push({ az: rand(0, TAU), el: rand(0.04, 0.95), s: rand(0.6, 1.7) });
    this._fpv = {
      cv, mm, lo, stars,
      ctx: cv.getContext('2d'),
      mctx: mm.getContext('2d'),
      lctx: lo.getContext('2d'),
      img: null,
      trails: new Map(),
      trT: 0,
      lw: 0,
      lh: 0,
    };
    return this._fpv;
  }

  _fpvToggle(on) {
    document.documentElement.classList.toggle('cam-fpv', on);
    const els = [this.canvas, document.getElementById('spice-canvas')].filter(Boolean);
    for (const el of els) el.style.visibility = on ? 'hidden' : '';
    if (on) {
      this._fpvEnsure();
      this._fpv.trails.clear();
    }
  }

  _fpvTrails(dt) {
    const f = this._fpv;
    f.trT -= dt;
    if (f.trT > 0) return;
    f.trT = 0.16;
    for (const w of this.worms) {
      let tr = f.trails.get(w.index);
      if (!tr) { tr = []; f.trails.set(w.index, tr); }
      const last = tr[tr.length - 1];
      if (!last || Math.hypot(last.x - w.x, last.y - w.y) > 6) tr.push({ x: w.x, y: w.y, t: this.time });
      while (tr.length && this.time - tr[0].t > 7) tr.shift();
    }
  }

  _drawFpv() {
    const g = this.game;
    if (!g || g.over) return;
    const F = this._fpvEnsure();
    const p = this.pal;
    const pl = g.player;
    const nightT = this.nightT || 0;
    const storm = this.stormK || 0;
    const t = this.time;

    // canvas size: a little under the window for speed, stretched by CSS
    const cw = Math.max(320, Math.round(window.innerWidth * 0.8));
    const ch = Math.max(200, Math.round(window.innerHeight * 0.8));
    if (F.cv.width !== cw || F.cv.height !== ch) {
      F.cv.width = cw;
      F.cv.height = ch;
      F.lw = 190;
      F.lh = Math.max(60, Math.round(190 * (ch / cw)));
      F.lo.width = F.lw;
      F.lo.height = F.lh;
      F.img = F.lctx.createImageData(F.lw, F.lh);
      F.ybuf = new Int16Array(F.lw);
      F.nS = Math.ceil(FPV_Z.length / FPV_SNAP) + 1;
      F.snaps = new Int16Array(F.lw * F.nS);
    }
    const ctx = F.ctx;
    const W = cw;
    const H = ch;
    F.fov = lerp(F.fov || 86, 86 + (g.boostT > 0 ? 14 : 0) + Math.min(6, pl.speed / 30), 1 - Math.pow(0.02, 0.016));
    const focal = (W / 2) / Math.tan((F.fov * Math.PI) / 360);
    const th = pl.heading;
    const cs = Math.cos(th);
    const sn = Math.sin(th);
    const px = pl.x;
    const py = pl.y;
    const eyeTarget = dunesH(pl.x, pl.y) + 34;
    F.eye = F.eye === undefined ? eyeTarget : lerp(F.eye, eyeTarget, 1 - Math.pow(0.002, 0.016));
    const eye = F.eye;
    const spdK = Math.min(1.5, pl.speed / 118);
    const shake = g.harvesting ? 1.4 : spdK * 0.9;
    const bob = Math.sin(t * 11) * shake * 1.6 + (g.stun > 0 ? Math.sin(t * 40) * 4 : 0);
    const y0 = H * 0.4 + bob;
    const fog = (f) => clamp(f / 2600, 0, 1);
    F.turn = lerp(F.turn || 0, g.turnVis || 0, 1 - Math.pow(0.002, 0.016));
    const roll = -F.turn * 0.04 + (g.stun > 0 ? Math.sin(t * 50) * 0.02 : 0);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(roll);
    ctx.scale(1.07, 1.07);
    ctx.translate(-W / 2, -H / 2);

    // ----- sky -----
    const sky = ctx.createLinearGradient(0, 0, 0, y0);
    sky.addColorStop(0, rgba(p.skyTop));
    sky.addColorStop(1, rgba(mix(p.skyBot, p.haze, 0.55)));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, y0 + 2);
    // stars
    if (nightT > 0.25) {
      ctx.fillStyle = `rgba(255,250,235,${(nightT - 0.2) * 0.9})`;
      for (const s of F.stars) {
        const a = angleDiff(th, s.az);
        if (Math.abs(a) > 1.3) continue;
        ctx.fillRect(W / 2 + Math.tan(a) * focal, y0 * (1 - s.el), s.s, s.s);
      }
    }
    // sun / moon
    const body = (az, r, col, glow) => {
      const a = angleDiff(th, az);
      if (Math.abs(a) > 1.2) return;
      const sx = W / 2 + Math.tan(a) * focal;
      const sy = y0 - H * 0.17;
      const gr = ctx.createRadialGradient(sx, sy, r * 0.3, sx, sy, r * glow);
      gr.addColorStop(0, rgba(col, 0.9));
      gr.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = gr;
      ctx.fillRect(sx - r * glow, sy - r * glow, r * glow * 2, r * glow * 2);
      ctx.fillStyle = rgba(col, 1);
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, TAU);
      ctx.fill();
    };
    if (nightT < 0.85) body(-0.7, H * 0.045, mix([255, 226, 170], [255, 150, 80], nightT), 5);
    if (nightT > 0.3) body(-0.7 + Math.PI, H * 0.035, p.moon || [225, 230, 245], 3.2);
    // far ridges
    for (let layer = 0; layer < 2; layer += 1) {
      ctx.fillStyle = rgba(mix(p.duneMid, p.haze, 0.55 + layer * 0.2));
      ctx.beginPath();
      ctx.moveTo(0, y0 + 2);
      for (let sx = 0; sx <= W; sx += 10) {
        const a = th + Math.atan((sx - W / 2) / focal);
        const hh = (9 + 8 * Math.sin(a * 4 + layer * 2.1) + 5 * Math.sin(a * 9 + layer)) * (1 - layer * 0.35) * (H / 400);
        ctx.lineTo(sx, y0 - hh);
      }
      ctx.lineTo(W, y0 + 2);
      ctx.closePath();
      ctx.fill();
    }

    // ----- terrain: voxel-style march over real dune heights, lit by the sun -----
    const lw = F.lw;
    const lh = F.lh;
    const data = F.img.data;
    data.fill(0);
    const dl = p.duneLight;
    const dm = p.duneMid;
    const dd = p.duneDark;
    const hz = p.haze;
    const ac = p.accent;
    const wallX = this.w - this.wall.w;
    const patches = this.spicePatches.filter((s) => s.amount > 0.08);
    const sunAz = -0.7;
    const sunEl = nightT > 0.5 ? 0.9 : 0.62;
    const Lx = Math.cos(sunAz) * Math.cos(sunEl);
    const Ly = Math.sin(sunAz) * Math.cos(sunEl);
    const Lz = Math.sin(sunEl);
    const ybuf = F.ybuf;
    const snaps = F.snaps;
    const nS = F.nS;
    const nz = FPV_Z.length;
    const rowK = H / lh;
    for (let i = 0; i < lw; i += 1) {
      const tn = (((i + 0.5) * W) / lw - W / 2) / focal;
      const dxw = cs - sn * tn;
      const dyw = sn + cs * tn;
      let top = lh;
      for (let k = 0; k < nz; k += 1) {
        const z = FPV_Z[k];
        const wx = px + z * dxw;
        const wy = py + z * dyw;
        const isWall = wx > wallX;
        const hgt = isWall ? 190 : dunesH(wx, wy);
        const yl = (y0 + ((eye - hgt) * focal) / z) / rowK;
        if (yl < top) {
          const t0 = Math.max(0, Math.floor(yl));
          const fg = fog(z);
          let cr;
          let cg;
          let cb;
          if (!isWall) {
            const gx = (dunesH(wx + 6, wy) - hgt) / 6;
            const gy2 = (dunesH(wx, wy + 6) - hgt) / 6;
            const il = 1 / Math.sqrt(gx * gx + gy2 * gy2 + 1);
            const lit = Math.min(1, Math.max(0, (Lz - gx * Lx - gy2 * Ly) * il * 1.05));
            const rip = Math.sin(wx * 0.12 + wy * 0.045 + hgt * 0.25) * 0.06 * (1 - fg);
            const sh = Math.min(1, Math.max(0, lit + rip));
            const dk = 0.68 + 0.5 * sh;
            cr = (dm[0] + (dl[0] - dm[0]) * sh) * dk;
            cg = (dm[1] + (dl[1] - dm[1]) * sh) * dk;
            cb = (dm[2] + (dl[2] - dm[2]) * sh) * dk;
            if (sh < 0.3) { const q = (0.3 - sh) * 1.6; cr += (dd[0] - cr) * q; cg += (dd[1] - cg) * q; cb += (dd[2] - cb) * q; }
            if (z < 1900) {
              for (let m = 0; m < patches.length; m += 1) {
                const sp = patches[m];
                const d = Math.hypot(wx - sp.x, wy - sp.y);
                const rr = sp.r * 1.1;
                if (d < rr) {
                  const q = (1 - d / rr) * 0.62 * Math.min(1, sp.amount * 1.6);
                  cr += (ac[0] - cr) * q; cg += (ac[1] - cg) * q; cb += (ac[2] - cb) * q;
                }
              }
            }
          } else {
            cr = 44; cg = 35; cb = 38;
          }
          const q = Math.pow(fg, 1.15) * 0.85;
          const fr = hz[0];
          const fgc = hz[1];
          const fb = hz[2];
          for (let r = t0; r < top; r += 1) {
            let rr = cr;
            let gg = cg;
            let bb = cb;
            if (isWall) {
              const hh = eye - ((r + 0.5) * rowK - y0) * z / focal;
              const cx = Math.floor(wy / 26);
              const cy = Math.floor(hh / 18);
              const hs = ((cx * 73856093) ^ (cy * 19349663)) >>> 0;
              if (hs % 6 === 0 && ((wy % 26) + 26) % 26 > 8 && ((wy % 26) + 26) % 26 < 18 && ((hh % 18) + 18) % 18 > 6 && ((hh % 18) + 18) % 18 < 12) {
                rr = 235; gg = 160; bb = 90;
              } else if (hh < 4) { rr = 60; gg = 48; bb = 50; }
            }
            const o = (r * lw + i) * 4;
            data[o] = rr + (fr - rr) * q;
            data[o + 1] = gg + (fgc - gg) * q;
            data[o + 2] = bb + (fb - bb) * q;
            data[o + 3] = 255;
          }
          top = t0;
        }
        if (k % FPV_SNAP === 0) snaps[i * nS + k / FPV_SNAP] = top;
        if (top <= 0) {
          for (let kk = k + 1; kk < nz; kk += 1) if (kk % FPV_SNAP === 0) snaps[i * nS + kk / FPV_SNAP] = 0;
          break;
        }
      }
      ybuf[i] = top;
    }
    F.lctx.putImageData(F.img, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(F.lo, 0, 0, lw, lh, 0, 0, W, H);
    // skyline lookup for hiding things behind nearer dunes
    const skylineAt = (sx, f) => {
      let kk = 0;
      let lo = 0;
      let hi = nz - 1;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (FPV_Z[mid] < f) lo = mid + 1; else hi = mid; }
      kk = lo;
      const col = clamp(Math.floor((sx / W) * lw), 0, lw - 1);
      const si = Math.max(0, Math.floor(kk / FPV_SNAP) - 1);
      return snaps[col * nS + si] * rowK;
    };

    // ----- billboards -----
    const items = [];
    const add = (kind, x, y, obj) => {
      const dx = x - px;
      const dy = y - py;
      const f = dx * cs + dy * sn;
      if (f < 14 || f > 1700) return;
      const r = -dx * sn + dy * cs;
      if (Math.abs(r / f) > 1.7) return;
      items.push({ kind, f, r, obj, x, y });
    };
    for (const c of this.rockCircles || []) add('rock', c.x, c.y, c);
    for (const s of patches) add('spice', s.x, s.y, s);
    for (const th2 of this.thumpers) add('thumper', th2.x, th2.y, th2);
    for (const w of this.worms) {
      add('worm', w.x, w.y, w);
      if (w.maw > 0.25 || w.state === 'rise' || w.state === 'surface') {
        for (let j = 3; j < w.history.length; j += 4) add('seg', w.history[j].x, w.history[j].y, { w, j });
      }
    }
    for (const c of this.carryalls) add('carry', c.x, c.y, c);
    for (const fr of this.fremen) add('fremen', fr.x, fr.y, fr);
    items.sort((a, b) => b.f - a.f);

    const lum = 1 - 0.55 * nightT;
    for (const it of items) {
      const s = focal / it.f;
      const sx = W / 2 + it.r * s;
      const hObj = dunesH(it.x, it.y);
      const camH = eye - hObj;
      const gy = y0 + camH * s;
      const q = fog(it.f);
      const o = it.obj;
      const skyY = skylineAt(sx, it.f);
      if (skyY <= 0 || gy < 0) continue;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, Math.max(0, skyY + 2));
      ctx.clip();
      if (it.kind === 'rock') {
        const wdt = o.r * 2.1 * s;
        const hgt = o.r * 3.1 * s;
        const base = mix([110 * lum, 80 * lum, 60 * lum], hz, Math.pow(q, 0.8));
        ctx.fillStyle = rgba(base);
        ctx.beginPath();
        ctx.moveTo(sx - wdt * 0.5, gy);
        ctx.lineTo(sx - wdt * 0.38, gy - hgt * 0.7);
        ctx.lineTo(sx - wdt * 0.1, gy - hgt);
        ctx.lineTo(sx + wdt * 0.22, gy - hgt * 0.84);
        ctx.lineTo(sx + wdt * 0.5, gy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = rgba(mix([60 * lum, 42 * lum, 34 * lum], hz, Math.pow(q, 0.8)), 0.8);
        ctx.beginPath();
        ctx.moveTo(sx + wdt * 0.1, gy);
        ctx.lineTo(sx + wdt * 0.04, gy - hgt * 0.9);
        ctx.lineTo(sx + wdt * 0.22, gy - hgt * 0.84);
        ctx.lineTo(sx + wdt * 0.5, gy);
        ctx.closePath();
        ctx.fill();
      } else if (it.kind === 'spice') {
        const rx = o.r * 1.1 * s;
        const ry = Math.max(2, rx * clamp(camH / it.f * 2.6, 0.04, 0.5));
        const gr = ctx.createRadialGradient(sx, gy, 0, sx, gy, rx);
        gr.addColorStop(0, rgba(p.accentSoft, 0.55 * (1 - q)));
        gr.addColorStop(1, rgba(p.accent, 0));
        ctx.save();
        ctx.translate(sx, gy);
        ctx.scale(1, ry / rx);
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, TAU);
        ctx.fill();
        ctx.restore();
        // drifting spice dust column so blooms read from afar
        ctx.fillStyle = `rgba(255,170,80,${0.16 * (1 - q)})`;
        ctx.fillRect(sx - rx * 0.12, gy - rx * 0.9 - 30 * s, rx * 0.24, rx * 0.9 + 30 * s);
      } else if (it.kind === 'thumper') {
        const hh = 30 * s;
        ctx.fillStyle = rgba(mix([70, 52, 44], hz, q));
        ctx.fillRect(sx - 3 * s, gy - hh, 6 * s, hh);
        ctx.fillStyle = rgba(p.accent, 0.9);
        ctx.fillRect(sx - 8 * s, gy - hh - 5 * s, 16 * s, 6 * s);
        const pr = ((t * 1.4) % 1) * 90 * s;
        ctx.strokeStyle = rgba(p.accentSoft, 0.55 * (1 - ((t * 1.4) % 1)));
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(sx, gy, pr, pr * clamp(camH / it.f * 2.6, 0.05, 0.4), 0, 0, TAU);
        ctx.stroke();
      } else if (it.kind === 'worm') {
        const rad = o.radius * 3.2;
        const hunting = o.state === 'hunt' || o.state === 'lure';
        const up = Math.max(o.maw || 0, o.state === 'rise' || o.state === 'surface' ? 1 : 0);
        if (up > 0.15) {
          const bw = rad * 2.6 * s;
          const bh = rad * 9 * s * up;
          const col = mix([150 * lum, 112 * lum, 80 * lum], hz, Math.pow(q, 0.8));
          const bg = ctx.createLinearGradient(sx - bw / 2, 0, sx + bw / 2, 0);
          bg.addColorStop(0, rgba(mix(col, [0, 0, 0], 0.35)));
          bg.addColorStop(0.45, rgba(col));
          bg.addColorStop(1, rgba(mix(col, [0, 0, 0], 0.5)));
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.moveTo(sx - bw * 0.62, gy);
          ctx.quadraticCurveTo(sx - bw * 0.5, gy - bh * 0.7, sx - bw / 2, gy - bh);
          ctx.lineTo(sx + bw / 2, gy - bh);
          ctx.quadraticCurveTo(sx + bw * 0.5, gy - bh * 0.7, sx + bw * 0.62, gy);
          ctx.closePath();
          ctx.fill();
          // the maw
          ctx.fillStyle = 'rgba(30,10,8,0.95)';
          ctx.beginPath();
          ctx.ellipse(sx, gy - bh, bw / 2, bw * 0.18, 0, 0, TAU);
          ctx.fill();
          ctx.strokeStyle = 'rgba(240,225,190,0.9)';
          ctx.lineWidth = Math.max(1, bw * 0.02);
          ctx.beginPath();
          for (let a = 0; a < 18; a += 1) {
            const an = (a / 18) * TAU;
            ctx.moveTo(sx + Math.cos(an) * bw * 0.5, gy - bh + Math.sin(an) * bw * 0.18);
            ctx.lineTo(sx + Math.cos(an) * bw * 0.3, gy - bh + Math.sin(an) * bw * 0.11);
          }
          ctx.stroke();
        } else if (hunting) {
          // a bulge of rolling sand racing at you
          const bw = rad * 3.2 * s;
          ctx.fillStyle = `rgba(70,45,30,${0.5 * (1 - q * 0.7)})`;
          ctx.beginPath();
          ctx.ellipse(sx, gy - bw * 0.08, bw, Math.max(3, bw * 0.28), 0, 0, TAU);
          ctx.fill();
          ctx.fillStyle = rgba(mix(dl, hz, q), 0.8);
          ctx.beginPath();
          ctx.ellipse(sx, gy - bw * 0.2, bw * 0.78, Math.max(2, bw * 0.2), 0, 0, TAU);
          ctx.fill();
        } else if (it.f < 650) {
          // a worm somewhere under the sand: ripples only
          const pr = ((t * 0.9 + o.seed) % 1) * 60 * s;
          ctx.strokeStyle = `rgba(255,170,90,${0.22 * (1 - ((t * 0.9 + o.seed) % 1))})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(sx, gy, pr, Math.max(1, pr * clamp(camH / it.f * 2.6, 0.05, 0.4)), 0, 0, TAU);
          ctx.stroke();
        }
      } else if (it.kind === 'seg') {
        const w = o.w;
        const rr = w.radius * 3 * (1.1 - o.j / 60) * s;
        ctx.fillStyle = rgba(mix([140 * lum, 104 * lum, 74 * lum], hz, Math.pow(q, 0.8)));
        ctx.beginPath();
        ctx.ellipse(sx, gy - rr * 0.6, rr, rr * 0.85, 0, 0, TAU);
        ctx.fill();
      } else if (it.kind === 'carry') {
        const ay = y0 + (eye - (hObj + 110 + (o.alt || 0) * 90)) * s;
        const sz = 58 * s;
        ctx.fillStyle = rgba(mix([46 * lum, 38 * lum, 36 * lum], hz, q * 0.7));
        ctx.beginPath();
        ctx.ellipse(sx, ay, sz, sz * 0.22, 0, 0, TAU);
        ctx.fill();
        ctx.fillRect(sx - sz * 0.9, ay - sz * 0.05, sz * 1.8, sz * 0.1);
        ctx.fillStyle = 'rgba(255,200,140,0.35)';
        ctx.beginPath();
        ctx.ellipse(sx - sz * 0.9, ay, sz * 0.4, sz * 0.05, 0, 0, TAU);
        ctx.ellipse(sx + sz * 0.9, ay, sz * 0.4, sz * 0.05, 0, 0, TAU);
        ctx.fill();
        if (o.win || o.evac) {
          ctx.strokeStyle = 'rgba(255,230,170,0.5)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(sx, ay);
          ctx.lineTo(sx, gy);
          ctx.stroke();
        }
      } else if (it.kind === 'fremen') {
        const hh = 20 * s;
        ctx.fillStyle = rgba(mix([60 * lum, 48 * lum, 44 * lum], hz, q));
        ctx.fillRect(sx - 4 * s, gy - hh, 8 * s, hh);
        ctx.beginPath();
        ctx.arc(sx, gy - hh - 3 * s, 3.2 * s, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    // ----- weather: storm fog and streaks -----
    if (storm > 0.01) {
      ctx.fillStyle = `rgba(196,148,92,${0.62 * storm})`;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = `rgba(250,220,170,${0.35 * storm})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < 70; i += 1) {
        const x = ((i * 137.5 + t * 900 * (0.6 + (i % 5) * 0.2)) % (W + 160)) - 80;
        const y = ((i * 71.3) % H);
        ctx.moveTo(x, y);
        ctx.lineTo(x - 50 - (i % 4) * 14, y + 4);
      }
      ctx.stroke();
    } else if (nightT > 0.3) {
      ctx.fillStyle = `rgba(4,6,20,${0.28 * nightT})`;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.restore();

    // ----- worm danger vignette -----
    let near = 9999;
    for (const w of this.worms) {
      if (w.state === 'hunt' || w.state === 'rise') near = Math.min(near, dist(w.x, w.y, px, py));
    }
    if (near < 520) {
      const a = (1 - near / 520) * (0.34 + 0.12 * Math.sin(t * 9));
      const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.95);
      vg.addColorStop(0, 'rgba(180,20,10,0)');
      vg.addColorStop(1, `rgba(180,20,10,${a})`);
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }

    // ----- cab: hood, pillars, compass -----
    const jx = (g.harvesting ? Math.sin(t * 38) * 1.6 : 0) + Math.sin(t * 13) * spdK * 0.7;
    const jy = bob * 0.6;
    ctx.save();
    ctx.translate(jx, jy);
    const hood = ctx.createLinearGradient(0, H * 0.82, 0, H);
    hood.addColorStop(0, 'rgba(58,40,28,0.98)');
    hood.addColorStop(1, 'rgba(18,11,8,1)');
    ctx.fillStyle = hood;
    ctx.beginPath();
    ctx.moveTo(-10, H + 10);
    ctx.lineTo(-10, H * 0.93);
    ctx.quadraticCurveTo(W * 0.5, H * 0.8, W + 10, H * 0.93);
    ctx.lineTo(W + 10, H + 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(244,194,107,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, H * 0.93);
    ctx.quadraticCurveTo(W * 0.5, H * 0.8, W + 10, H * 0.93);
    ctx.stroke();
    // vent lines
    ctx.strokeStyle = 'rgba(244,194,107,0.18)';
    ctx.lineWidth = 1;
    for (let i = -3; i <= 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(W / 2 + i * 26, H * 0.88 + Math.abs(i) * 3);
      ctx.lineTo(W / 2 + i * 44, H);
      ctx.stroke();
    }
    // windshield pillars
    ctx.fillStyle = 'rgba(16,10,7,0.96)';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(W * 0.055, 0); ctx.lineTo(W * 0.018, H); ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(W, 0); ctx.lineTo(W * 0.945, 0); ctx.lineTo(W * 0.982, H); ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(0, 0, W, H * 0.03);
    ctx.restore();

    // compass tape
    ctx.font = `600 ${Math.max(9, Math.round(H * 0.022))}px "IBM Plex Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,225,165,0.9)';
    const deg = ((th * 180) / Math.PI + 90 + 360) % 360; // 0 = north (up on the map)
    ctx.fillText(`${String(Math.round(deg) % 360).padStart(3, '0')}°`, W / 2, H * 0.075);
    const marks = [['N', 0], ['E', 90], ['S', 180], ['W', 270]];
    for (const [lab, d0] of marks) {
      let dlt = d0 - deg;
      dlt = ((dlt + 540) % 360) - 180;
      if (Math.abs(dlt) > 50) continue;
      const xx = W / 2 + Math.tan((dlt * Math.PI) / 180) * focal * 0.8;
      ctx.fillStyle = lab === 'N' ? 'rgba(255,120,90,0.95)' : 'rgba(255,225,165,0.8)';
      ctx.fillText(lab, xx, H * 0.115);
    }
    ctx.strokeStyle = 'rgba(255,225,165,0.7)';
    ctx.beginPath();
    ctx.moveTo(W / 2, H * 0.085);
    ctx.lineTo(W / 2, H * 0.095);
    ctx.stroke();
    // reticle
    ctx.strokeStyle = 'rgba(255,225,165,0.35)';
    ctx.beginPath();
    ctx.arc(W / 2, y0 + H * 0.18, 5, 0, TAU);
    ctx.stroke();

    // dashboard dials: speed (left) and fuel (right)
    const dial = (cx, cy, r, val, label, warn) => {
      ctx.save();
      ctx.translate(jx, jy);
      ctx.strokeStyle = 'rgba(244,194,107,0.28)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke();
      ctx.strokeStyle = warn ? 'rgba(255,90,60,0.95)' : 'rgba(255,205,120,0.95)';
      ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI * 0.85, Math.PI * (0.85 + 1.3 * clamp(val, 0, 1))); ctx.stroke();
      const na = Math.PI * (0.85 + 1.3 * clamp(val, 0, 1));
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = 'rgba(255,240,200,0.95)';
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(na) * r * 0.85, cy + Math.sin(na) * r * 0.85); ctx.stroke();
      ctx.fillStyle = 'rgba(255,225,165,0.8)';
      ctx.font = `600 ${Math.max(8, Math.round(H * 0.018))}px "IBM Plex Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, cy + r * 0.62);
      ctx.restore();
    };
    dial(W * 0.3, H * 0.955, H * 0.065, pl.speed / 205, 'SPD', false);
    dial(W * 0.7, H * 0.955, H * 0.065, g.reserve / 100, 'FUEL', g.reserve < 25);

    this._fpvTrails(0.016);
    this._drawFpvMap(F, g);
  }

  _drawFpvMap(F, g) {
    const mm = F.mm;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = clamp(Math.round(window.innerWidth * 0.2), 150, 240);
    const cssH = Math.round((cssW * this.h) / this.w);
    if (mm.width !== Math.round(cssW * dpr) || mm.height !== Math.round(cssH * dpr)) {
      mm.width = Math.round(cssW * dpr);
      mm.height = Math.round(cssH * dpr);
      mm.style.width = `${cssW}px`;
      mm.style.height = `${cssH}px`;
    }
    const c = F.mctx;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, cssW, cssH);
    const kx = cssW / this.w;
    const ky = cssH / this.h;
    const X = (x) => x * kx;
    const Y = (y) => y * ky;
    const pl = g.player;
    const t = this.time;
    c.fillStyle = 'rgba(14,8,5,0.82)';
    c.fillRect(0, 0, cssW, cssH);
    // wall
    c.fillStyle = 'rgba(90,70,74,0.8)';
    c.fillRect(X(this.w - this.wall.w), 0, X(this.wall.w), cssH);
    // grid
    c.strokeStyle = 'rgba(244,194,107,0.08)';
    c.lineWidth = 1;
    c.beginPath();
    for (let i = 1; i < 6; i += 1) { c.moveTo((cssW * i) / 6, 0); c.lineTo((cssW * i) / 6, cssH); }
    for (let i = 1; i < 4; i += 1) { c.moveTo(0, (cssH * i) / 4); c.lineTo(cssW, (cssH * i) / 4); }
    c.stroke();
    // rocks
    c.fillStyle = 'rgba(150,115,90,0.55)';
    for (const r of this.rockCircles || []) { c.beginPath(); c.arc(X(r.x), Y(r.y), Math.max(1.5, r.r * kx), 0, TAU); c.fill(); }
    // spice
    for (const s of this.spicePatches) {
      if (s.amount < 0.08) continue;
      c.fillStyle = `rgba(255,170,60,${0.4 + 0.5 * s.amount})`;
      c.beginPath(); c.arc(X(s.x), Y(s.y), Math.max(2, s.r * kx * 0.7), 0, TAU); c.fill();
    }
    // thumpers
    for (const th of this.thumpers) {
      const pr = ((t * 1.4) % 1);
      c.strokeStyle = `rgba(150,230,255,${0.8 * (1 - pr)})`;
      c.beginPath(); c.arc(X(th.x), Y(th.y), 2 + pr * 9, 0, TAU); c.stroke();
      c.fillStyle = '#9fe6ff';
      c.fillRect(X(th.x) - 1.5, Y(th.y) - 1.5, 3, 3);
    }
    // fremen + carryalls
    c.fillStyle = 'rgba(235,225,200,0.9)';
    for (const f of this.fremen) c.fillRect(X(f.x) - 1, Y(f.y) - 1, 2.2, 2.2);
    for (const cr of this.carryalls) {
      c.save();
      c.translate(X(cr.x), Y(cr.y));
      c.rotate(cr.heading || 0);
      c.fillStyle = cr.win ? '#8fd6a0' : 'rgba(255,255,255,0.8)';
      c.beginPath(); c.moveTo(4, 0); c.lineTo(-3, -2.8); c.lineTo(-3, 2.8); c.closePath(); c.fill();
      c.restore();
    }
    // worm sign: trails and tremors
    for (const w of this.worms) {
      const d = dist(w.x, w.y, pl.x, pl.y);
      const active = w.state === 'hunt' || w.state === 'rise' || w.state === 'surface' || w.state === 'lure';
      if (!active && d > 950) continue;
      const tr = F.trails.get(w.index) || [];
      if (tr.length > 1) {
        c.lineWidth = active ? 1.8 : 1.1;
        for (let i = 1; i < tr.length; i += 1) {
          const age = (t - tr[i].t) / 7;
          c.strokeStyle = active ? `rgba(255,80,60,${0.75 * (1 - age)})` : `rgba(255,170,90,${0.4 * (1 - age)})`;
          c.beginPath(); c.moveTo(X(tr[i - 1].x), Y(tr[i - 1].y)); c.lineTo(X(tr[i].x), Y(tr[i].y)); c.stroke();
        }
      }
      const pulse = (t * (active ? 1.6 : 0.8) + w.seed) % 1;
      c.strokeStyle = active ? `rgba(255,70,50,${0.9 * (1 - pulse)})` : `rgba(255,170,90,${0.55 * (1 - pulse)})`;
      c.lineWidth = 1.3;
      c.beginPath(); c.arc(X(w.x), Y(w.y), 3 + pulse * (active ? 14 : 10), 0, TAU); c.stroke();
      c.fillStyle = active ? '#ff4a36' : 'rgba(255,170,90,0.85)';
      c.beginPath(); c.arc(X(w.x), Y(w.y), active ? 3.2 : 2.2, 0, TAU); c.fill();
    }
    // noise ring
    c.setLineDash([3, 3]);
    c.strokeStyle = g.noise > 0.55 ? 'rgba(255,100,70,0.7)' : 'rgba(255,215,150,0.5)';
    c.lineWidth = 1;
    c.beginPath(); c.ellipse(X(pl.x), Y(pl.y), g.noiseR * kx, g.noiseR * ky, 0, 0, TAU); c.stroke();
    c.setLineDash([]);
    // you + view cone
    c.save();
    c.translate(X(pl.x), Y(pl.y));
    c.rotate(pl.heading);
    c.fillStyle = 'rgba(255,225,150,0.16)';
    c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 46, -0.75, 0.75); c.closePath(); c.fill();
    c.fillStyle = '#ffe9a8';
    c.beginPath(); c.moveTo(6, 0); c.lineTo(-4, -3.8); c.lineTo(-2, 0); c.lineTo(-4, 3.8); c.closePath(); c.fill();
    c.restore();
    // frame + label
    c.strokeStyle = 'rgba(244,194,107,0.6)';
    c.lineWidth = 1;
    c.strokeRect(0.5, 0.5, cssW - 1, cssH - 1);
    c.fillStyle = 'rgba(255,225,165,0.85)';
    c.font = '600 8.5px "IBM Plex Mono", monospace';
    c.textAlign = 'left';
    c.fillText('SEISMIC MAP · WORM SIGN', 6, 11);
  }

  _camSky() {
    const key = Math.round((this.nightT || 0) * 40);
    if (key === this._camSkyKey) return;
    this._camSkyKey = key;
    const st = document.documentElement.style;
    const p = this.pal;
    const c = (a) => `rgb(${Math.round(a[0])},${Math.round(a[1])},${Math.round(a[2])})`;
    st.setProperty('--cam-sky-top', c(p.skyTop));
    st.setProperty('--cam-haze', c(mix(p.skyBot, p.haze, 0.55)));
  }

  _camApply(str, org) {
    if (str) {
      this._camSky();
      if (!this._camHaze) {
        this._camHaze = document.createElement('div');
        this._camHaze.className = 'cam-haze';
        this._camHaze.setAttribute('aria-hidden', 'true');
        document.body.appendChild(this._camHaze);
      }
    }
    if (!this._camEls) this._camEls = [this.canvas, document.getElementById('spice-canvas')].filter(Boolean);
    for (const el of this._camEls) {
      el.style.transform = str;
      el.style.transformOrigin = org;
    }
    document.documentElement.classList.toggle('cam-on', !!str);
  }

  /* harvester engine bed: loud and pitch-following for your crawler, a distant chug in Dune mode */
  _updateEngineAudio(dt) {
    const a = this.audio;
    if (!a || !a.setEngine) return;
    this._engT = (this._engT || 0) - dt;
    if (this._engT > 0) return;
    this._engT = 0.12;
    const g = this.game;
    let level = 0;
    let pitch = 0.4;
    if (g && !g.over && !g.dropping) {
      const spd = Math.min(1.6, g.player.speed / 118);
      level = 0.3 + spd * 0.4 + (g.harvesting ? 0.22 : 0);
      pitch = spd;
    } else if (this.duneActive && this.sceneVisible) {
      level = 0.16;
      pitch = 0.45;
    }
    a.setEngine(level, pitch);
  }

  _updateRaids(dt) {
    if (this.game) {
      this._updateGame(dt);
      return;
    }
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
      (h) => !h.leaving && !h.arriving && !h.carried && !h.hunted && !h.charge && h.fade > 0.9
    );
    if (!free.length) return;
    const h = pick(free);
    const edge = (Math.random() * 4) | 0;
    const m = 24;
    let x;
    let y;
    if (edge === 0) { x = rand(this.w * 0.15, this.w * 0.85); y = 70; }
    else if (edge === 1) { x = this.w - m; y = rand(130, this.h - 60); }
    else if (edge === 2) { x = rand(this.w * 0.15, this.w * 0.85); y = this.h - 20; }
    else { x = m; y = rand(130, this.h - 60); }
    const party = { h, planted: false, id: (this._partySeq = (this._partySeq || 0) + 1) };
    const n = 3 + ((Math.random() * 2) | 0);
    for (let i = 0; i < n; i += 1) {
      this.fremen.push({
        x: x + rand(-18, 18),
        y: y + rand(-18, 18),
        heading: 0,
        speed: rand(34, 46),
        phase: rand(0, TAU),
        state: 'approach',
        t: 0,
        party,
        lead: i === 0,
        fade: 1,
        seed: rand(0, 100),
      });
    }
    this.onWormSign('FREMEN RAID');
    this.onToast(`FREMEN RAIDERS CLOSE ON ${h.repo.name.toUpperCase()}`, 'warn');
  }

  _updateFremen(dt) {
    for (let i = this.fremen.length - 1; i >= 0; i -= 1) {
      const f = this.fremen[i];
      const party = f.party;
      const h = party.h;
      f.t += dt;
      f.phase += dt * (f.state === 'flee' ? 1.6 : 1);

      if (f.state === 'approach') {
        if (!h || !this.harvesters.includes(h) || h.leaving) {
          f.state = 'flee';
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
          f.state = 'plant';
          f.t = 0;
        }
      } else if (f.state === 'plant') {
        if (party.game && f.lead && !party.planted && this.game && !this.game.over) {
          party.planted = true;
          const g = this.game;
          const stolen = Math.min(g.spice, Math.max(12, g.spice * 0.3));
          g.spice -= stolen;
          g.reserve = Math.max(8, g.reserve - 12);
          g.stun = 2.2;
          h.speed = 0;
          this.shake = Math.max(this.shake || 0, 6);
          this._burst(h.x, h.y, 26, [this.pal.accent, this.pal.accentSoft], 120);
          this._ring(h.x, h.y, 120, this.pal.accent, 1.0, 1.4);
          this.onWormSign('RAIDERS STRIKE · SPICE STOLEN');
          this.onToast(stolen > 1 ? `FREMEN STOLE ${Math.round(stolen)} SPICE AND STUNNED YOUR CRAWLER` : 'FREMEN STUNNED YOUR CRAWLER', 'danger');
          if (this.audio) this.audio.sfx('breach');
        }
        if (!party.game && f.lead && f.t > 1.3 && !party.planted && h && this.harvesters.includes(h)) {
          party.planted = true;
          h.charge = { t: 0, dur: 2.8 };
          this.onWormSign('CHARGE PLANTED');
          this.onToast(`CHARGE PLANTED ON ${h.repo.name.toUpperCase()}`, 'danger');
          this._ring(h.x, h.y, 70, this.pal.accent, 0.9, 1.4);
          if (this.duneActive && Math.random() < 0.55) this._dispatchRescue(h, 2.6);
        }
        if (f.t > 1.7) {
          f.state = 'flee';
          f.t = 0;
        }
      } else {
        // run for the nearest edge and vanish into the dunes
        if (f.fleeAng === undefined) {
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

    // planted charges tick down on their harvesters
    for (const h of this.harvesters) {
      if (!h.charge) continue;
      h.charge.t += dt;
      if (h.carried) {
        // the Carryall lifted it clear: the charge is shaken loose and blows on the sand
        h.charge = null;
        this._burst(h.x, h.y, 30, [this.pal.accent, this.pal.accentSoft], 150);
        this._ring(h.x, h.y, 120, this.pal.accent, 1, 1.6);
        this.onWormSign('CHARGE DROPPED');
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
    if (this.audio) this.audio.sfx('breach');
    if (this.duneActive) {
      this._devourHarvester(h, { x, y });
    } else {
      h.stunT = 8;
      this.onWormSign('HARVESTER DISABLED');
      this.onToast(`${h.repo.name.toUpperCase()} DISABLED BY FREMEN · REPAIRS UNDERWAY`, 'danger');
    }
  }

  _updateCarryalls(dt) {
    for (let i = this.carryalls.length - 1; i >= 0; i -= 1) {
      const c = this.carryalls[i];
      c.t += dt;
      c.rotor += dt * 34;
      const h = c.h;

      if (c.state === 'wait') {
        c.wait -= dt;
        if (c.wait <= 0) {
          c.state = 'rin';
          c.t = 0;
        }
        continue;
      }

      if (c.state === 'rin' || c.state === 'hook') {
        if (!h || !this.harvesters.includes(h)) {
          c.state = 'out';
          c.t = 0;
          continue;
        }
        const dx = h.x - c.x;
        const dy = h.y - c.y;
        const d = Math.hypot(dx, dy) || 1;
        c.heading += clamp(angleDiff(c.heading, Math.atan2(dy, dx)), -4 * dt, 4 * dt);
        if (c.state === 'rin') {
          const sp = Math.min(c.speed, 90 + d * 2.2);
          c.x += (dx / d) * sp * dt;
          c.y += (dy / d) * sp * dt;
          c.alt = Math.max(0.35, c.alt - dt * 0.2);
          if (d < 26) {
            c.state = 'hook';
            c.t = 0;
            if (c.win && this.game) {
              this.game.extract = 'lift';
              this.onWormSign('HOOKED · HOLD STILL');
            }
          }
        } else {
          const k = Math.min(1, dt * 7);
          c.x += dx * k;
          c.y += dy * k;
          c.alt = Math.max(0.2, 0.4 - c.t * 0.25);
          if (c.t >= 0.8 && c.win) {
            h.carried = c;
            h.fade = 1;
            if (h.hunted) h.hunted.prey = null;
            h.hunted = null;
            this._ring(h.x, h.y, 160, this.pal.accentSoft, 1.2, 1.6);
            c.state = 'out';
            c.t = 0;
            this._gameWin();
            continue;
          }
          if (c.t >= 0.8 && c.evac) {
            // evacuation: the crawler is simply lifted away over the Harkonnen wall
            h.carried = c;
            h.fade = 1;
            if (h.hunted) h.hunted.prey = null;
            h.hunted = null;
            this._ring(h.x, h.y, 120, this.pal.accentSoft, 1.1, 1.4);
            c.state = 'out';
            c.t = 0;
            continue;
          }
          if (c.t >= 0.8) {
            h.carried = c;
            h.fade = 1;
            if (h.hunted) h.hunted.prey = null;
            h.hunted = null;
            this.duneScore.saved += 1;
            this.onToast(`SAVED · ${h.repo.name.toUpperCase()} LIFTED FROM THE SAND`, 'success');
            this.onWormSign('HARVESTER SAVED');
            this._ring(h.x, h.y, 150, this.pal.accentSoft, 1.2, 1.6);
            const spot = this._safeDropPoint(h);
            c.tx = spot.x;
            c.ty = spot.y;
            c.state = 'carry';
            c.t = 0;
            this._emitStats(true);
          }
        }
        continue;
      }

      if (c.state === 'carry') {
        const dx = c.tx - c.x;
        const dy = c.ty - c.y;
        const d = Math.hypot(dx, dy) || 1;
        c.heading += clamp(angleDiff(c.heading, Math.atan2(dy, dx)), -2.2 * dt, 2.2 * dt);
        c.alt = Math.min(0.9, 0.2 + c.t * 0.9);
        const sp = Math.min(250, 50 + d * 1.1);
        c.x += (dx / d) * sp * dt;
        c.y += (dy / d) * sp * dt;
        if (d < 14) {
          c.state = 'lower';
          c.t = 0;
        }
        continue;
      }

      if (c.state === 'in') {
        const dx = c.tx - c.x;
        const dy = c.ty - c.y;
        const d = Math.hypot(dx, dy);
        const sp = Math.min(c.speed, 38 + d * 0.95);
        if (d > 5) {
          c.x += (dx / d) * sp * dt;
          c.y += (dy / d) * sp * dt;
        }
        if (d < 12) {
          c.state = 'lower';
          c.t = 0;
        }
      } else if (c.state === 'lower') {
        const dur = c.lowerDur || 3.4;
        const k = Math.min(1, c.t / dur);
        c.alt = 1 - k * k * (3 - 2 * k);
        c.x = c.tx + Math.sin(c.t * 1.7 + c.seed) * 3.5;
        c.y = c.ty + Math.cos(c.t * 1.3 + c.seed) * 2.5;
        // rotor downwash blows sand out from under the craft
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
              puff: true,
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
          c.state = 'out';
          c.t = 0;
        }
      } else {
        c.alt = Math.min(1, c.t / 2.6);
        const sp = 40 + c.t * 120;
        // always head home: out over the Harkonnen wall on the right
        const home = Math.atan2(this.wall.padY - c.y, this.w + 460 - c.x);
        c.heading += clamp(angleDiff(c.heading, home), -1.6 * dt, 1.6 * dt);
        c.x += Math.cos(c.heading) * sp * dt;
        c.y += Math.sin(c.heading) * sp * dt;
        if (c.x > this.w + 420 || c.y < -420 || c.y > this.h + 420 || c.x < -420) {
          if ((c.evac || c.win) && c.h) this._removeHarvester(c.h);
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
    // fuselage + four swept wings, facing +x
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

      // lift cables down to the slung harvester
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

      // wings
      ctx.fillStyle = hull;
      ctx.strokeStyle = rgba(p.duneLight, 0.4);
      ctx.lineWidth = 1.2;
      this._carryallShape(ctx);
      ctx.fill();
      ctx.stroke();

      // fuselage highlight + canopy
      ctx.beginPath();
      ctx.ellipse(-2, -3, 52, 3.4, 0, 0, TAU);
      ctx.fillStyle = hullLit;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(46, 0, 9, 5.5, 0, 0, TAU);
      ctx.fillStyle = rgba(p.glow, 0.5);
      ctx.fill();

      // four lift rotors at the wing tips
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

      // tail beacon
      const blink = Math.max(0, Math.sin(this.time * 5 + c.seed));
      ctx.beginPath();
      ctx.arc(-60, 0, 2.2, 0, TAU);
      ctx.fillStyle = rgba(p.accent, 0.35 + blink * 0.65);
      ctx.fill();
      ctx.restore();
    }
  }

  _rotateCast() {
    if (this.game) return;
    if (!this.roster.length) return;
    const target = this._castSize();
    const now = performance.now();
    const activeNames = new Set();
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
    const existing = this.harvesters.find((h) => h.repo.name === repo.name);
    if (existing) {
      existing.leaving = false;
      return existing;
    }
    if (!this.roster.some((r) => r.name === repo.name)) this.roster.push(repo);
    const index = this.harvesters.length;
    const h = this._makeHarvester(repo, index, null);
    // Arrive somewhere visible, away from the edges.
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
    const next = theme === 'night' ? 1 : 0;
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
      if (this.game) this.endGame();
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
        width: 1,
      });
    }
    this.onModeChange(this.armed);
  }

  setHighlight(name, ms = 5000) {
    this.highlight = { name, until: performance.now() + ms };
  }

  placeThumper(x, y) {
    x = clamp(x, 46, this.w - this.wall.w - 70);
    y = clamp(y, 96, this.h - 36);

    if (this.thumpers.length >= CONFIG.maxThumpers) {
      const oldest = this.thumpers.shift();
      this._burst(oldest.x, oldest.y, 18, [this.pal.duneMid, this.pal.duneLight], 70);
      this.onToast('Oldest thumper reclaimed by the sand.', 'warn');
    }

    this.thumperSeq += 1;
    const thumper = {
      id: this.thumperSeq,
      x,
      y,
      t: 0,
      life: CONFIG.thumperLifetime / 1000,
      phase: rand(0, 1),
      warned: false,
      hover: false,
    };
    this.thumpers.push(thumper);
    this._ring(x, y, 150, this.pal.accentSoft, 1.4);
    this._burst(x, y, 28, [this.pal.duneLight, this.pal.duneMid, this.pal.accentSoft], 110);
    this.shake = Math.max(this.shake, 4);
    if (this.audio) {
      this.audio.unlock();
      this.audio.sfx('thumper');
      this.audio.sfx('drop');
    }
    this.onToast(`THUMPER ${String(thumper.id).padStart(2, '0')} PLANTED · VIBRATION ONLINE`, 'success');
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
    if (key === 'quality') {
      // 'auto' hands control back to the frame-rate tuner; 0/1/2 pin the level
      if (value === 'auto') {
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
    if (key === 'accent' || key === 'tone') {
      // force the palette to rebuild with the new tint
      this.palT = -1;
      this.pal = this._palette(this.nightT);
      this._gradKey = null;
      this._skyKey = null;
      this._moonKey = null;
      this._hazeKey = null;
      if (this._buildRelief) this._draw();
    }
  }

  /* explore-section triggers */
  raid() {
    this.raidTimer = 0;
    if (this.harvesters.length < 3) {
      this.onToast('Too few crawlers on the dunes to raid.', 'warn');
      return;
    }
    this._spawnRaid();
  }

  callHunt() {
    // make sure a worm is eligible: in the main desert only ridden worms hunt
    const w = this.worms.find((x) => x.state === 'roam' && (this.duneActive || x.rider)) || null;
    if (!w) {
      this.onToast('The worms are busy. Try again in a moment.', 'warn');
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
        y: y - Math.sin(worm.heading) * j * 3.6,
      });
    }
    worm.trail = [];
    worm.state = 'surface';
    worm.stateT = 0;
    worm.cooldown = 0;
    worm.mawTarget = 1;
    worm.lure = null;
    this.shake = 10;
    this._ring(x, y, 220, this.pal.accent, 2.2);
    this._burst(x, y, 70, [this.pal.duneMid, this.pal.duneLight, this.pal.accentSoft], 180);
    if (this.audio) this.audio.sfx('breach');
    this.onWormSign('SURFACE BREACH');
    this.onToast('SHAI-HULUD RISING · DO NOT APPROACH', 'danger');
    this._emitStats(true);
  }

  gust() {
    const dir = Math.random() > 0.5 ? 1 : -1;
    this.gustT = 1.5;
    this.gustDir = dir;
    // Kick the sand itself, not just the airborne dust.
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
        glow: false,
      });
    }
    this.shake = Math.max(this.shake, 2);
    if (this.audio) this.audio.sfx('whoosh');
    this.onToast('WIND READ · THE DUNES SHIFT', 'info');
  }

  destroy() {
    this.running = false;
    cancelAnimationFrame(this._raf);
    window.removeEventListener('resize', this._onResize);
    document.removeEventListener('visibilitychange', this._onVisibility);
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
      const d = Math.sqrt(d2) || 0.001;
      const f = 1 - d / radius;
      const nx = gx / d;
      const ny = gy / d;
      // sweep grains along the pointer path, with an outward curl around the cursor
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
          glow: Math.random() < 0.22,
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
    // a long gap starts a fresh stroke so we never draw a line across a jump
    g.push({ x, y, age: 0, brk: !last || Math.hypot(x - last.x, y - last.y) > 120 });
    if (g.length > 110) g.shift();
  }

  /* Long, steady, straight pointer strokes sound like a thumper: the worms notice. */
  _trackRhythm(x, y, dx, dy) {
    const r = this.rhythm;
    const m = Math.hypot(dx, dy);
    if (m < 2) return;
    const a = Math.atan2(dy, dx);
    if (r.ang === null) r.ang = a;
    const diff = Math.abs(angleDiff(r.ang, a));
    r.ang += angleDiff(r.ang, a) * 0.12;
    if (diff > 0.7) r.dist *= 0.35;
    else r.dist += m;
    r.last = this.time;
    r.x = x;
    r.y = y;
    if (r.dist > 650 && !r.warned) {
      r.warned = true;
      this.onWarn(true);
      this.onWormSign('RHYTHM DETECTED');
      this.onToast('WARNING · STEADY MOVEMENT SOUNDS LIKE A THUMPER · THE WORMS ARE COMING', 'danger');
      if (this.audio) this.audio.sfx('rumble');
    }
    if (r.dist > 650) r.lureUntil = this.time + 6;
  }

  _updateRhythm() {
    const r = this.rhythm;
    // standing still, or leaving the window, quietens the sand
    if (r.dist > 0 && this.time - r.last > 0.6) r.dist = Math.max(0, r.dist - 30);
    if (r.warned && r.dist < 250 && this.time > r.lureUntil) {
      r.warned = false;
      this.onWarn(false);
    }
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
    ctx.lineCap = 'butt'; // butt caps: overlapping round caps leave visible beads at chunk joints
    ctx.lineJoin = 'round';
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
      // raised berms of displaced sand on both sides
      trace(0, 0);
      ctx.strokeStyle = rgba(p.duneLight, 0.15 * k);
      ctx.lineWidth = 24;
      ctx.stroke();
      // the trench itself
      ctx.strokeStyle = rgba(p.shadow, 0.26 * k);
      ctx.lineWidth = 9;
      ctx.stroke();
      // lit lower wall, shaded upper wall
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
        glow: Math.random() < 0.4,
      });
    }
    if (!pit.bloom && pit.t > 1.5) {
      pit.bloom = true;
      this._ring(pit.x, pit.y, 140, this.pal.accentSoft, 1.2, 1.6);
      this.onToast('SPICE STIRS BENEATH · KEEP DIGGING OR RELEASE', 'info');
    }
    if (!pit.summoned && pit.t > 3) {
      pit.summoned = true;
      this._ring(pit.x, pit.y, 240, this.pal.accent, 1.6, 2);
      this.shake = Math.max(this.shake, 4);
      this.onWormSign('DEEP VIBRATION');
      if (this.audio) this.audio.sfx('rumble');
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
    // outward blast of grains
    for (const g of this.grains) {
      const dx = g.x - pit.x;
      const dy = g.y - pit.y;
      const d = Math.hypot(dx, dy);
      if (d < pit.r * 3.2 && d > 1) {
        const f = 1 - d / (pit.r * 3.2);
        g.vx += (dx / d) * 520 * f * power;
        g.vy += (dy / d) * 520 * f * power;
        g.hot = Math.max(g.hot, 0.4 + f * 0.6);
      }
    }
    if (pit.bloom) {
      this.spicePatches.push(this._makeSpice(pit.x, pit.y, 0.85 + power * 0.3));
      if (this.spicePatches.length > 16) this.spicePatches.shift();
      this.onToast('SPICE BLOOM UNEARTHED', 'success');
    }
    if (pit.summoned) {
      const worm = this.worms.filter((w) => w.state === 'roam').sort((a, b) => dist(a.x, a.y, pit.x, pit.y) - dist(b.x, b.y, pit.x, pit.y))[0];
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
        worm.state = 'surface';
        worm.stateT = 0;
        worm.mawTarget = 1;
        worm.cooldown = rand(4, 7);
        worm.speed = 0;
        this.onWormSign('SHAI-HULUD ANSWERS THE DIGGING');
        this.onToast('YOU DUG TOO DEEP · SHAI-HULUD SURFACES', 'danger');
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
    // funnel walls
    const funnel = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 1.3);
    funnel.addColorStop(0, 'rgba(14,5,2,0.85)');
    funnel.addColorStop(0.45, rgba(p.shadow, 0.5));
    funnel.addColorStop(0.85, rgba(p.duneMid, 0.14));
    funnel.addColorStop(1, rgba(p.duneMid, 0));
    ctx.fillStyle = funnel;
    ctx.beginPath();
    ctx.arc(0, 0, R * 1.3, 0, TAU);
    ctx.fill();
    // lit rim top-left, shaded bottom-right
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, R, Math.PI * 0.95, Math.PI * 1.75);
    ctx.strokeStyle = rgba(p.duneLight, 0.55);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, R, -0.1, Math.PI * 0.75);
    ctx.strokeStyle = rgba(p.shadow, 0.5);
    ctx.stroke();
    // spiral sand rivulets draining into the pit
    ctx.lineWidth = 1;
    ctx.strokeStyle = rgba(p.duneLight, 0.3);
    for (let k = 0; k < 6; k += 1) {
      ctx.beginPath();
      for (let st = 0; st <= 12; st += 1) {
        const f = st / 12;
        const ang = (k / 6) * TAU + f * 2.6 - this.time * 1.4;
        const rad = R * (1.15 - f * 1.05);
        if (st === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      ctx.stroke();
    }
    // glow of spice stirring below
    if (pit.t > 0.8) {
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.3, 0, TAU);
      ctx.fillStyle = rgba(p.accent, clamp((pit.t - 0.8) * 0.4, 0, 0.6) * (0.7 + 0.3 * Math.sin(this.time * 9)));
      ctx.fill();
    }
    ctx.restore();

    // charge ring: bloom at 1.5s, worm call at 3s
    ctx.save();
    ctx.lineCap = 'round';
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
      width,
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
        glow: Math.random() < 0.16,
      });
    }
    if (this.particles.length > 1000) this.particles.splice(0, this.particles.length - 1000);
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
        glow: true,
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
    if (Math.abs(t - this.palT) < 0.002 && this.pal) return this.pal;
    this.palT = t;
    return this._tintPalette({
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
      haze: mix(DAY.haze, NIGHT.haze, t),
    });
  }

  /* user-chosen accent colour and sand tone (command deck) */
  _tintPalette(p) {
    const tone = this.opts && this.opts.tone;
    if (tone) {
      const k = tone.k;
      p.duneLight = mix(p.duneLight, tone.c, k);
      p.duneMid = mix(p.duneMid, tone.c, k);
      p.duneDark = mix(p.duneDark, tone.c, k * 0.7);
      p.skyBot = mix(p.skyBot, tone.c, k * 0.6);
      p.haze = mix(p.haze, tone.c, k * 0.5);
      p.grain = p.grain.map((c) => mix(c, tone.c, k));
    }
    const acc = this.opts && this.opts.accent;
    if (acc) {
      p.accent = acc.a;
      p.accentSoft = acc.s;
      p.glow = mix(p.glow, acc.a, 0.7);
    }
    return p;
  }

  _updateTheme(dt) {
    if (this.nightT !== this.nightTarget) {
      this.nightElapsed += dt;
      const raw = clamp(this.nightElapsed / this.nightDur, 0, 1);
      // easeInOutCubic: slow lift-off, long glide, soft landing
      const eased = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      this.nightT = raw >= 1 ? this.nightTarget : lerp(this.nightFrom, this.nightTarget, eased);
      this.pal = this._palette(this.nightT);
      if (raw >= 1) this.nightT = this.nightTarget;
    }
    // occasional shooting stars on deep-night skies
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
    this.wind = (10 + Math.sin(this.time * 0.17) * 5 + Math.sin(this.time * 0.041 + 1.2) * 4) * this.opts.windScale * (1 + this.stormK * 2.5);
  }

  _updateGrains(dt) {
    this.gustT = Math.max(0, this.gustT - dt);
    const gustPush = this.gustT > 0 ? this.gustT * this.gustDir * 120 : 0;
    const windX = this.wind * 1.1 + gustPush;
    const windY = Math.sin(this.time * 0.22) * 2.2;
    const p = this.pointer;
    // Sand stirs under the pointer anywhere on the page, not just in the hero.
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
          g.vx += (dx / d) * 520 * f * f * dt;
          g.vy += (dy / d) * 520 * f * f * dt;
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
          // drawn inward along a swirl, like sand draining into a sinkhole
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
      if (sp2 > 250000) {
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

    // Slow wind-driven sand streaks curving over the dunes.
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

    // a little airborne dust so the desert always breathes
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
        glow: false,
      });
      if (this.particles.length > 1000) this.particles.shift();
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
    if (typeof window === 'undefined' || !window.dispatchEvent) return;
    try {
      window.dispatchEvent(
        new CustomEvent('arrakis:spice', {
          detail: { x, y, count, power },
        })
      );
    } catch {
      /* older browsers without CustomEvent constructor */
    }
  }

  _duneClash() {
    if (this.game) return;
    if (!this.harvesters.length || !this.worms.length) return;
    const active = this.harvesters.filter((h) => !h.leaving && !h.arriving && !h.carried && !h.hunted);
    if (!active.length) return;
    const h = pick(active);
    let worm = null;
    let wd = Infinity;
    for (const w of this.worms) {
      if (w.state === 'rise' || w.state === 'surface' || w.state === 'hunt') continue;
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
        y: y - Math.sin(worm.heading) * j * 3.6,
      });
    }
    worm.trail = [];
    worm.state = 'surface';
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
    if (this.audio) this.audio.sfx('rumble');
    this.onWormSign('SHAI-HULUD STRIKES');
    this.onToast(`SHAI-HULUD SURFACES BESIDE ${h.repo.name.toUpperCase()}`, 'danger');

    if (Math.random() < 0.55) {
      const bloom = this._makeSpice(x + rand(-28, 28), y + rand(-22, 22), rand(0.82, 1.15));
      this.spicePatches.push(bloom);
      if (this.spicePatches.length > 16) this.spicePatches.shift();
    }
  }

  _startHunt() {
    if (this.game) return;
    if (this.worms.filter((w) => w.state === 'hunt' || (w.state === 'rise' && w.targetHarvester)).length >= 2) return;
    const free = this.harvesters.filter(
      (h) => !h.leaving && !h.arriving && !h.carried && !h.hunted && !h.charge && h.fade > 0.9
    );
    if (free.length < 2) return;
    const h = pick(free);
    let worm = null;
    let wd = Infinity;
    for (const w of this.worms) {
      if (w.state !== 'roam') continue;
      if (!this.duneActive && !w.rider) continue; // in the main desert only ridden worms hunt
      const d = dist(w.x, w.y, h.x, h.y);
      if (d < 300) continue; // keep the chase fair: the prey needs a head start
      if (d < wd) {
        wd = d;
        worm = w;
      }
    }
    if (!worm) return;
    worm.state = 'hunt';
    worm.stateT = 0;
    worm.prey = h;
    worm.lure = null;
    h.hunted = worm;
    h.panic = Math.max(h.panic, 3);
    this.onWormSign(worm.rider ? 'A RIDER TURNS THE WORM' : 'SHAI-HULUD IS HUNTING');
    this.onToast(
      worm.rider
        ? `FREMEN RIDER DIRECTS SHAI-HULUD AT ${h.repo.name.toUpperCase()}`
        : `HUNT · SHAI-HULUD CLOSES ON ${h.repo.name.toUpperCase()}`,
      'danger'
    );
    if (this.audio) this.audio.sfx('rumble');
    this.shake = Math.max(this.shake, 4);

    // Most of the time a Carryall answers the distress call; timing decides if it is in time.
    if (Math.random() < 0.82) {
      const etaWorm = wd / 168;
      this._dispatchRescue(h, etaWorm);
    }
  }

  _dispatchRescue(h, etaWorm) {
    const edges = [
      [h.x, -1],
      [this.w - h.x, 1],
    ];
    void (h.x < this.w - h.x);
    const sx = this.w + 340;
    const sy = clamp(this.wall.padY + rand(-120, 120), 40, this.h - 40);
    void edges;
    const speed = 340;
    const D = dist(sx, sy, h.x, h.y);
    // the prey flees, so the real strike comes later than the straight-line estimate
    const wait = Math.max(0, etaWorm * 1.25 + rand(-1.0, 1.5) - D / speed);
    const heading = Math.atan2(h.y - sy, h.x - sx);
    this.carryalls.push({
      x: sx,
      y: sy,
      heading,
      tx: h.x,
      ty: h.y,
      alt: 1,
      state: 'wait',
      wait,
      t: 0,
      speed,
      rotor: rand(0, TAU),
      dustT: 0,
      seed: rand(0, 100),
      lowerDur: 2.2,
      rescue: true,
      h,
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
    if (h.player) {
      this._gameOver('devoured', w);
      return;
    }
    const idx = this.harvesters.indexOf(h);
    if (idx >= 0) this.harvesters.splice(idx, 1);
    this.repos = this.repos.filter((r) => r.name !== h.repo.name);
    if (this.hoverRepo === h.repo) {
      this.hoverRepo = null;
      this.onHover(null);
    }
    h.hunted = null;
    for (const c of this.carryalls) {
      if (c.h === h && c.rescue && c.state !== 'carry' && c.state !== 'lower' && c.state !== 'out') {
        c.state = 'out';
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
    if (this.audio) this.audio.sfx('breach');
    this.onToast(`HARVESTER LOST · ${h.repo.name.toUpperCase()}`, 'danger');
    this.onWormSign('HARVESTER LOST');
    this._emitStats(true);
  }

  /* ------------------------------------------------------------
     survival mini-game: one harvester, noise-hunting worms, spice to stay alive,
     a day/night cycle and sandstorms that cut visibility
     ------------------------------------------------------------ */

  _removeHarvester(h) {
    const idx = this.harvesters.indexOf(h);
    if (idx >= 0) this.harvesters.splice(idx, 1);
    this.repos = this.repos.filter((r) => r.name !== h.repo.name);
    if (this.hoverRepo === h.repo) {
      this.hoverRepo = null;
      this.onHover(null);
    }
  }

  startGame(opts) {
    const fresh = !!(opts && opts.fresh);
    if (this.game && !this.game.over) return false;
    if (this.game) this.endGame(false);
    if (!this.duneActive) return false;
    this.setArmed(false);
    this.fremen.length = 0;
    // choose the crawler nearest the middle of the desert, or make one if none are left
    let free = fresh ? [] : this.harvesters.filter((h) => !h.leaving && !h.arriving && !h.carried && !h.hunted && !h.charge && !(h.stunT > 0));
    free.sort((a, b) => dist(a.x, a.y, this.w * 0.42, this.h * 0.55) - dist(b.x, b.y, this.w * 0.42, this.h * 0.55));
    let player = free[0];
    let dropping = false;
    if (!player && fresh && this.repos.length + 1 > 0) {
      const pool = (this._castArgs && this._castArgs[0]) || this.repos;
      const repo = pool.length ? pick(pool) : { name: 'player', language: 'JavaScript', stars: 0, size: 100 };
      // never two crawlers with the same name
      this.harvesters = this.harvesters.filter((h) => h.repo.name !== repo.name);
      this.repos = this.repos.filter((r) => r.name !== repo.name);
      player = this._spawnArrival(repo);
      dropping = !!(player && player.arriving && player.carried);
    }
    if (!player) {
      const repo = (this.roster && this.roster[0]) || { name: 'player', language: 'JavaScript', stars: 0, size: 100 };
      player = this._makeHarvester(repo, 0, null);
      player.x = this.w * 0.42;
      player.y = this.h * 0.55;
      this.harvesters.push(player);
      if (!this.repos.some((r) => r.name === repo.name)) this.repos.push(repo);
    }
    player.player = true;
    player.speed = 0;
    player.hunted = null;
    player.size = 0.86;
    this.worms.forEach((w) => {
      if (w.prey) w.prey.hunted = null;
      if (w.state === 'hunt' || w.state === 'lure') {
        w.prey = null;
        w.state = 'roam';
        w.cooldown = 3;
      }
    });
    // every other harvester is airlifted away over the Harkonnen wall
    let i = 0;
    for (const h of this.harvesters.slice()) {
      if (h === player) continue;
      if (h.carried || h.arriving || h.charge || h.stunT > 0) {
        h.leaving = true;
        continue;
      }
      const sy = clamp(this.wall.padY + rand(-130, 130), 40, this.h - 40);
      const sx = this.w + 340;
      this.carryalls.push({
        x: sx,
        y: sy,
        heading: Math.atan2(h.y - sy, h.x - sx),
        tx: h.x,
        ty: h.y,
        alt: 1,
        state: 'wait',
        wait: 0.4 + i * 0.55,
        t: 0,
        speed: 330,
        rotor: rand(0, TAU),
        dustT: 0,
        seed: rand(0, 100),
        lowerDur: 2.2,
        rescue: true,
        evac: true,
        h,
      });
      i += 1;
    }
    this.game = {
      player,
      over: false,
      time: 0,
      grace: 7,
      reserve: 100,
      spice: 0,
      cap: 1000,
      stun: 0,
      raidT: rand(40, 60),
      dropping,
      extract: null,
      thumpers: 3,
      thumperBank: 0,
      armed: false,
      boostT: 0,
      boostCd: 0,
      noise: 0.15,
      noiseR: 150,
      harvesting: false,
      keys: {},
      steer: null,
      activeWorms: 1,
      wormSpeed: 1,
      stormIn: 38,
      storm: 'clear',
      stormT: 0,
      origNight: this.nightTarget,
      isNight: false,
      hudT: 0,
      ensureT: 0,
      streaks: Array.from({ length: 70 }, () => ({ y: Math.random(), x: Math.random(), s: 0.6 + Math.random(), l: 40 + Math.random() * 90 })),
      result: null,
    };
    this.stormK = 0;
    this._gameEnsureSpice(true);
    this.thumpers.length = 0;
    this.onWormSign('EVACUATION · YOU ARE ALONE');
    this.onToast('THE CARRYALLS TAKE THE OTHER CRAWLERS · YOU ARE ALONE ON THE SAND', 'warn');
    this.onGame(this._gameState());
    return true;
  }

  endGame(restore = true) {
    const g = this.game;
    if (!g) return;
    this.game = null;
    this.stormK = 0;
    this.carryalls.forEach((c) => { if (c.win) c.state = 'out'; });
    if (g.player) {
      g.player.player = false;
      g.player.hunted = null;
    }
    this.worms.forEach((w) => {
      if (w.state === 'hunt') {
        w.prey = null;
        w.state = 'roam';
        w.cooldown = 3;
      }
    });
    this.setTheme(g.origNight ? 'night' : 'day');
    this.onGameEnd(null);
    if (!restore) return;
    // the Carryalls bring the rest of the cast back in
    const args = this._castArgs;
    if (args && this.duneActive) {
      const list = args[0].slice(0, this._castSize());
      const have = new Set(this.harvesters.map((h) => h.repo.name));
      let n = 0;
      list.forEach((repo) => {
        if (have.has(repo.name)) return;
        window.setTimeout(() => {
          if (!this.game && this.harvesters.length < this._castSize()) this._spawnArrival(repo);
        }, 600 + n * 700);
        n += 1;
      });
    }
  }

  gameKey(e, down) {
    const g = this.game;
    if (!g || g.over) return false;
    const k = e.key.toLowerCase();
    const map = { w: 'u', arrowup: 'u', s: 'd', arrowdown: 'd', a: 'l', arrowleft: 'l', d: 'r', arrowright: 'r', shift: 'b' };
    if (map[k]) {
      g.keys[map[k]] = down;
      return true;
    }
    if (down && (k === 't' || k === ' ')) {
      if (k === ' ') return true;
      this.gamePlant(this.pointer.x, this.pointer.y);
      return true;
    }
    return false;
  }

  gameArm() {
    const g = this.game;
    if (!g || g.over) return;
    g.armed = !g.armed;
    this.onToast(g.armed ? 'TAP THE SAND TO DROP A THUMPER' : 'THUMPER DISARMED', 'info');
  }

  gamePlant(x, y) {
    if (this.cam.mode === 'fpv' && this.game && this.game.player) {
      const pp = this.game.player;
      x = pp.x + Math.cos(pp.heading) * 160;
      y = pp.y + Math.sin(pp.heading) * 160;
    }
    const g = this.game;
    if (!g || g.over) return;
    if (g.thumpers <= 0) {
      this.onToast('NO THUMPERS LEFT · COLLECT SPICE TO BUILD MORE', 'warn');
      return;
    }
    const p = g.player;
    const d = dist(p.x, p.y, x, y);
    if (d > 520) {
      const k = 520 / d;
      x = p.x + (x - p.x) * k;
      y = p.y + (y - p.y) * k;
    }
    g.thumpers -= 1;
    g.armed = false;
    this.placeThumper(x, y);
    this.onWormSign('THUMPER DROPPED · WORMS DRAWN AWAY');
  }

  _gameState() {
    const g = this.game;
    if (!g) return null;
    let danger = 0;
    for (const w of this.worms) {
      if (w.state === 'hunt' || w.state === 'rise') {
        danger = Math.max(danger, 1 - Math.min(1, dist(w.x, w.y, g.player.x, g.player.y) / 520));
      }
    }
    return {
      over: g.over,
      reserve: Math.max(0, g.reserve),
      spice: Math.floor(g.spice),
      cap: g.cap,
      extract: g.extract,
      dropping: g.dropping,
      stun: g.stun > 0,
      time: g.time,
      thumpers: g.thumpers,
      armed: g.armed,
      storm: g.storm,
      stormLeft: g.storm === 'storm' ? Math.max(0, 24 - g.stormT) : Math.max(0, g.stormIn),
      night: g.isNight,
      noise: g.noise,
      danger,
      boostReady: g.boostCd <= 0,
      grace: Math.max(0, g.grace),
    };
  }

  _gameEnsureSpice(force) {
    const live = this.spicePatches.filter((s) => s.amount > 0.15);
    const need = 9 - live.length;
    if (need <= 0 && !force) return;
    const pl = this.game && this.game.player;
    for (let n = 0; n < Math.max(need, 0); n += 1) {
      for (let tries = 0; tries < 30; tries += 1) {
        const x = pl && tries < 20 ? clamp(pl.x + rand(-520, 520), this.w * 0.06, this.w - this.wall.w - 90) : rand(this.w * 0.08, this.w - this.wall.w - 90);
        const y = pl && tries < 20 ? clamp(pl.y + rand(-300, 300), this.h * 0.2, this.h * 0.92) : rand(this.h * 0.2, this.h * 0.92);
        if (pl && dist(x, y, pl.x, pl.y) < 150) continue;
        if (this.rockCircles && this.rockCircles.some((c) => dist(c.x, c.y, x, y) < c.r + 60)) continue;
        if (this.spicePatches.some((s) => dist(s.x, s.y, x, y) < 130)) continue;
        this.spicePatches.push(this._makeSpice(x, y, 1));
        this._ring(x, y, 90, this.pal.accentSoft, 1.0, 1.1);
        break;
      }
    }
    while (this.spicePatches.length > 14) this.spicePatches.shift();
  }

  _updatePlayer(dt, h) {
    const g = this.game;
    h.phase += dt;
    let ix = (g.keys.r ? 1 : 0) - (g.keys.l ? 1 : 0);
    let iy = (g.keys.d ? 1 : 0) - (g.keys.u ? 1 : 0);
    if (g.steer && !ix && !iy) {
      const dx = g.steer.x - h.x;
      const dy = g.steer.y - h.y;
      const d = Math.hypot(dx, dy);
      if (d > 26) {
        ix = dx / d;
        iy = dy / d;
      }
    }
    if (g.stun > 0) g.stun -= dt;
    if (g.over || g.extract === 'lift' || g.stun > 0) {
      ix = 0;
      iy = 0;
    }
    if (this.cam.mode === 'fpv') {
      // first person: A/D turn the crawler, W drives it, S brakes
      let turn = (g.keys.r ? 1 : 0) - (g.keys.l ? 1 : 0);
      let fwd = g.keys.u ? 1 : 0;
      if (g.steer) {
        turn = clamp((g.steer.x - this.w / 2) / (this.w * 0.26), -1, 1);
        fwd = g.steer.y < this.h * 0.86 ? 1 : 0;
      }
      if (g.over || g.extract === 'lift' || g.stun > 0) { turn = 0; fwd = 0; }
      g.turnVis = turn;
      h.heading += turn * 2.1 * dt;
      ix = fwd ? Math.cos(h.heading) : 0;
      iy = fwd ? Math.sin(h.heading) : 0;
    }
    const len = Math.hypot(ix, iy);
    if (len > 0) {
      ix /= len;
      iy /= len;
      const want = Math.atan2(iy, ix);
      h.heading += clamp(angleDiff(h.heading, want), -3.4 * dt, 3.4 * dt);
    }
    // boost: a short, loud burst of speed
    g.boostCd = Math.max(0, g.boostCd - dt);
    if (g.keys.b && g.boostCd <= 0 && g.boostT <= 0 && len > 0 && !g.over) {
      g.boostT = 1.3;
      g.boostCd = 6;
    }
    g.boostT = Math.max(0, g.boostT - dt);
    const top = g.boostT > 0 ? 205 : 118;
    const tgt = len > 0 ? top : 0;
    h.speed = lerp(h.speed, tgt, 1 - Math.pow(0.012, dt));
    h.x += Math.cos(h.heading) * h.speed * dt;
    h.y += Math.sin(h.heading) * h.speed * dt;
    // keep inside the desert, off the wall, and out of the rocks
    h.x = clamp(h.x, 40, this.w - this.wall.w - 52);
    h.y = clamp(h.y, 92, this.h - 34);
    for (const c of this.rockCircles || []) {
      const dd = dist(h.x, h.y, c.x, c.y);
      if (dd < c.r + 10) {
        h.x = c.x + ((h.x - c.x) / (dd || 1)) * (c.r + 10);
        h.y = c.y + ((h.y - c.y) / (dd || 1)) * (c.r + 10);
        h.speed *= 0.7;
      }
    }

    // spice: park on a bloom and work it, which is loud but keeps you alive
    g.harvesting = false;
    if (!g.over && h.speed < 75 && g.spice < g.cap && g.extract !== 'lift') {
      for (const s of this.spicePatches) {
        if (s.amount > 0.05 && dist(h.x, h.y, s.x, s.y) < s.r * 0.95 + 26) {
          g.harvesting = true;
          const gain = dt * 38;
          s.amount -= gain / 260; // a bloom holds about 260 spice
          g.spice = Math.min(g.cap, g.spice + gain);
          g.reserve = Math.min(100, g.reserve + dt * 14);
          g.thumperBank += gain;
          if (g.thumperBank >= 140) {
            g.thumperBank -= 140;
            if (g.thumpers < 4) {
              g.thumpers += 1;
              this.onToast('A NEW THUMPER IS READY', 'success');
            }
          }
          h.drum += dt * 8;
          if (Math.random() < dt * 14) this._emitSpice(s.x + rand(-10, 10), s.y + rand(-10, 10), 1);
          h.smokeT = (h.smokeT || 0) - dt;
          if (h.smokeT <= 0 && !REDUCED && this.particles.length < 600) {
            h.smokeT = rand(0.08, 0.14);
            this.particles.push({
              x: h.x + Math.cos(h.heading) * 18 + rand(-5, 5),
              y: h.y + Math.sin(h.heading) * 18 - 12 + rand(-5, 5),
              vx: rand(-8, 8) + this.wind * 0.12,
              vy: rand(-30, -13),
              life: rand(1.8, 3),
              maxLife: 3,
              size: rand(4, 8),
              color: Math.random() < 0.5 ? this.pal.accent : this.pal.accentSoft,
              drag: 0.975,
              glow: false,
              smoke: true,
            });
          }
          if (g.spice >= g.cap && !g.extract) this._callCarryall();
          if (s.amount <= 0) {
            s.cooldown = rand(30, 50);
            this._burst(s.x, s.y, 20, [this.pal.accent, this.pal.accentSoft], 80);
          }
          break;
        }
      }
    }

    // tracks and dust
    if (h.speed > 7 && !REDUCED && this.particles.length < 900) {
      h.dustT = (h.dustT || 0) - dt;
      if (h.dustT <= 0) {
        h.dustT = rand(0.06, 0.12);
        const back = h.heading + Math.PI;
        this.particles.push({
          x: h.x + Math.cos(back) * 20 + rand(-6, 6),
          y: h.y + Math.sin(back) * 20 + rand(-6, 6),
          vx: Math.cos(back) * rand(8, 20),
          vy: Math.sin(back) * rand(8, 20) - 3,
          life: rand(0.9, 1.6),
          maxLife: 1.6,
          size: rand(4, 8),
          color: this.pal.duneLight,
          drag: 0.93,
          glow: false,
          puff: true,
        });
      }
    }
    if (Math.random() < dt * 5) {
      h.history.push({ x: h.x, y: h.y, angle: h.heading, life: 1 });
      if (h.history.length > 26) h.history.shift();
    }
    for (const p of h.history) p.life -= dt * 0.055;
  }

  _updateGame(dt) {
    const g = this.game;
    this.thumpers.forEach(() => {});
    if (g.over) {
      g.hudT -= dt;
      if (g.hudT <= 0) {
        g.hudT = 0.2;
        this.onGame(this._gameState());
      }
      return;
    }
    if (g.dropping) {
      const pd = g.player;
      this._updateFremen(dt);
      if (pd.arriving || pd.carried) {
        g.hudT -= dt;
        if (g.hudT <= 0) { g.hudT = 0.2; this.onGame(this._gameState()); }
        return;
      }
      g.dropping = false;
      pd.speed = 0;
      this._ring(pd.x, pd.y, 200, this.pal.accentSoft, 1.2, 1.6);
      this.onToast('CRAWLER DOWN · THE SAND IS YOURS', 'success');
    }
    g.time += dt;
    g.grace = Math.max(0, g.grace - dt);
    this._updateFremen(dt);
    if (g.grace <= 0 && !g.extract) {
      g.raidT -= dt;
      if (g.raidT <= 0) {
        g.raidT = rand(75, 120);
        if (this.opts.raids !== false) this._gameRaid();
      }
    }

    // difficulty: more worms, faster worms as the minutes pass
    g.activeWorms = g.grace > 0 ? 0 : Math.min(this.worms.length, 1 + Math.floor(g.time / 50));
    g.wormSpeed = (1 + Math.min(0.35, g.time / 400)) * (g.isNight ? 1.1 : 1);

    // what the worms can hear
    const p = g.player;
    const spd = p.speed / 118;
    const want = clamp((g.extract ? 0.35 : 0) + 0.1 + spd * 0.5 + (g.harvesting ? 0.5 : 0) + (g.boostT > 0 ? 0.45 : 0), 0, 1);
    g.noise = lerp(g.noise, want, 1 - Math.pow(0.05, dt));
    g.noiseR = (120 + g.noise * 440) * (1 - this.stormK * 0.3);

    // fuel: the crawler burns reserve, spice refills it
    if (g.grace <= 0) g.reserve -= dt * (1.3 + spd * 1.5 + (g.boostT > 0 ? 3 : 0));
    if (g.reserve <= 0) {
      this._gameOver('reserve', p);
      return;
    }

    // day and night, 150 s per cycle
    const phase = (g.time % 150) / 150;
    const night = phase > 0.5 && phase < 0.92;
    if (night !== g.isNight) {
      g.isNight = night;
      this.setTheme(night ? 'night' : 'day');
      this.onWormSign(night ? 'NIGHT FALLS · THE WORMS ARE BOLDER' : 'DAWN OVER ARRAKIS');
    }

    // sandstorms
    if (g.storm === 'clear') {
      g.stormIn -= dt;
      if (g.stormIn <= 7) {
        g.storm = 'warn';
        this.onWormSign('SANDSTORM APPROACHING');
        this.onToast('SANDSTORM INCOMING · VISIBILITY WILL DROP · THE WORMS WILL NOT', 'danger');
        if (this.audio) this.audio.sfx('rumble');
      }
    } else if (g.storm === 'warn') {
      g.stormIn -= dt;
      this.stormK = lerp(this.stormK, 0.15, dt);
      if (g.stormIn <= 0) {
        g.storm = 'storm';
        g.stormT = 0;
      }
    } else {
      g.stormT += dt;
      const ramp = Math.min(1, g.stormT / 3);
      const fade = g.stormT > 21 ? Math.max(0, 1 - (g.stormT - 21) / 3) : 1;
      this.stormK = ramp * fade;
      if (g.stormT >= 24) {
        g.storm = 'clear';
        g.stormIn = rand(55, 80);
        this.stormK = 0;
        this.onWormSign('THE STORM PASSES');
      }
    }

    g.ensureT -= dt;
    if (g.ensureT <= 0) {
      g.ensureT = 2;
      this._gameEnsureSpice(false);
    }
    g.hudT -= dt;
    if (g.hudT <= 0) {
      g.hudT = 0.2;
      this.onGame(this._gameState());
    }
  }

  _gameRaid() {
    const g = this.game;
    if (!g || g.over || REDUCED) return;
    const p = g.player;
    let x = 0;
    let y = 0;
    for (let t = 0; t < 12; t += 1) {
      const edge = (Math.random() * 3) | 0;
      if (edge === 0) { x = rand(this.w * 0.1, this.w * 0.8); y = 100; }
      else if (edge === 1) { x = rand(this.w * 0.1, this.w * 0.8); y = this.h - 24; }
      else { x = 28; y = rand(130, this.h - 60); }
      if (dist(x, y, p.x, p.y) > 260) break;
    }
    const party = { h: p, planted: false, game: true, id: (this._partySeq = (this._partySeq || 0) + 1) };
    const n = 3 + ((Math.random() * 2) | 0);
    for (let i = 0; i < n; i += 1) {
      this.fremen.push({
        x: x + rand(-18, 18), y: y + rand(-18, 18), heading: 0, speed: rand(78, 94), phase: rand(0, TAU),
        state: 'approach', t: 0, party, lead: i === 0, fade: 1, seed: rand(0, 100),
      });
    }
    this.onWormSign('FREMEN RAIDERS · THEY WANT YOUR SPICE');
    this.onToast('FREMEN RAIDERS CLOSE ON YOUR CRAWLER · OUTRUN THEM', 'warn');
  }

  _callCarryall() {
    const g = this.game;
    if (!g || g.extract || g.over) return;
    g.extract = 'called';
    const p = g.player;
    const sy = clamp(this.wall.padY + rand(-60, 60), 60, this.h - 60);
    const sx = this.w + 340;
    this.carryalls.push({
      x: sx, y: sy, heading: Math.atan2(p.y - sy, p.x - sx), tx: p.x, ty: p.y,
      alt: 1, state: 'rin', wait: 0, t: 0, speed: 300, rotor: 0, dustT: 0, seed: rand(0, 100),
      lowerDur: 2.2, rescue: true, win: true, h: p,
    });
    this.onToast('HOLD FULL · A CARRYALL IS COMING FOR YOU', 'success');
    this.onWormSign('HOLD FULL · SURVIVE UNTIL THE CARRYALL REACHES YOU');
    this._ring(p.x, p.y, 220, this.pal.accentSoft, 1.4, 1.8);
    if (this.audio) this.audio.sfx('tick');
  }

  _gameWin() {
    const g = this.game;
    if (!g || g.over) return;
    g.over = true;
    g.keys = {};
    g.steer = null;
    this.stormK = 0;
    this.onWormSign('EXTRACTION COMPLETE · THE SPICE IS HOME');
    g.result = { reason: 'win', time: g.time, spice: Math.floor(g.spice), cap: g.cap };
    window.setTimeout(() => {
      if (this.game !== g) return;
      this.onGame(this._gameState());
      this.onGameEnd(g.result);
    }, 1600);
  }

  _gameOver(reason, at) {
    const g = this.game;
    if (!g || g.over) return;
    g.over = true;
    g.keys = {};
    g.steer = null;
    const p = g.player;
    if (reason === 'devoured') {
      this._removeHarvester(p);
      p.hunted = null;
      this.shake = 16;
      this.flash = 0.8;
      this._burst(at.x, at.y, 80, [this.pal.duneLight, this.pal.duneMid, this.pal.accent, this.pal.accentSoft], 240);
      this._ring(at.x, at.y, 280, this.pal.accent, 1.8, 2.2);
      if (this.audio) this.audio.sfx('breach');
      this.worms.forEach((w) => {
        if (w.targetHarvester === p) w.targetHarvester = null;
      });
      this.onWormSign('YOUR HARVESTER IS LOST');
    } else {
      p.speed = 0;
      this.onWormSign('OUT OF SPICE · THE CRAWLER STALLS');
    }
    this.stormK = 0;
    g.result = { reason, time: g.time, spice: Math.floor(g.spice), cap: g.cap };
    this.onGame(this._gameState());
    this.onGameEnd(g.result);
  }

  _drawGameFx(ctx) {
    const g = this.game;
    if (!g) return;
    const p = g.player;
    const w = this.w;
    const h = this.h;
    const t = this.time;
    const night = this.nightT;
    const storm = this.stormK;
    // visibility: sand-coloured fog in a storm, blue-black dark at night, both leave a lit pool around you
    if (storm > 0.01 || night > 0.3) {
      const alpha = Math.max(storm * 0.88, night * 0.5);
      const inner = 70 + (1 - storm) * 70 + (1 - Math.max(storm, 0)) * night * 30;
      const outer = inner + 170 + (1 - storm) * 260;
      const col = storm > night * 0.8 ? [196, 148, 92] : [6, 9, 26];
      const gr = ctx.createRadialGradient(p.x, p.y, inner, p.x, p.y, outer);
      gr.addColorStop(0, rgba(col, 0));
      gr.addColorStop(1, rgba(col, alpha));
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, w, h);
    }
    if (storm > 0.05 && !REDUCED) {
      ctx.strokeStyle = `rgba(236,200,150,${0.32 * storm})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (const s of g.streaks) {
        const x = ((s.x * w + t * 520 * s.s) % (w + 200)) - 100;
        const y = s.y * h + Math.sin(t * 2 + s.x * 9) * 10;
        ctx.moveTo(x, y);
        ctx.lineTo(x - s.l, y + s.l * 0.12);
      }
      ctx.stroke();
    }

    if (g.over && g.result && g.result.reason === 'devoured') return;
    // sonar: the ring is how far your noise carries
    ctx.save();
    const pulse = 0.55 + 0.45 * Math.sin(t * 3);
    ctx.setLineDash([6, 8]);
    ctx.lineDashOffset = -t * 18;
    ctx.strokeStyle = g.noise > 0.55 ? `rgba(255,90,60,${0.5 + pulse * 0.3})` : `rgba(255,200,130,${0.3 + pulse * 0.15})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(p.x, p.y, g.noiseR, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    // marker + label
    ctx.strokeStyle = 'rgba(255,240,200,0.9)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 26, 0, TAU);
    ctx.stroke();
    ctx.font = '600 9px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,240,200,0.95)';
    ctx.fillText('YOU', p.x, p.y - 34);
    // guide: points at the nearest spice bloom, and shows the hold filling
    if (!g.extract) {
      let near = null;
      let nd = 1e9;
      for (const sp of this.spicePatches) {
        if (sp.amount <= 0.1) continue;
        const dd = dist(sp.x, sp.y, p.x, p.y);
        if (dd < nd) { nd = dd; near = sp; }
      }
      if (near && nd > 90) {
        const a = Math.atan2(near.y - p.y, near.x - p.x);
        ctx.save();
        ctx.translate(p.x + Math.cos(a) * 78, p.y + Math.sin(a) * 78);
        ctx.rotate(a);
        ctx.fillStyle = 'rgba(255,205,110,0.95)';
        ctx.strokeStyle = 'rgba(60,30,8,0.7)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(12, 0);
        ctx.lineTo(-7, -8);
        ctx.lineTo(-3, 0);
        ctx.lineTo(-7, 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = 'rgba(255,225,160,0.95)';
        ctx.font = '600 9px "IBM Plex Mono", monospace';
        ctx.fillText(`SPICE ${Math.round(nd / 10) * 10}`, p.x + Math.cos(a) * 78, p.y + Math.sin(a) * 78 + 20);
      }
    }
    // worm direction pointers while one is hunting you
    for (const wm of this.worms) {
      if (wm.state !== 'hunt' && wm.state !== 'rise') continue;
      const a = Math.atan2(wm.y - p.y, wm.x - p.x);
      const d = dist(wm.x, wm.y, p.x, p.y);
      const k = clamp(1 - d / 700, 0.25, 1);
      ctx.save();
      ctx.translate(p.x + Math.cos(a) * 58, p.y + Math.sin(a) * 58);
      ctx.rotate(a);
      ctx.fillStyle = `rgba(255,70,50,${0.4 + k * 0.6})`;
      ctx.beginPath();
      ctx.moveTo(9, 0);
      ctx.lineTo(-6, -6);
      ctx.lineTo(-6, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  _updateDune(dt) {
    const target = this.duneActive ? 1 : 0;
    this.duneMix = lerp(this.duneMix, target, 1 - Math.pow(0.05, dt));
    if (!this.duneActive && this.duneMix < 0.01) {
      this.duneMix = 0;
      return;
    }
    if (this.duneMix < 0.02) return;

    // A worm erupts beside a harvester every few seconds.
    this.duneClashTimer -= dt;
    if (this.duneClashTimer <= 0) {
      this.duneClashTimer = rand(1.7, 3.4);
      this._duneClash();
    }

    // Spice storms rising from the blooms, mirrored into the global overlay.
    this.duneSpiceTimer -= dt;
    if (this.duneSpiceTimer <= 0) {
      this.duneSpiceTimer = rand(0.16, 0.36);
      const live = this.spicePatches.filter((s) => s.amount > 0.05);
      const bloom = live.length ? pick(live) : null;
      if (bloom) {
        const sx = bloom.x + rand(-bloom.r, bloom.r);
        const sy = bloom.y + rand(-bloom.r * 0.7, bloom.r * 0.7);
        this._emitSpice(sx, sy, 2);
        this._emitSpiceEvent(sx, sy, 4 + ((Math.random() * 4) | 0), 0.8 + this.duneMix * 0.4);
      }
    }
  }

  _updateHarvesters(dt) {
    const wormsDanger = this.worms.filter((w) => w.maw > 0.15 || w.state === 'rise');

    this.rotateTimer -= dt;
    if (this.rotateTimer <= 0) {
      this.rotateTimer = this.duneActive ? rand(4, 8) : rand(9, 17);
      this._rotateCast();
    }

    // Harvesters drift in and fade out of the cast.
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
      if (!h.carried && hw && hw.state === 'rise' && hw.targetHarvester === h) {
        // dragged into the opening maw
        const k = Math.min(1, dt * 2.2);
        h.x += (hw.x - h.x) * k;
        h.y += (hw.y - h.y) * k;
        h.speed = 0;
        h.fade = Math.max(0.25, 1 - hw.stateT / 1.5);
        continue;
      }
      if (!h.carried && h.fade < 1 && !h.arriving && !h.leaving) h.fade = Math.min(1, h.fade + dt * 2);
      if (h.player && !h.arriving && !h.carried) {
        this._updatePlayer(dt, h);
        continue;
      }
      if (h.stunT > 0) {
        // disabled by a Fremen charge: dead in the sand, belching smoke until repaired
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
            smoke: true,
          });
        }
        continue;
      }
      if (h.carried) {
        // slung under a Carryall: it only follows the aircraft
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
          // working crawlers pour up a billowing plume of spice smoke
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
                smoke: true,
              });
            }
          }
          if (Math.random() < dt * 3) this._emitSpiceEvent(h.x, h.y - 10, 1, 0.55);
          // (no ambient ping here: repeating blips from working harvesters were removed on request)
          if (h.pingT <= 0) h.pingT = rand(1.8, 3.8);
          if (target.amount <= 0) {
            target.cooldown = rand(18, 34);
            h.target = null;
            this.spiceBursts += 1;
            this._burst(target.x, target.y, 24, [this.pal.accent, this.pal.accentSoft], 80);
            this._emitSpiceEvent(target.x, target.y, 12, 1.2);
            this.onToast(`SPICE BLOWN · ${h.repo.name.toUpperCase()}`, 'info');
          }
        }
      } else {
        // wander with a slow, organic curve
        desired =
          h.heading +
          Math.sin(this.time * 0.35 + h.seed) * 0.9 * dt +
          Math.sin(this.time * 0.13 + h.seed * 2) * 0.5 * dt;
        targetSpeed = 15;

        if (h.x < 90) desired = lerp(desired, 0, 0.08);
        if (h.x > this.w - 90) desired = lerp(desired, Math.PI, 0.08);
        if (h.y < 120) desired = lerp(desired, Math.PI / 2, 0.08);
        if (h.y > this.h - 70) desired = lerp(desired, -Math.PI / 2, 0.08);
      }

      desired = this._avoidObstacles(h.x, h.y, desired);
      const diff = angleDiff(h.heading, desired);
      h.heading += clamp(diff, -1.15 * dt, 1.15 * dt);
      h.speed = lerp(h.speed, targetSpeed * this.opts.harvSpeed, 1 - Math.pow(0.02, dt));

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
            puff: true,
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

      if (w.state === 'roam') {
        // faster, curvier patrolling with a slow surge in speed
        desired =
          w.heading +
          Math.sin(this.time * 0.33 + w.seed) * 2.4 * dt +
          Math.sin(this.time * 0.14 + w.seed * 3.1) * 1.4 * dt;
        targetSpeed = w.baseSpeed * (0.86 + 0.3 * Math.sin(this.time * 0.6 + w.seed * 1.7));

        // the cursor has been drumming a steady rhythm: roaming worms turn toward it
        if (this.time < this.rhythm.lureUntil) {
          const rx = this.rhythm.x - w.x;
          const ry = this.rhythm.y - w.y;
          const rd = Math.hypot(rx, ry);
          desired = Math.atan2(ry, rx);
          targetSpeed *= 1.7;
          if (rd < 90 && w.cooldown <= 0) {
            w.state = 'surface';
            w.stateT = 0;
            w.cooldown = 6;
            w.mawTarget = 1;
            this.shake = Math.max(this.shake, 6);
            this.onWormSign('SHAI-HULUD AT THE CURSOR');
            if (this.audio) this.audio.sfx('rumble');
          }
        }

        // survival game: worms home in on the noise the player's harvester makes
        const gm = this.game;
        if (gm && !gm.over && gm.activeWorms > this.worms.indexOf(w) && !this.thumpers.length) {
          const pl = gm.player;
          const pd = dist(w.x, w.y, pl.x, pl.y);
          if (pd < gm.noiseR && w.cooldown <= 0) {
            w.state = 'hunt';
            w.stateT = 0;
            w.prey = pl;
            pl.hunted = w;
            this.onWormSign('SHAI-HULUD HEARS YOU');
            if (this.audio) this.audio.sfx('rumble');
          } else if (pd < gm.noiseR * 2.4 + 160) {
            desired = Math.atan2(pl.y - w.y, pl.x - w.x);
            targetSpeed *= 1.3;
          }
        }

        // every so often a roaming worm decides to surface on its own
        if (w.cooldown <= 0 && Math.random() < dt * (this.duneActive ? 0.13 : 0.045)) {
          w.state = 'surface';
          w.stateT = 0;
          w.cooldown = this.duneActive ? 3.5 : 6;
          w.mawTarget = 1;
          this.shake = Math.max(this.shake, 5);
          this.onWormSign('DEEP VIBRATION');
          if (this.audio) this.audio.sfx('rumble');
        }

        // a planted thumper is heard across the whole desert and overrides any cooldown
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
            w.state = 'lure';
            w.stateT = 0;
            w.lure = lure;
            if (!lure.warned) {
              lure.warned = true;
              this.onWormSign('SHAI-HULUD APPROACHING');
              this.onToast('WORM SIGN · SOMETHING HEARD THE THUMPER', 'danger');
              if (this.audio) this.audio.sfx('rumble');
              this.onStats();
            }
          }
        }

        if (w.x < 150) desired = lerp(desired, 0, 0.22);
        if (w.x > this.w - this.wall.w - 170) desired = lerp(desired, Math.PI, 0.3);
        if (w.y < 140) desired = lerp(desired, Math.PI / 2, 0.22);
        if (w.y > this.h - 100) desired = lerp(desired, -Math.PI / 2, 0.22);
      } else if (w.state === 'hunt') {
        const prey = w.prey;
        // the rhythm of a thumper drowns out any other quarry
        if (prey && this.thumpers.length && !w.rider) {
          prey.hunted = null;
          w.prey = null;
          w.state = 'roam';
          w.cooldown = 0;
          continue;
        }
        if (!prey || !this.harvesters.includes(prey) || prey.carried || prey.leaving) {
          if (prey) prey.hunted = null;
          w.prey = null;
          w.state = 'roam';
          w.cooldown = 2;
        } else {
          if (prey.player && this.game && dist(w.x, w.y, prey.x, prey.y) > this.game.noiseR * 1.8 + 170) {
            // the player has gone quiet and slipped away
            prey.hunted = null;
            w.prey = null;
            w.state = 'roam';
            w.cooldown = 5;
            this.onWormSign('THE WORM LOSES YOUR TRAIL');
            continue;
          }
          prey.panic = Math.max(prey.panic, 1.5);
          desired = Math.atan2(prey.y - w.y, prey.x - w.x);
          targetSpeed = 168 * (this.game ? this.game.wormSpeed : 1);
          if (dist(w.x, w.y, prey.x, prey.y) < 38) {
            w.state = 'rise';
            w.stateT = 0;
            w.targetHarvester = prey;
            w.mawTarget = 1;
            w.speed = 0;
            this.onWormSign('THE MAW OPENS');
            if (this.audio) this.audio.sfx('breach');
            this.shake = Math.max(this.shake, 9);
            this._ring(w.x, w.y, 240, this.pal.accent, 1.6, 2);
          }
        }
      } else if (w.state === 'lure') {
        const t = w.lure;
        if (!t || !this.thumpers.includes(t)) {
          w.state = 'roam';
          w.lure = null;
          w.cooldown = 1.2;
        } else {
          desired = Math.atan2(t.y - w.y, t.x - w.x);
          targetSpeed = this.duneActive ? 172 : 136;
          const d = dist(w.x, w.y, t.x, t.y);
          if (d < 34) {
            w.state = 'rise';
            w.stateT = 0;
            w.targetThumper = t;
            w.mawTarget = 1;
            w.speed = 0;
            this.onWormSign('THUMPER TAKEN');
            if (this.audio) this.audio.sfx('breach');
            this.shake = Math.max(this.shake, 9);
            this._ring(t.x, t.y, 260, this.pal.accent, 1.6, 2);
          }
        }
      } else if (w.state === 'rise') {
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
          this._ring(w.x, w.y, 70 + w.radius * 2.4, this.pal.duneLight, 1.0, 0.7);
        }
        if (w.targetHarvester) {
          const ph = w.targetHarvester;
          const hooking = this.carryalls.some((c) => c.h === ph && c.state === 'hook');
          if (ph.carried) {
            // snatched out of the maw by a Carryall
            ph.hunted = null;
            w.targetHarvester = null;
            w.prey = null;
            this.onWormSign('SNATCHED FROM THE MAW');
            this.shake = Math.max(this.shake, 8);
            this._burst(w.x, w.y, 40, [this.pal.duneLight, this.pal.duneMid], 200);
            w.state = 'dive';
            w.stateT = 0;
            w.diveHeading = w.heading;
            w.cooldown = rand(5, 9);
            w.mawTarget = 0;
          } else if (w.stateT > 1.25 && !hooking) {
            w.targetHarvester = null;
            w.prey = null;
            this._devourHarvester(ph, w);
            w.state = 'dive';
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
            if (this.audio) this.audio.sfx('breach');
            this.onToast('THUMPER CONSUMED · SHAI-HULUD FED', 'danger');
            this.onWormSign('THUMPER LOST');
            this.onStats();
          }
          w.targetThumper = null;
          w.state = 'dive';
          w.stateT = 0;
          w.diveHeading = w.heading;
          w.cooldown = rand(5, 9);
          w.mawTarget = 0;
        }
      } else if (w.state === 'surface') {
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
          w.state = 'dive';
          w.stateT = 0;
          w.mawTarget = 0;
          w.diveHeading = w.heading;
          w.cooldown = rand(5, 10);
        }
      } else if (w.state === 'dive') {
        w.mawTarget = 0;
        desired = w.diveHeading + Math.sin(w.stateT * 2) * 0.12;
        targetSpeed = 100;
        if (w.stateT > 1.8) {
          w.state = 'roam';
          w.stateT = 0;
          w.cooldown = Math.max(w.cooldown, 2);
        }
      }

      if (w.state !== 'rise' && w.state !== 'surface') {
        const diff = angleDiff(w.heading, desired);
        const turn = w.state === 'lure' || w.state === 'hunt' ? 3.2 : 1.7;
        w.heading += clamp(diff, -turn * dt, turn * dt);
        w.speed = lerp(w.speed, targetSpeed * this.opts.wormSpeed, 1 - Math.pow(0.05, dt));
        w.x += Math.cos(w.heading) * w.speed * dt;
        w.y += Math.sin(w.heading) * w.speed * dt;
        w.x = clamp(w.x, 40, this.w - this.wall.w - 56);
        w.y = clamp(w.y, 80, this.h - 30);
      }

      w.maw = lerp(w.maw, w.mawTarget, 1 - Math.pow(0.02, dt));

      // keep a smooth ridge history
      const moved = dist(prevX, prevY, w.x, w.y);
      if (moved > 2 || w.history.length === 0) {
        w.history.unshift({ x: w.x, y: w.y });
        if (w.history.length > 34) w.history.pop();
      }

      // persistent disturbed trail
      w.trailTimer += dt;
      if (w.trailTimer > 0.16 && w.speed > 6) {
        w.trailTimer = 0;
        w.trail.unshift({ x: w.x, y: w.y });
        if (w.trail.length > 64) w.trail.pop();
      }

      // wake: kicked-up sand and soft surface rings while a worm cruises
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
                color:
                  Math.random() < 0.2
                    ? this.pal.accentSoft
                    : Math.random() < 0.55
                      ? this.pal.duneLight
                      : this.pal.duneMid,
                drag: 0.8,
                glow: Math.random() < 0.1,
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
        const candidates = this.worms.filter((w) => w.state === 'roam' && w.cooldown <= 0);
        if (candidates.length) {
          const w = pick(candidates);
          w.state = 'surface';
          w.stateT = 0;
          w.cooldown = 6;
          w.mawTarget = 1;
          this.shake = Math.max(this.shake, 5);
          this.onWormSign('DEEP VIBRATION');
          if (this.audio) this.audio.sfx('rumble');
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
          this.audio.sfx('thump');
        }
      }

      if (t.t > t.life) {
        this.thumpers.splice(i, 1);
        this._burst(t.x, t.y, 14, [this.pal.duneMid, this.pal.duneLight], 50);
        this.onToast('A THUMPER SINKS BENEATH THE SAND.', 'info');
        this.onStats();
      }
    }
  }

  _updateCamera(dt) {
    this.shake *= Math.pow(0.02, dt);
    if (this.shake < 0.05 || !this.opts.shake) this.shake = 0;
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
      lured: this.worms.filter((w) => w.state === 'lure' || w.state === 'rise').length,
      wind: Math.round(this.wind * 2.6),
      armed: this.armed,
      saved: this.duneScore.saved,
      lost: this.duneScore.lost,
      night: this.nightT > 0.5,
      x: Math.round(this.pointer.x),
      y: Math.round(this.pointer.y),
    });
  }

  /* ------------------------------------------------------------
     draw
     ------------------------------------------------------------ */

  _draw() {
    if (this._fpvOn && this.game && !this.game.over) { this._drawFpv(); return; }
    const ctx = this.ctx;
    const p = this.pal;
    const w = this.w;
    const h = this.h;

    ctx.save();
    if (this.shake > 0.1) {
      // gentle: impacts nudge the view rather than rattle it
      const sk = Math.min(this.shake, 14) * 0.22;
      ctx.translate(rand(-sk, sk), rand(-sk, sk));
    }

    const gradKey = w + 'x' + h + ':' + Math.round(this.nightT * 80);
    if (this._gradKey !== gradKey) {
      this._gradKey = gradKey;
      const bg = ctx.createLinearGradient(0, 0, w * 0.35, h);
      bg.addColorStop(0, rgba(p.skyTop));
      bg.addColorStop(0.55, rgba(mix(p.skyTop, p.skyBot, 0.6)));
      bg.addColorStop(1, rgba(p.skyBot));
      this._bgGrad = bg;
      const vignette = ctx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.25, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      vignette.addColorStop(0, 'rgba(0,0,0,0)');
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
    this._drawRocks(ctx);
    this._drawWall(ctx);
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

    // night grade: cool moonlit blue wash that deepens toward the bottom of the screen
    if (this.nightT > 0.05) {
      const ng = ctx.createLinearGradient(0, 0, 0, h);
      ng.addColorStop(0, rgba([110, 140, 220], 0.05 * this.nightT));
      ng.addColorStop(1, rgba([30, 40, 90], 0.06 * this.nightT));
      ctx.fillStyle = ng;
      ctx.fillRect(0, 0, w, h);
    }

    // subtle edge light (screen-space, unaffected by shake)
    ctx.fillStyle = this._vignetteGrad;
    ctx.fillRect(0, 0, w, h);
    if (this.game) this._drawGameFx(ctx);
  }

  _drawSky(ctx) {
    const p = this.pal;
    const w = this.w;
    const h = this.h;
    const nt = this.nightT;
    const minDim = Math.min(w, h);

    // night stars fade and twinkle in as the sky darkens
    if (nt > 0.03) {
      const starA = Math.pow(nt, 1.2) * 0.85;
      ctx.fillStyle = rgba(p.moon, starA);
      for (const s of this.stars) {
        const tw = 0.55 + 0.45 * Math.sin(this.time * 1.3 + s.phase);
        const r = s.r * (0.6 + 0.6 * tw * s.bright) * (0.7 + 0.5 * nt);
        ctx.fillRect(s.x * w, s.y * h, r, r);
      }
    }

    // The sun sinks below the dunes while the two moons climb out of the east.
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

      // sun disc: whitens at noon, reddens as it sinks; soft corona halo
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

    // dusk / dawn: a warm band of light hugging the horizon while the sky changes over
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

    // shooting stars
    if (this.meteors) {
      for (const m of this.meteors) {
        const k = 1 - m.life / m.dur;
        const mag = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / mag) * 90;
        const ty = m.y - (m.vy / mag) * 90;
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

      // Arrakis' two moons
      ctx.beginPath();
      ctx.arc(moonX, moonY, minDim * 0.042, 0, TAU);
      ctx.fillStyle = rgba(p.moon, 0.82 * moonA);
      ctx.fill();
      // maria and craters, plus a soft terminator shadow on the lower right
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
    const px = this.pointer && this.pointer.inside ? (this.pointer.x / w - 0.5) : 0;
    this._parX = lerp(this._parX || 0, px, 0.04);
    const par = this._parX;
    const night = this.nightT;
    // far ridges: farthest is hazy, pale and slow; nearer ones are darker and shift more with the cursor
    const layers = [
      { y: 0.2, amp: 22, f: 0.0042, ph: 1.3, par: 10, drift: 0.012, a: 0.3, c: p.haze, mixTo: p.duneMid, k: 0.25 },
      { y: 0.27, amp: 30, f: 0.0055, ph: 4.1, par: 24, drift: 0.02, a: 0.26, c: p.duneMid, mixTo: p.haze, k: 0.35 },
      { y: 0.35, amp: 38, f: 0.0073, ph: 2.2, par: 46, drift: 0.03, a: 0.22, c: p.duneDark, mixTo: p.duneMid, k: 0.4 },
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
      // sunlit crest line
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
    // horizon haze: the far distance dissolves into the sky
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
    // drifting dust veils at different speeds (cheap pre-rendered sprites)
    if (!REDUCED) {
      const sprite = this._smokeSprite(p.haze);
      for (let i = 0; i < 5; i += 1) {
        const sp = 7 + i * 5;
        const bw = w * (0.55 + (i % 3) * 0.2);
        const bx = ((t * sp + i * 311) % (w + bw * 2)) - bw;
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
        const y =
          d.y +
          Math.sin(x * d.freq + d.phase + t * d.drift) * d.amp +
          Math.sin(x * d.freq * 2.6 + d.phase * 1.4 - t * d.drift * 0.7) * d.amp * 0.34;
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
    const gust = this.gustT > 0 ? this.gustT : 0;

    // Two batched passes: broad soft veils and fine wind streaks.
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
        const lift = s.lift * (1 + gust * 0.8) * (0.75 + 0.25 * Math.sin(t * 0.7 + s.phase));
        const x2 = s.x + s.len * (1 + gust * 0.35);
        ctx.moveTo(s.x, y);
        ctx.quadraticCurveTo((s.x + x2) / 2, y - lift, x2, y + 2.5);
      }
      if (!started) continue;
      ctx.strokeStyle = rgba(wide ? p.duneLight : p.glow, (wide ? 0.075 : 0.12) + gust * 0.06);
      ctx.lineWidth = wide ? 2.4 : 1;
      ctx.lineCap = 'round';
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
        // grains kicked up by the pointer (or a worm) glow and grow slightly
        if (g.hot > 0.45) hotHigh.push(g);
        else hotLow.push(g);
      } else {
        buckets[g.shade].push(g);
        if (g.spark) sparks.push(g);
      }
    }

    // cold grains, batched by shade (4 fillStyle changes total)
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

    // warm grains: 2 batches instead of one style switch per grain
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

    // Fast hot grains leave short glowing streaks behind them.
    if ((hotLow.length || hotHigh.length) && this.quality < 2) {
      ctx.strokeStyle = rgba(p.glow, 0.42);
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      let trails = 0;
      const addTrail = (list) => {
        for (let j = 0; j < list.length; j += 1) {
          const g = list[j];
          const sp2 = g.vx * g.vx + g.vy * g.vy;
          if (sp2 < 10000) continue;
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
    const sprite = document.createElement('canvas');
    sprite.width = 128;
    sprite.height = 128;
    const sctx = sprite.getContext('2d');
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

      // Dots are batched into two paths per bloom (cool + hot) instead of
      // switching fillStyle and stroking an arc per dot.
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
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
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
    ctx.lineCap = 'round';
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

      // continuous ground waves pulsing out with each hammer beat
      for (let k = 0; k < 2; k += 1) {
        const ph = (t.phase + k * 0.5) % 1;
        const rad = 20 + ph * 88;
        ctx.beginPath();
        ctx.arc(0, 4, rad, 0, TAU);
        ctx.strokeStyle = rgba(p.accentSoft, (1 - ph) * 0.28);
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // life ring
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
        ctx.textAlign = 'center';
        ctx.fillText('LURE RADIUS 560', 0, -58);
      }
      ctx.restore();
    }
  }

  _drawHarvesters(ctx) {
    const p = this.pal;
    const baseBody = rgba(mix(p.duneMid, p.duneDark, 0.55));
    ctx.font = '600 9.5px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let hi = 0; hi < this.harvesters.length; hi += 1) {
      const h = this.harvesters[hi];
      if (h.fade < 0.02) continue;
      const size = h.size;
      const harvesting = h.speed < 6 && h.target;
      const highlighted =
        this.highlight.name === h.repo.name && performance.now() < this.highlight.until;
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

      // night headlights sweeping the sand ahead of the intake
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

      // shadow
      ctx.save();
      ctx.translate(5 + lift * 22, 7 + lift * 34);
      ctx.fillStyle = rgba(p.shadow, 0.26 * (1 - lift * 0.35));
      roundRect(ctx, -24, -17, 50, 34, 10);
      ctx.fill();
      ctx.restore();

      // tracks
      ctx.fillStyle = rgba(p.shadow, 0.72);
      roundRect(ctx, -23, -18, 45, 8, 3);
      ctx.fill();
      roundRect(ctx, -23, 10, 45, 8, 3);
      ctx.fill();

      const tread = (h.phase * (h.speed * 0.35 + 6)) % 5;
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

      // body — flat fill plus a thin lit edge (no per-harvester gradient object)
      ctx.fillStyle = baseBody;
      roundRect(ctx, -20, -12, 41, 24, 7);
      ctx.fill();
      ctx.fillStyle = rgba(mix(p.duneLight, p.duneMid, 0.35), 0.5);
      roundRect(ctx, -17, -11, 35, 3.6, 1.8);
      ctx.fill();
      ctx.strokeStyle = rgba(p.shadow, 0.5);
      ctx.lineWidth = 1;
      ctx.stroke();

      // language livery stripe
      ctx.fillStyle = h.repo.color;
      roundRect(ctx, -18, -1.8, 32, 3.6, 1.8);
      ctx.fill();

      // spice hopper (rear) — flat warm fill, no gradient object per frame
      ctx.fillStyle = rgba(mix(p.accent, p.accentSoft, 0.55), 0.95);
      roundRect(ctx, -22, -9, 11, 18, 4);
      ctx.fill();
      ctx.strokeStyle = rgba(p.shadow, 0.45);
      ctx.stroke();

      const fill = 0.35 + 0.55 * Math.min(1, h.spice + (harvesting ? 0.5 : 0));
      ctx.fillStyle = rgba(p.accentSoft, 0.95);
      ctx.fillRect(-20, 7 - 13 * fill, 7, 13 * fill);

      // cab
      ctx.fillStyle = rgba(mix(p.duneDark, p.shadow, 0.55), 0.95);
      roundRect(ctx, 9, -8, 10, 16, 3);
      ctx.fill();
      ctx.fillStyle = rgba(p.glow, 0.55);
      ctx.fillRect(11, -5.5, 6, 3);

      // intake drum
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
        const a = (i / 5) * TAU;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 1.5, Math.sin(a) * 1.5);
        ctx.lineTo(Math.cos(a) * 5, Math.sin(a) * 5);
        ctx.stroke();
      }
      ctx.restore();

      // hopper hatch ribs, exhaust stack and a sweeping survey radar on the cab
      ctx.strokeStyle = rgba(p.shadow, 0.4);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-18, -4.5); ctx.lineTo(-13, -4.5);
      ctx.moveTo(-18, 0); ctx.lineTo(-13, 0);
      ctx.moveTo(-18, 4.5); ctx.lineTo(-13, 4.5);
      ctx.stroke();
      ctx.fillStyle = rgba(p.shadow, 0.8);
      ctx.fillRect(3, 6, 3, 3);
      if (h.speed > 4 && !REDUCED) {
        ctx.beginPath();
        ctx.arc(2 - ((this.time * 6 + h.seed) % 7), 7.5, 1 + ((this.time * 6 + h.seed) % 7) * 0.25, 0, TAU);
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

      // beacon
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

    // Labels are a second pass so they sit above every crawler: hovered /
    // highlighted ones claim their space first, then the rest skip overlaps
    // so a crowded hero dune stays legible.
    ctx.font = '600 10.5px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const rects = this._labelRects || (this._labelRects = []);
    rects.length = 0;
    for (let pass = 0; pass < 2; pass += 1) {
      for (let hi = 0; hi < this.harvesters.length; hi += 1) {
        const h = this.harvesters[hi];
        if (h.fade < 0.25) continue;
        const highlighted =
          this.highlight.name === h.repo.name && performance.now() < this.highlight.until;
        const hovered = this.hoverRepo === h.repo;
        const primary = hovered || highlighted;
        if ((pass === 0) !== primary) continue;

        const label = `${String(h.index + 1).padStart(2, '0')} · ${h.repo.name.toUpperCase()}`;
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

        // little stem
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

    // Soft shadow, body, ridge and creases are drawn as tapered ribbons in a
    // handful of batched fills instead of one ellipse path per history ring.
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
        const taper = 1 - (i / len) * 0.86;
        // subtle breathing wave along the body keeps the silhouette alive
        const wobble = 1 + 0.12 * Math.sin(this.time * 4.4 + i * 0.58 + w.seed);
        const r = w.radius * taper * mawK * wobble;
        const hw = r * 1.06;
        const mw = hw * (1.75 + 0.25 * Math.sin(i * 0.4 + w.seed));
        moundL.push({ x: pt.x + nx * mw, y: pt.y + ny * mw });
        moundR.push({ x: pt.x - nx * mw, y: pt.y - ny * mw });
        left.push({ x: pt.x + nx * hw, y: pt.y + ny * hw });
        right.push({ x: pt.x - nx * hw, y: pt.y - ny * hw });
        // shaded flank ribbon gives the tube cylindrical volume
        bellyL.push({ x: pt.x - nx * hw * 0.88, y: pt.y - ny * hw * 0.88 });
        bellyR.push({ x: pt.x - nx * hw * 0.28, y: pt.y - ny * hw * 0.28 });
        const rw = hw * 0.34;
        ridgeL.push({ x: pt.x - 1.5 + nx * rw, y: pt.y - 2.2 + ny * rw });
        ridgeR.push({ x: pt.x - 1.5 - nx * rw, y: pt.y - 2.2 - ny * rw });
      }

      const headPt = hist[0];
      const headR = w.radius * mawK * 1.06;

      // displaced-sand mound the body pushes up as it ploughs through the dune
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

      // soft under-shadow
      ctx.save();
      ctx.translate(3, 4);
      traceRibbon(left, right, len);
      ctx.fillStyle = shadowStyle;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(headPt.x, headPt.y, headR, 0, TAU);
      ctx.fill();
      ctx.restore();

      // body
      traceRibbon(left, right, len);
      ctx.fillStyle = bodyStyle;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(headPt.x, headPt.y, headR, 0, TAU);
      ctx.fill();

      // banded hide: alternating plated segments give the body a ribbed, leathery look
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

      // shaded flank
      traceRibbon(bellyL, bellyR, len);
      ctx.fillStyle = rgba(p.shadow, 0.16);
      ctx.fill();

      // sunlit ridge along the back
      traceRibbon(ridgeL, ridgeR, len);
      ctx.fillStyle = lightStyle;
      ctx.fill();

      // curved armour plates: each ring bows toward the head like a real worm segment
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
          const cx = (l.x + r.x) / 2 + (dx / dl) * bow + off;
          const cy = (l.y + r.y) / 2 + (dy / dl) * bow + off;
          ctx.moveTo(l.x + off, l.y + off);
          ctx.quadraticCurveTo(cx, cy, r.x + off, r.y + off);
        }
        ctx.stroke();
      }

      const head = hist[0];
      const neck = hist[Math.min(3, hist.length - 1)];
      const angle = Math.atan2(head.y - neck.y, head.x - neck.x);

      // rim light and closed maw slit on the snout
      ctx.save();
      ctx.translate(head.x, head.y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.arc(0, 0, headR * 0.84, -2.55, -0.55);
      ctx.strokeStyle = rgba(p.duneLight, 0.32);
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.stroke();
      // crest: three overlapping armour plates on the brow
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
        // tooth tips just showing through the closed lips
        ctx.fillStyle = rgba(p.duneLight, 0.9);
        for (let i = 0; i < 9; i += 1) {
          const a = (i / 9) * TAU;
          ctx.beginPath();
          ctx.arc(headR * 0.5 + Math.cos(a) * headR * 0.15, Math.sin(a) * headR * 0.49, 0.8, 0, TAU);
          ctx.fill();
        }
      }
      ctx.restore();

      // lure line
      if (w.state === 'lure' && w.lure && this.thumpers.includes(w.lure)) {
        ctx.setLineDash([2, 9]);
        ctx.beginPath();
        ctx.moveTo(head.x, head.y);
        ctx.lineTo(w.lure.x, w.lure.y);
        ctx.strokeStyle = rgba(p.accent, 0.18);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // a Fremen rider standing on the worm's back, hook-rope to the snout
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
        this._drawFremenFigure(ctx, rp.x, rp.y - 1, rang, this.time + w.rider.seed, 1, 'ride', 1.35);
      }

      // maw
      if (w.maw > 0.02) {
        const open = Math.max(0, Math.min(1, w.maw));
        const r = 24 * open;
        ctx.save();
        ctx.translate(head.x, head.y);
        ctx.rotate(angle);

        // raised sand rim
        const rim = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 1.8);
        rim.addColorStop(0, rgba(p.duneLight, 0.65));
        rim.addColorStop(0.6, rgba(p.duneMid, 0.8));
        rim.addColorStop(1, rgba(p.duneMid, 0));
        ctx.fillStyle = rim;
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.8, 0, TAU);
        ctx.fill();

        // wet, fleshy lip ring with a glint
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

        // deep throat with slow spiral rifling that pulls the eye inward
        const throat = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
        throat.addColorStop(0, 'rgba(6,2,1,1)');
        throat.addColorStop(0.55, 'rgba(34,12,4,0.97)');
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
            const ang = (k / 5) * TAU + f * 2.2;
            const rad = r * (0.92 - f * 0.78);
            if (st === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
            else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          }
          ctx.stroke();
        }
        ctx.restore();

        // concentric rings of curved crystalline teeth, counter-rotating like a grinder
        const ivory = mix(p.duneLight, [255, 250, 238], 0.45);
        const teethRing = (count, R0, toothLen, half, rot, tone, tipGlint) => {
          ctx.save();
          ctx.rotate(rot);
          for (let pass = 0; pass < 2; pass += 1) {
            if (pass === 0) {
              ctx.translate(0.8, 1.1);
              ctx.fillStyle = 'rgba(12,4,1,0.5)';
            } else {
              ctx.translate(-0.8, -1.1);
              ctx.fillStyle = tone;
            }
            ctx.beginPath();
            for (let i = 0; i < count; i += 1) {
              const a = (i / count) * TAU;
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
            ctx.fillStyle = 'rgba(255,255,255,0.85)';
            ctx.beginPath();
            for (let i = 0; i < count; i += 1) {
              const a = (i / count) * TAU + 0.2;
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

        // inner glow
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.2, 0, TAU);
        ctx.fillStyle = rgba(p.accent, 0.5 + 0.25 * Math.sin(this.time * 6));
        ctx.fill();

        // outer pressure ring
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
      // hammer cycle: slow wind-up, then a fast slam that lands exactly on the beat
      const ph = t.phase;
      const lift = ph < 0.82 ? (ph / 0.82) * (ph / 0.82) * (3 - 2 * (ph / 0.82)) : 1 - Math.pow((ph - 0.82) / 0.18, 2);
      const hit = ph < 0.1 ? 1 - ph / 0.1 : 0;
      ctx.save();
      ctx.translate(t.x, t.y);

      // shadow
      ctx.fillStyle = rgba(p.shadow, 0.28);
      ctx.beginPath();
      ctx.ellipse(8, 8, 22, 7, 0, 0, TAU);
      ctx.fill();

      // crater + berm where the stake bites the sand, cracking outward on impact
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
          const a = (i / 7) * TAU + 0.3;
          ctx.moveTo(Math.cos(a) * 9, 3 + Math.sin(a) * 3.6);
          ctx.lineTo(Math.cos(a) * (18 + hit * 8), 3 + Math.sin(a) * (7 + hit * 3));
        }
        ctx.stroke();
      }

      // stabiliser fins splayed into the sand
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

      // tapered spiked column, lit from the left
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
      // segment ribs
      ctx.strokeStyle = rgba(p.shadow, 0.45);
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let y = -4; y > -33; y -= 5) {
        const half = 4 - ((-y) / 36) * 1.6;
        ctx.moveTo(-half, y);
        ctx.lineTo(half, y);
      }
      ctx.stroke();
      // copper power band
      ctx.fillStyle = rgba(mix(p.accent, p.duneMid, 0.35), 0.95);
      ctx.fillRect(-3.7, -19, 7.4, 3);
      ctx.fillStyle = rgba(p.accentSoft, 0.6 + hit * 0.4);
      ctx.fillRect(-3.7, -19, 7.4, 0.9);
      // anvil collar the hammer lands on
      ctx.fillStyle = rgba(steelLit, 0.9);
      roundRect(ctx, -6.5, -30, 13, 3.4, 1.4);
      ctx.fill();

      // recoil spring between the collar and the hammer
      const hy = -34 - lift * 13;
      ctx.strokeStyle = rgba(p.duneLight, 0.8);
      ctx.lineWidth = 1;
      ctx.beginPath();
      const turns = 6;
      const top = hy + 6;
      const bot = -30;
      ctx.moveTo(0, bot);
      for (let i = 1; i <= turns; i += 1) {
        ctx.lineTo(i % 2 ? 4 : -4, bot + ((top - bot) * i) / turns);
      }
      ctx.stroke();

      // hammer: weighted head on a piston rod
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

      // impact flash on the collar
      if (hit > 0.02) {
        ctx.beginPath();
        ctx.arc(0, -29, 5 + hit * 12, 0, TAU);
        ctx.fillStyle = rgba(p.accentSoft, hit * 0.45);
        ctx.fill();
      }

      // beacon on the antenna tip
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

      // label
      ctx.font = '500 8.5px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const label = `THUMPER ${String(t.id).padStart(2, '0')}`;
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
    if (mode !== 'ride') {
      const step = Math.sin(phase * 10) * 1.8;
      ctx.strokeStyle = rgba(hood);
      ctx.lineWidth = 1.3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-1, -1.6);
      ctx.lineTo(-1 + step, -2.4);
      ctx.moveTo(-1, 1.6);
      ctx.lineTo(-1 - step, 2.4);
      ctx.stroke();
    }
    // flowing cloak
    const flap = Math.sin(phase * 7) * 1.2;
    ctx.fillStyle = rgba(cloak);
    ctx.beginPath();
    ctx.moveTo(1.5, -3);
    ctx.lineTo(-7 - (mode === 'ride' ? 2 : 0), flap);
    ctx.lineTo(1.5, 3);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 0, mode === 'plant' ? 3.4 : 4, 3.1, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = rgba(p.shadow, 0.5);
    ctx.lineWidth = 0.6;
    ctx.stroke();
    // hooded head with the famous blue-in-blue eyes
    ctx.beginPath();
    ctx.arc(1.9, 0, 2, 0, TAU);
    ctx.fillStyle = rgba(hood);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(3.2, 0, 0.7, 0, TAU);
    ctx.fillStyle = 'rgba(110,190,255,0.95)';
    ctx.fill();
    ctx.restore();
  }

  _drawFremen(ctx) {
    const p = this.pal;
    for (const f of this.fremen) {
      this._drawFremenFigure(ctx, f.x, f.y, f.heading, f.phase, f.fade, f.state === 'plant' ? 'plant' : 'walk', 1.25);
    }
    // charges strapped to harvesters: a blinking red beacon that quickens toward the blast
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
      ctx.fillStyle = on ? 'rgba(255,70,50,1)' : 'rgba(120,30,24,0.9)';
      ctx.beginPath();
      ctx.arc(-1.5, 0, 1.8, 0, TAU);
      ctx.fill();
      if (on) {
        ctx.beginPath();
        ctx.arc(-1.5, 0, 7 + k * 6, 0, TAU);
        ctx.strokeStyle = 'rgba(255,90,60,0.4)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  _smokeSprite(color) {
    const key = `${Math.round(color[0] / 6)},${Math.round(color[1] / 6)},${Math.round(color[2] / 6)}`;
    const cache = this._smokeCache || (this._smokeCache = new Map());
    let c = cache.get(key);
    if (!c) {
      if (cache.size > 40) cache.clear();
      c = document.createElement('canvas');
      c.width = c.height = 48;
      const x = c.getContext('2d');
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
        // blurred, expanding spice smoke: radial-gradient puffs that fade in from nothing,
        // so the plume never sits as a solid blob on top of the machine
        const age = 1 - alpha;
        const grow = 1 + age * 3.6;
        const r = particle.size * grow * 1.5;
        const fade = Math.min(1, age * 5) * alpha;
        ctx.globalCompositeOperation = this.nightT > 0.4 ? 'lighter' : 'source-over';
        // pre-rendered soft sprite: far cheaper than building a gradient per particle per frame
        ctx.globalAlpha = Math.min(1, fade * 0.9);
        ctx.drawImage(this._smokeSprite(particle.color), particle.x - r, particle.y - r, r * 2, r * 2);
        ctx.globalAlpha = 1;
      } else if (particle.puff) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = rgba(particle.color, alpha * 0.2);
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * (1 + (1 - alpha) * 2.4), 0, TAU);
        ctx.fill();
      } else if (particle.glow) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = rgba(particle.color, alpha * 0.7);
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 1.3, 0, TAU);
        ctx.fill();
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = rgba(particle.color, alpha * 0.75);
        ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
      }
    }
    ctx.globalCompositeOperation = 'source-over';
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
    ctx.lineCap = 'round';

    // curved gust arcs spiralling around the moving cursor
    for (let i = 0; i < 3; i += 1) {
      const r = 30 + i * 24 + Math.sin(this.time * 6 + i) * 3;
      const start = this.time * (2.2 + i * 0.8) + i * 2.1;
      ctx.beginPath();
      ctx.arc(px, py, r, start, start + 1.1 + k * 1.5);
      ctx.strokeStyle = rgba(i === 0 ? pal.duneLight : pal.glow, k * (0.42 - i * 0.11));
      ctx.lineWidth = i === 0 ? 1.8 : 1.1;
      ctx.stroke();
    }

    // grains lifted into the cursor's orbit
    for (let i = 0; i < 12; i += 1) {
      const ang = this.time * 3.4 + i * 0.63 + i * i * 0.17;
      const rr = 20 + (i % 6) * 14 + Math.sin(this.time * 9 + i) * 4;
      const a = k * (0.82 - i * 0.055);
      if (a <= 0.02) continue;
      const gx = px + Math.cos(ang) * rr;
      const gy = py + Math.sin(ang) * rr * 0.78;
      ctx.fillStyle = rgba(i % 3 === 0 ? pal.glow : pal.duneLight, a);
      const s = 1.4 + (i % 3) * 0.6;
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
    ctx.textAlign = 'center';
    ctx.fillText('PLANT THUMPER', x, y + 50);
    ctx.restore();
  }

  /* ------------------------------------------------------------
     loop
     ------------------------------------------------------------ */

  _frame = (now) => {
    if (!this.running) return;
    const rawDt = (now - this.last) / 1000 || 0.016;
    this.last = now;
    const dt = Math.min(0.05, rawDt);

    // Once the hero is scrolled away the canvas is just a living backdrop:
    // keep animating, but at ~20 fps so sections and scrolling stay light.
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
    this._updateEngineAudio(dt);
    this._updateView(dt);
    this._updateWorms(dt);
    this._updateThumpers(dt);
    this._updateRhythm();
    this._updateCamera(dt);
    this._draw();
    this._emitStats();

    // Adaptive quality: if the frame rate sags, step DPR and grain density down.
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
  };
}
