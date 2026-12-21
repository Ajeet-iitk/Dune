/* ============================================================
   ARRAKIS — spice drift overlay
   Floating spice motes across every section of the site.
   Canvas 2D · palette follows the desert day/night engine
   ============================================================ */

const TAU = Math.PI * 2;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const rgba = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

const DAY_SPICE = {
  accent: [255, 115, 38],
  accentSoft: [255, 176, 102],
  glow: [255, 196, 118],
};

const NIGHT_SPICE = {
  accent: [255, 133, 63],
  accentSoft: [255, 186, 120],
  glow: [255, 154, 86],
};

export class SpiceField {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.engine = options.engine || null;
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    this._spriteKey = '';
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
    window.addEventListener('resize', this._onResize, { passive: true });
    document.addEventListener('visibilitychange', this._onVisibility);
    window.addEventListener('arrakis:spice', this._onSpice);
    window.addEventListener(
      'pointermove',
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
    window.addEventListener('pointerleave', () => {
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
      p.x = clamp(p.x, -20, this.w + 20);
      p.y = clamp(p.y, -20, this.h + 20);
    }
  }

  _targetAmbient() {
    const qf = this.engine ? [1, 0.78, 0.55][this.engine.quality] || 1 : 1;
    const base = this.reduced ? 24 : this.w < 760 ? 42 : 78;
    return Math.round(base * qf + this.duneMix * (this.reduced ? 16 : 52));
  }

  _makeAmbient() {
    const z = rand(0.35, 1.15);
    const slow = this.reduced ? 0.22 : 1;
    return {
      x: rand(0, this.w),
      y: rand(0, this.h),
      z,
      size: rand(0.75, 2.35) * z,
      vx: rand(8, 26) * z * slow,
      vy: -rand(2, 12) * z * slow,
      sway: rand(6, 22) * z * slow,
      phase: rand(0, TAU),
      twinkle: rand(0.8, 2.6),
      color: Math.random() < 0.38 ? 'accent' : Math.random() < 0.78 ? 'accentSoft' : 'glow',
      baseAlpha: rand(0.3, 0.86),
      kind: Math.random() < 0.28 ? 'ember' : 'mote',
      life: Infinity,
      maxLife: 1,
      burst: false,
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
      const angle = rand(0, TAU);
      const speed = rand(24, 150) * power;
      const z = rand(0.6, 1.35);
      const life = rand(0.7, 2.1);
      this.particles.push({
        x: x + rand(-8, 8),
        y: y + rand(-8, 8),
        z,
        size: rand(1.1, 3.1) * z,
        vx: Math.cos(angle) * speed + rand(-20, 20),
        vy: Math.sin(angle) * speed - rand(4, 46),
        sway: rand(4, 14),
        phase: rand(0, TAU),
        twinkle: rand(2, 5),
        color: Math.random() < 0.5 ? 'accent' : Math.random() < 0.8 ? 'accentSoft' : 'glow',
        baseAlpha: rand(0.55, 0.95),
        kind: Math.random() < 0.45 ? 'ember' : 'mote',
        life,
        maxLife: life,
        drag: 0.965,
        burst: true,
      });
    }
  }

  _palette() {
    // Follow the desert's day/night sweep in coarse steps so the glow sprites
    // are only rebuilt a handful of times during a transition.
    if (this.engine && typeof this.engine.nightT === 'number') {
      const t = Math.round(clamp(this.engine.nightT, 0, 1) * 8) / 8;
      if (this._palT !== t || !this._pal) {
        this._palT = t;
        const mix = (a, b) => [
          Math.round(lerp(a[0], b[0], t)),
          Math.round(lerp(a[1], b[1], t)),
          Math.round(lerp(a[2], b[2], t)),
        ];
        this._pal = {
          accent: mix(DAY_SPICE.accent, NIGHT_SPICE.accent),
          accentSoft: mix(DAY_SPICE.accentSoft, NIGHT_SPICE.accentSoft),
          glow: mix(DAY_SPICE.glow, NIGHT_SPICE.glow),
        };
      }
      return this._pal;
    }
    return document.documentElement.dataset.theme === 'night' ? NIGHT_SPICE : DAY_SPICE;
  }

  _ensureSprites(pal) {
    const key = `${pal.accent.join(',')}|${pal.accentSoft.join(',')}|${pal.glow.join(',')}`;
    if (this._sprites && this._spriteKey === key) return this._sprites;
    const make = (color) => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const g = c.getContext('2d');
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, rgba(color, 0.95));
      grad.addColorStop(0.25, rgba(color, 0.55));
      grad.addColorStop(0.6, rgba(color, 0.16));
      grad.addColorStop(1, rgba(color, 0));
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
      return c;
    };
    this._sprites = {
      accent: make(pal.accent),
      accentSoft: make(pal.accentSoft),
      glow: make(pal.glow),
      core: {
        accent: rgba(pal.accent, 1),
        accentSoft: rgba(pal.accentSoft, 1),
        glow: rgba(pal.glow, 1),
      },
    };
    this._spriteKey = key;
    return this._sprites;
  }

  _update(dt) {
    const duneTarget = this.engine && this.engine.duneActive ? 1 : 0;
    this.duneMix = lerp(this.duneMix, duneTarget, 1 - Math.pow(0.02, dt));

    // Keep the ambient population topped up (more motes in Dune mode).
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

    // Dune mode: rolling spice storms across the battlefield.
    if (this.duneMix > 0.35) {
      this._stormTimer -= dt;
      if (this._stormTimer <= 0) {
        this._stormTimer = rand(0.14, 0.4);
        this._burst(rand(0, this.w), rand(0.12, 0.95) * this.h, rand(4, 10), 0.75 + this.duneMix * 0.4);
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
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < this.particles.length; i += 1) {
      const p = this.particles[i];
      if (p.x < -40 || p.x > w + 40 || p.y < -40 || p.y > h + 40) continue;
      const fade = p.burst ? clamp(p.life / p.maxLife, 0, 1) : 1;
      const tw = 0.55 + 0.45 * Math.sin(t * p.twinkle + p.phase);
      const alpha = clamp(p.baseAlpha * fade * (0.5 + 0.5 * tw) * (1 + this.duneMix * 0.35), 0, 1);
      if (alpha <= 0.012) continue;
      const sprite = sprites[p.color] || sprites.accent;
      const r = p.size * (p.kind === 'ember' ? 7.5 : 4.2) * (1 + this.duneMix * 0.22);
      ctx.globalAlpha = alpha * (p.kind === 'ember' ? 0.72 : 0.5);
      ctx.drawImage(sprite, p.x - r, p.y - r, r * 2, r * 2);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = sprites.core[p.color] || sprites.core.accent;
      const cs = Math.max(1, p.size * 0.9);
      ctx.fillRect(p.x - cs * 0.5, p.y - cs * 0.5, cs, cs);
    }
    ctx.restore();
  }

  _frame = (now) => {
    if (!this.running) return;
    const rawDt = (now - this.last) / 1000 || 0.016;
    this.last = now;
    const dt = Math.min(0.05, rawDt);
    this.time += dt;
    this._update(dt);
    this._draw();
    this._raf = requestAnimationFrame(this._frame);
  };

  destroy() {
    this.running = false;
    cancelAnimationFrame(this._raf);
    window.removeEventListener('resize', this._onResize);
    document.removeEventListener('visibilitychange', this._onVisibility);
    window.removeEventListener('arrakis:spice', this._onSpice);
  }
}
