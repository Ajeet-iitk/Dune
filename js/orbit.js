/* ARRAKIS ORBIT: the Spice Guild's Heighliner above the planet.
   Every repository is a navigator's ship: ships ferry spice up from the surface,
   dock with the Heighliner, and fold space when the spice is strong enough. */

const TAU = Math.PI * 2;
const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967295;
}

function hexToRgb(hex) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex || '');
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 160, 90];
}

export function initOrbit({ canvas, getRepos, onSelect, hud }) {
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  const stage = canvas.parentElement;

  let W = 0;
  let H = 0;
  let dpr = 1;
  let visible = false;
  let raf = 0;
  let last = 0;
  let time = 0;

  let planet = null; // pre-rendered layers
  let stars = null;
  const ships = [];
  const motes = [];
  const rings = [];
  const state = { spice: 0, folds: 0, heat: 0, jump: null, flash: 0 };
  const pointer = { x: -999, y: -999, inside: false };
  let hover = null;
  let repoSig = '';
  let feedTimer = 3;
  let foldTimer = 11;
  let hudTimer = 0;
  let planetTick = 0;
  const geo = { cx: 0, cy: 0, R: 0, hx: 0, hy: 0, hw: 0, hh: 0, tilt: -0.2 };

  /* ---------- planet: a real rotating sphere, shaded per pixel ---------- */

  // value noise for the surface texture
  const nz = (x, y, seed) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const h = (a, b) => {
      let n = Math.imul(a + seed * 131, 374761393) + Math.imul(b + seed * 977, 668265263);
      n = Math.imul(n ^ (n >>> 13), 1274126177);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
    };
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v);
  };
  const fbm = (x, y, seed, oct = 4) => {
    let amp = 0.5;
    let f = 1;
    let sum = 0;
    for (let i = 0; i < oct; i += 1) {
      sum += nz(x * f, y * f, seed + i) * amp;
      amp *= 0.5;
      f *= 2.03;
    }
    return sum;
  };

  function buildPlanet() {
    const R = geo.R;
    const TW = 384;
    const TH = 192;
    // equirectangular colour + dust textures (generated once)
    if (!planet || !planet.tex) {
      const tex = new Uint8ClampedArray(TW * TH * 4);
      const dust = new Uint8ClampedArray(TW * TH);
      for (let y = 0; y < TH; y += 1) {
        const lat = (0.5 - y / TH) * Math.PI;
        const stretch = 1 / Math.max(0.25, Math.cos(lat));
        for (let x = 0; x < TW; x += 1) {
          const u = x / TW;
          // seamless horizontally: sample noise on a cylinder
          const ang = u * TAU;
          const cx = Math.cos(ang) * 2.4;
          const cz = Math.sin(ang) * 2.4;
          const big = fbm(cx + 5, cz + y * 0.012, 11, 5);
          const ridge = fbm(cx * 3 + 9, cz * 3 + y * 0.05 * stretch * 0.4, 23, 3);
          const stripe = 0.5 + 0.5 * Math.sin(y * 0.55 + big * 9 + ridge * 5);
          const rock = fbm(cx * 1.4 + 31, cz * 1.4 + y * 0.02, 41, 4);
          let r = 214;
          let g = 160;
          let b = 98;
          // warm/cool variation and dune ripples
          const t = clamp(big * 1.3 - 0.2, 0, 1);
          r = lerp(236, 178, t);
          g = lerp(184, 118, t);
          b = lerp(112, 68, t);
          const rip = (stripe - 0.5) * 22 + (ridge - 0.5) * 30;
          r += rip;
          g += rip * 0.85;
          b += rip * 0.6;
          // dark basalt plateaus (the Shield Wall country)
          const dark = clamp((rock - 0.62) * 4, 0, 1);
          r = lerp(r, 70, dark * 0.85);
          g = lerp(g, 52, dark * 0.85);
          b = lerp(b, 44, dark * 0.85);
          // polar caps
          const pole = clamp((Math.abs(lat) - 1.28) * 9, 0, 1);
          r = lerp(r, 238, pole);
          g = lerp(g, 232, pole);
          b = lerp(b, 226, pole);
          const i = (y * TW + x) * 4;
          tex[i] = r;
          tex[i + 1] = g;
          tex[i + 2] = b;
          tex[i + 3] = 255;
          dust[y * TW + x] = clamp((fbm(cx * 2 + 70, cz * 2 + y * 0.03, 53, 4) - 0.46) * 3.2, 0, 1) * 255;
        }
      }
      planet = { tex, dust, TW, TH, rot: 0, rot2: 0 };
    }

    // render target is a smaller canvas, upscaled smooth: sphere pixels cost O(Rs^2)
    const Rs = Math.round(clamp(R * 0.6, 70, 150));
    const D = Rs * 2;
    const rc = document.createElement('canvas');
    rc.width = D;
    rc.height = D;
    planet.rc = rc;
    planet.rctx = rc.getContext('2d');
    planet.img = planet.rctx.createImageData(D, D);
    planet.Rs = Rs;
    planet.D = D;

    // atmosphere halo (screen-space, drawn behind the sphere)
    const glowS = Math.ceil(R * 2.6);
    const glow = document.createElement('canvas');
    glow.width = glowS;
    glow.height = glowS;
    const g2 = glow.getContext('2d');
    g2.translate(glowS / 2, glowS / 2);
    const ag = g2.createRadialGradient(0, 0, R * 0.94, 0, 0, R * 1.22);
    ag.addColorStop(0, 'rgba(255,175,95,0.6)');
    ag.addColorStop(0.28, 'rgba(255,125,60,0.22)');
    ag.addColorStop(1, 'rgba(255,100,40,0)');
    g2.fillStyle = ag;
    g2.fillRect(-glowS / 2, -glowS / 2, glowS, glowS);
    planet.glow = glow;
    planet.glowS = glowS;

    // sietch / city lights (lat, lon)
    planet.sietches = [];
    for (let i = 0; i < 26; i += 1) planet.sietches.push({ lat: rand(-1.0, 1.0), lon: rand(0, TAU), p: rand(0, TAU) });
  }

  // sun direction in view space (upper right, toward the viewer)
  const SUN = (() => {
    const v = [0.72, -0.5, 0.48];
    const m = Math.hypot(...v);
    return v.map((c) => c / m);
  })();
  const TILT = 0.42; // axial tilt toward the viewer

  function renderPlanet() {
    const { Rs, D, img, tex, dust, TW, TH } = planet;
    const data = img.data;
    const rot = planet.rot;
    const rot2 = planet.rot2;
    const cT = Math.cos(TILT);
    const sT = Math.sin(TILT);
    let p = 0;
    for (let py = 0; py < D; py += 1) {
      const ny = (py + 0.5 - Rs) / Rs;
      for (let px = 0; px < D; px += 1, p += 4) {
        const nx = (px + 0.5 - Rs) / Rs;
        const r2 = nx * nx + ny * ny;
        if (r2 >= 1) {
          data[p + 3] = 0;
          continue;
        }
        const nzv = Math.sqrt(1 - r2);
        // undo the axial tilt to find the point on the (untilted) sphere
        const y2 = ny * cT - nzv * sT;
        const z2 = ny * sT + nzv * cT;
        const lat = Math.asin(y2);
        const lon = Math.atan2(nx, z2);
        let u = (lon + rot) / TAU;
        u -= Math.floor(u);
        const v = 0.5 - lat / Math.PI;
        const ti = ((v * TH) | 0) * TW + ((u * TW) | 0);
        let r = tex[ti * 4];
        let g = tex[ti * 4 + 1];
        let b = tex[ti * 4 + 2];
        // drifting dust layer rotates on its own, a touch faster than the ground
        let u2 = (lon + rot2) / TAU;
        u2 -= Math.floor(u2);
        const dv = dust[((v * TH) | 0) * TW + ((u2 * TW) | 0)] / 255;
        // lighting
        const dot = nx * SUN[0] + ny * SUN[1] + nzv * SUN[2];
        const lit = dot <= -0.1 ? 0 : dot >= 0.5 ? 1 : (dot + 0.1) / 0.6;
        const k = lit * lit * (3 - 2 * lit);
        // dust catches the light: brighter, warmer
        r += dv * 52 * k;
        g += dv * 38 * k;
        b += dv * 20 * k;
        const limb = Math.pow(nzv, 0.42);
        const shade = (0.05 + k * 1.08) * limb;
        r *= shade;
        g *= shade;
        b *= shade;
        // cool earthshine on the night side so it is never pure black
        const night = (1 - k) * 0.5;
        r += 6 * night;
        g += 8 * night;
        b += 20 * night;
        // atmospheric rim on the lit limb
        const rim = Math.pow(1 - nzv, 2.6) * (0.25 + k * 0.9);
        r += 255 * rim * 0.55;
        g += 150 * rim * 0.45;
        b += 70 * rim * 0.3;
        data[p] = r > 255 ? 255 : r;
        data[p + 1] = g > 255 ? 255 : g;
        data[p + 2] = b > 255 ? 255 : b;
        data[p + 3] = 255;
      }
    }
    planet.rctx.putImageData(img, 0, 0);
  }

  function buildStars() {
    const c = document.createElement('canvas');
    c.width = Math.ceil(W * dpr);
    c.height = Math.ceil(H * dpr);
    const x = c.getContext('2d');
    x.scale(dpr, dpr);
    const bgG = x.createLinearGradient(0, 0, 0, H);
    bgG.addColorStop(0, '#04050c');
    bgG.addColorStop(1, '#0a0710');
    x.fillStyle = bgG;
    x.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i += 1) {
      const r = Math.random() < 0.08 ? rand(1.2, 1.9) : rand(0.4, 1.1);
      x.fillStyle = `rgba(${Math.random() < 0.2 ? '255,214,170' : '215,228,255'},${rand(0.25, 0.95).toFixed(2)})`;
      x.beginPath();
      x.arc(rand(0, W), rand(0, H), r, 0, TAU);
      x.fill();
    }
    // a faint nebula wash behind the Heighliner
    const n = x.createRadialGradient(W * 0.72, H * 0.2, 0, W * 0.72, H * 0.2, W * 0.5);
    n.addColorStop(0, 'rgba(80,100,190,0.16)');
    n.addColorStop(0.5, 'rgba(120,60,140,0.06)');
    n.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = n;
    x.fillRect(0, 0, W, H);
    stars = c;
  }

  function resize() {
    const r = stage.getBoundingClientRect();
    W = Math.max(320, Math.floor(r.width));
    H = Math.max(360, Math.floor(r.height));
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    const narrow = W < 760;
    geo.R = Math.min(narrow ? W * 0.34 : W * 0.21, H * 0.38);
    geo.cx = narrow ? W * 0.34 : W * 0.27;
    geo.cy = H * (narrow ? 0.7 : 0.64);
    geo.hw = Math.min(W * (narrow ? 0.7 : 0.46), 560);
    geo.hh = geo.hw * 0.19;
    geo.hx = W * (narrow ? 0.62 : 0.68);
    geo.hy = H * (narrow ? 0.2 : 0.24);
    buildPlanet();
    buildStars();
  }

  /* ---------- ships ---------- */

  function syncShips() {
    const repos = (getRepos() || []).slice(0, 44);
    const sig = repos.map((r) => r.name).join('|');
    if (sig === repoSig) return;
    repoSig = sig;
    const byName = new Map(ships.map((s) => [s.repo.name, s]));
    ships.length = 0;
    repos.forEach((repo, i) => {
      const prev = byName.get(repo.name);
      if (prev) {
        prev.repo = repo;
        ships.push(prev);
        return;
      }
      const h = hash(repo.name);
      const ring = i % 4;
      ships.push({
        repo,
        rgb: hexToRgb(repo.color),
        ring,
        theta: rand(0, TAU),
        speed: (0.05 + h * 0.07) * (ring % 2 ? -1 : 1) * (REDUCED ? 0.3 : 1),
        size: clamp(4.5 + Math.log10(Math.max(1, repo.size || 100)) * 1.5 + (repo.stars || 0) * 0.15, 5, 11),
        mode: 'orbit',
        t: 0,
        u: 0,
        trail: [],
        sx: 0,
        sy: 0,
        sa: 0,
        sc: 1,
        alpha: 1,
        hold: false,
      });
    });
  }

  function orbitPos(sh) {
    const R = geo.R;
    const rx = R * (1.22 + sh.ring * 0.2) + 20;
    const ry = rx * 0.3;
    const T = geo.tilt;
    const c = Math.cos(sh.theta);
    const s = Math.sin(sh.theta);
    const x = geo.cx + rx * c * Math.cos(T) - ry * s * Math.sin(T);
    const y = geo.cy + rx * c * Math.sin(T) + ry * s * Math.cos(T);
    return { x, y, depth: s, rx, ry };
  }

  function dockPoint() {
    // underside of the Heighliner, facing the planet
    return { x: geo.hx - geo.hw * 0.12 + Math.sin(time * 0.3) * 4, y: geo.hy + geo.hh * 0.62 + Math.cos(time * 0.4) * 3 };
  }

  function addRing(x, y, color, size = 70, life = 1.2) {
    rings.push({ x, y, color, size, t: 0, life });
  }

  function dispatchFerry(sh) {
    sh.mode = 'out';
    sh.t = 0;
  }

  function dispatchFold(sh) {
    sh.mode = 'fold';
    sh.t = 0;
    const p = orbitPos(sh);
    sh.fx = p.x;
    sh.fy = p.y;
    sh.fa = sh.sa;
  }

  function startJump() {
    if (state.jump) return;
    state.jump = { t: 0 };
    ships.forEach((s) => {
      if (s.mode === 'orbit' && Math.random() < 0.5) dispatchFold(s);
    });
  }

  /* ---------- update ---------- */

  function update(dt) {
    time += dt;
    syncShipsTimer -= dt;
    if (syncShipsTimer <= 0) {
      syncShipsTimer = 2;
      syncShips();
    }

    feedTimer -= dt;
    if (feedTimer <= 0 && ships.length) {
      feedTimer = rand(1.6, 3.2);
      const free = ships.filter((s) => s.mode === 'orbit' && s.alpha > 0.9);
      if (free.length) dispatchFerry(free[(Math.random() * free.length) | 0]);
    }
    foldTimer -= dt;
    if (foldTimer <= 0 && ships.length) {
      foldTimer = rand(12, 20);
      const free = ships.filter((s) => s.mode === 'orbit' && s.alpha > 0.9);
      if (free.length) dispatchFold(free[(Math.random() * free.length) | 0]);
    }

    state.heat = lerp(state.heat, clamp(0.25 + state.spice / 40, 0.25, 1), dt * 0.5);
    state.flash *= Math.pow(0.04, dt);

    if (state.jump) {
      state.jump.t += dt;
      if (state.jump.t > 1.75 && !state.jump.flashed) {
        state.jump.flashed = true;
        state.flash = 1;
        state.folds += 1;
        state.spice = Math.max(0, state.spice - 6);
      }
      if (state.jump.t > 4.2) state.jump = null;
    }

    for (const sh of ships) {
      sh.theta += sh.speed * dt;
      sh.t += dt;
      const o = orbitPos(sh);
      let x = o.x;
      let y = o.y;
      let alpha = 1;
      if (sh.mode === 'out' || sh.mode === 'hold' || sh.mode === 'back') {
        const dock = dockPoint();
        const dur = sh.mode === 'hold' ? 1.3 : 3.4;
        const k = clamp(sh.t / dur, 0, 1);
        sh.u = sh.mode === 'out' ? ease(k) : sh.mode === 'hold' ? 1 : 1 - ease(k);
        const mx = (o.x + dock.x) / 2 + 60;
        const my = (o.y + dock.y) / 2 - 40;
        const u = sh.u;
        x = (1 - u) * (1 - u) * o.x + 2 * (1 - u) * u * mx + u * u * dock.x;
        y = (1 - u) * (1 - u) * o.y + 2 * (1 - u) * u * my + u * u * dock.y;
        if (k >= 1) {
          if (sh.mode === 'out') {
            sh.mode = 'hold';
            sh.t = 0;
            addRing(dock.x, dock.y, 'rgba(255,170,90,1)', 46, 1);
          } else if (sh.mode === 'hold') {
            sh.mode = 'back';
            sh.t = 0;
            state.spice += 1;
            state.flash = Math.max(state.flash, 0.25);
          } else {
            sh.mode = 'orbit';
            sh.t = 0;
          }
        }
      } else if (sh.mode === 'fold') {
        const k = clamp(sh.t / 1.3, 0, 1);
        const dist = k * k * 900;
        x = sh.fx + Math.cos(sh.fa) * dist;
        y = sh.fy + Math.sin(sh.fa) * dist;
        alpha = 1 - k * k * 0.3;
        if (k >= 1) {
          sh.mode = 'gone';
          sh.t = 0;
          state.flash = Math.max(state.flash, 0.55);
          state.folds += 1;
          addRing(clamp(x, 0, W), clamp(y, 0, H), 'rgba(150,190,255,1)', 120, 1.1);
        }
      } else if (sh.mode === 'gone') {
        alpha = 0;
        x = -999;
        if (sh.t > 5) {
          sh.mode = 'arrive';
          sh.t = 0;
          addRing(o.x, o.y, 'rgba(150,190,255,1)', 90, 1.2);
        }
      } else if (sh.mode === 'arrive') {
        alpha = clamp(sh.t / 1.4, 0, 1);
        if (sh.t > 1.4) sh.mode = 'orbit';
      }
      // heading from motion
      if (sh.px !== undefined && x > -900) {
        const dx = x - sh.px;
        const dy = y - sh.py;
        if (dx * dx + dy * dy > 0.01) sh.sa = Math.atan2(dy, dx);
      }
      sh.px = x;
      sh.py = y;
      sh.sx = x;
      sh.sy = y;
      sh.sc = 0.78 + 0.34 * o.depth;
      sh.depth = o.depth;
      sh.alpha = alpha;
      if (alpha > 0.05) {
        sh.trail.push({ x, y });
        if (sh.trail.length > 12) sh.trail.shift();
      } else sh.trail.length = 0;
    }

    // spice rising from the surface toward the Heighliner
    if (!REDUCED && Math.random() < dt * (3 + state.heat * 5)) {
      const a = rand(-1.5, -0.3);
      const sx = geo.cx + Math.cos(a) * geo.R;
      const sy = geo.cy + Math.sin(a) * geo.R;
      const dock = dockPoint();
      motes.push({ sx, sy, dx: dock.x + rand(-20, 20), dy: dock.y + rand(-4, 10), t: 0, dur: rand(3.2, 5.2), bend: rand(-60, 60) });
    }
    for (let i = motes.length - 1; i >= 0; i -= 1) {
      motes[i].t += dt / motes[i].dur;
      if (motes[i].t >= 1) motes.splice(i, 1);
    }
    for (let i = rings.length - 1; i >= 0; i -= 1) {
      rings[i].t += dt / rings[i].life;
      if (rings[i].t >= 1) rings.splice(i, 1);
    }

    // hover hit-test (nearest visible ship under the pointer)
    hover = null;
    if (pointer.inside) {
      let best = 18;
      for (const sh of ships) {
        if (sh.alpha < 0.6) continue;
        const d = Math.hypot(sh.sx - pointer.x, sh.sy - pointer.y);
        if (d < best) {
          best = d;
          hover = sh;
        }
      }
    }

    hudTimer -= dt;
    if (hudTimer <= 0) {
      hudTimer = 0.4;
      updateHud();
    }
  }
  let syncShipsTimer = 0;

  /* ---------- draw ---------- */

  const mkGlow = (inner) => {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, inner);
    g.addColorStop(1, 'rgba(100,140,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 32, 32);
    return c;
  };
  const glowWarm = mkGlow('rgba(255,190,110,0.95)');
  const glowCool = mkGlow('rgba(150,200,255,0.9)');

  function drawShip(sh) {
    if (sh.alpha < 0.02) return;
    const s = sh.size * sh.sc;
    const [r, g, b] = sh.rgb;
    // faint wake
    if (sh.trail.length > 2) {
      ctx.beginPath();
      ctx.moveTo(sh.trail[0].x, sh.trail[0].y);
      for (const p of sh.trail) ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = `rgba(${r},${g},${b},${0.3 * sh.alpha})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(sh.sx, sh.sy);
    ctx.rotate(sh.sa);
    ctx.globalAlpha = sh.alpha;
    // engine glow: guild blue when cruising, spice orange while ferrying
    const ferry = sh.mode === 'out' || sh.mode === 'back';
    ctx.drawImage(ferry ? glowWarm : glowCool, -s * 2.5, -s * 1.6, s * 3.2, s * 3.2);
    // hull
    ctx.beginPath();
    ctx.moveTo(s * 1.7, 0);
    ctx.lineTo(-s * 0.5, -s * 0.78);
    ctx.lineTo(-s * 1.05, -s * 0.38);
    ctx.lineTo(-s * 0.85, 0);
    ctx.lineTo(-s * 1.05, s * 0.38);
    ctx.lineTo(-s * 0.5, s * 0.78);
    ctx.closePath();
    ctx.fillStyle = '#15161c';
    ctx.fill();
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = `rgb(${r},${g},${b})`;
    ctx.stroke();
    ctx.fillStyle = `rgba(${r},${g},${b},0.9)`;
    ctx.fillRect(-s * 0.2, -s * 0.12, s * 0.9, s * 0.24);
    if (sh.mode === 'fold') {
      const k = clamp(sh.t / 1.3, 0, 1);
      ctx.fillStyle = `rgba(190,215,255,${0.6 * k})`;
      ctx.fillRect(-s * 2 - k * 140, -1, s * 2 + k * 140, 2);
    }
    ctx.restore();
    if (hover === sh) {
      ctx.beginPath();
      ctx.arc(sh.sx, sh.sy, s * 2.4 + Math.sin(time * 6) * 1.2, 0, TAU);
      ctx.strokeStyle = 'rgba(255,200,130,0.9)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([3, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  function drawHeighliner() {
    const j = state.jump;
    let off = 0;
    let stretch = 1;
    let a = 1;
    if (j) {
      if (j.t < 1.75) {
        const k = ease(clamp(j.t / 1.75, 0, 1));
        off = k * W * 0.9;
        stretch = 1 + k * 1.4;
        a = 1 - k * 0.85;
      } else {
        const k = ease(clamp((j.t - 2.0) / 2.2, 0, 1));
        off = -(1 - k) * W * 0.9;
        stretch = 1 + (1 - k) * 0.9;
        a = k;
      }
    }
    const { hw, hh } = geo;
    const bob = Math.sin(time * 0.35) * 5;
    const px = (pointer.inside ? (pointer.x / W - 0.5) * -14 : 0);
    ctx.save();
    ctx.translate(geo.hx + off + px, geo.hy + bob);
    ctx.rotate(-0.1);
    ctx.scale(stretch, 1);
    ctx.globalAlpha = a;

    // engine glow: one pre-rendered sprite, brightness follows the spice heat
    const ex = hw * 0.5;
    const gr = hh * (2.2 + state.heat * 2.2);
    ctx.globalAlpha = a * clamp(0.55 + state.heat * 0.45, 0, 1);
    ctx.drawImage(engineGlow, ex - gr, -gr, gr * 2, gr * 2);
    ctx.globalAlpha = a;

    // static hull (ribs, bays, nozzles, lettering) is painted once per size
    if (!hullCache || hullCache.key !== `${hw}x${hh}`) buildHull();
    ctx.drawImage(hullCache.c, -hw / 2 - hullCache.pad, -hh / 2 - hullCache.pad, hullCache.c.width / hullCache.s, hullCache.c.height / hullCache.s);

    // lit cabin windows flicker softly (positions and seeds precomputed)
    for (const w of windows) {
      const on = 0.35 + 0.65 * Math.abs(Math.sin(time * w.sp + w.ph));
      ctx.fillStyle = w.blue ? `rgba(130,190,255,${on * 0.85})` : `rgba(255,${w.g},90,${on * 0.9})`;
      ctx.fillRect(-hw / 2 + w.x * hw, -hh / 2 + w.y * hh, hw * 0.014, hh * 0.05);
    }
    // docking bay strip lights and engine nozzles brighten as the holds fill
    ctx.fillStyle = `rgba(255,170,90,${0.4 + state.heat * 0.4})`;
    for (let i = 0; i < 4; i += 1) ctx.fillRect(-hw / 2 + hw * (0.2 + i * 0.13), hh * 0.47, hw * 0.07, 2);
    ctx.fillStyle = `rgba(190,225,255,${0.7 + state.heat * 0.3})`;
    for (let i = -1; i <= 1; i += 1) {
      ctx.beginPath();
      ctx.ellipse(hw / 2, i * hh * 0.28, hh * 0.08, hh * 0.16, 0, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  // ---- cached pieces ----
  const warp = Array.from({ length: 56 }, (_, i) => ({ x: hash(`x${i}`), y: hash(`w${i}`), s: 0.5 + hash(`s${i}`), l: 0.4 + hash(`l${i}`) }));
  let hullCache = null;
  let windows = [];
  const engineGlow = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(150,200,255,1)');
    g.addColorStop(0.4, 'rgba(90,130,255,0.45)');
    g.addColorStop(1, 'rgba(60,80,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return c;
  })();

  function buildHull() {
    const { hw, hh } = geo;
    const pad = 6;
    const sc = Math.min(dpr, 1.5);
    const c = document.createElement('canvas');
    c.width = Math.ceil((hw + pad * 2) * sc);
    c.height = Math.ceil((hh + pad * 2) * sc);
    const g = c.getContext('2d');
    g.scale(sc, sc);
    g.translate(pad + hw / 2, pad + hh / 2);
    const x0 = -hw / 2;
    g.beginPath();
    g.roundRect ? g.roundRect(x0, -hh / 2, hw, hh, hh * 0.22) : g.rect(x0, -hh / 2, hw, hh);
    const hull = g.createLinearGradient(0, -hh / 2, 0, hh / 2);
    hull.addColorStop(0, '#3a3d4a');
    hull.addColorStop(0.35, '#1d1f28');
    hull.addColorStop(1, '#07080b');
    g.fillStyle = hull;
    g.fill();
    g.lineWidth = 1.5;
    g.strokeStyle = 'rgba(160,175,210,0.35)';
    g.stroke();
    g.save();
    g.clip();
    g.strokeStyle = 'rgba(0,0,0,0.5)';
    g.lineWidth = 2;
    g.beginPath();
    for (let x = x0 + hw * 0.06; x < x0 + hw; x += hw * 0.062) {
      g.moveTo(x, -hh / 2);
      g.lineTo(x, hh / 2);
    }
    g.stroke();
    g.strokeStyle = 'rgba(190,205,240,0.1)';
    g.lineWidth = 1;
    g.beginPath();
    for (let x = x0 + hw * 0.06 + 2; x < x0 + hw; x += hw * 0.062) {
      g.moveTo(x, -hh / 2);
      g.lineTo(x, hh / 2);
    }
    g.stroke();
    g.fillStyle = '#020204';
    for (let i = 0; i < 4; i += 1) g.fillRect(x0 + hw * (0.2 + i * 0.13), hh * 0.28, hw * 0.07, hh * 0.22);
    g.restore();
    g.fillStyle = 'rgba(220,200,160,0.55)';
    g.font = `500 ${Math.max(8, hh * 0.13)}px "IBM Plex Mono", monospace`;
    g.textAlign = 'left';
    g.fillText('SPACING GUILD · HEIGHLINER 07', x0 + hw * 0.04, -hh * 0.36);
    hullCache = { c, pad, s: sc, key: `${hw}x${hh}` };

    windows = [];
    for (let row = 0; row < 3; row += 1) {
      for (let k = 0; k < 28; k += 1) {
        const f = hash(`${row}:${k}`);
        windows.push({ x: 0.04 + k * 0.031, y: 0.5 - 0.22 + row * 0.2, sp: 0.4 + f, ph: f * 20, blue: f < 0.25, g: Math.round(150 + f * 60) });
      }
    }
  }

  function drawPlanet() {
    const R = geo.R;
    ctx.drawImage(planet.glow, geo.cx - planet.glowS / 2, geo.cy - planet.glowS / 2);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(planet.rc, geo.cx - R, geo.cy - R, R * 2, R * 2);

    // sietch lights on the night side, projected onto the rotating globe
    const cT = Math.cos(TILT);
    const sT = Math.sin(TILT);
    for (const p of planet.sietches) {
      const lon = p.lon - planet.rot;
      const cl = Math.cos(p.lat);
      const x = cl * Math.sin(lon);
      const y2 = Math.sin(p.lat);
      const z2 = cl * Math.cos(lon);
      const ny = y2 * cT + z2 * sT;
      const nzv = -y2 * sT + z2 * cT;
      if (nzv < 0.08) continue;
      const dot = x * SUN[0] + ny * SUN[1] + nzv * SUN[2];
      if (dot > 0.02) continue;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(time * 1.4 + p.p));
      ctx.fillStyle = `rgba(255,190,110,${tw * 0.9 * clamp(-dot * 4, 0, 1)})`;
      ctx.fillRect(geo.cx + x * R - 1, geo.cy + ny * R - 1, 2, 2);
    }
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    // stars (stretch into warp lines while the Heighliner folds)
    ctx.drawImage(stars, 0, 0, W, H);
    if (state.jump) {
      const k = Math.sin(clamp(state.jump.t / 4.2, 0, 1) * Math.PI);
      ctx.strokeStyle = `rgba(190,215,255,${0.5 * k})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const l of warp) {
        const x = (l.x * W + time * 600 * l.s) % W;
        ctx.moveTo(x, l.y * H);
        ctx.lineTo(x - 140 * k * l.l, l.y * H);
      }
      ctx.stroke();
    }

    drawHeighliner();

    // spice streams from the surface to the docks
    for (const m of motes) {
      const u = m.t;
      const cx = (m.sx + m.dx) / 2 + m.bend;
      const cy = Math.min(m.sy, m.dy) - 40;
      const x = (1 - u) * (1 - u) * m.sx + 2 * (1 - u) * u * cx + u * u * m.dx;
      const y = (1 - u) * (1 - u) * m.sy + 2 * (1 - u) * u * cy + u * u * m.dy;
      const a = Math.sin(u * Math.PI);
      ctx.fillStyle = `rgba(255,170,80,${a * 0.9})`;
      ctx.fillRect(x, y, 1.8, 1.8);
      ctx.fillStyle = `rgba(255,140,60,${a * 0.2})`;
      ctx.fillRect(x - 2, y - 2, 6, 6);
    }

    // far-side ships, planet, near-side ships
    const behind = ships.filter((s) => s.depth < 0 && s.mode !== 'out' && s.mode !== 'back' && s.mode !== 'hold');
    const front = ships.filter((s) => !behind.includes(s));
    for (const sh of behind) {
      // hide ships that pass behind the planet disk
      const d = Math.hypot(sh.sx - geo.cx, sh.sy - geo.cy);
      if (d > geo.R * 0.985) drawShip(sh);
    }
    drawPlanet();
    for (const sh of front) drawShip(sh);

    for (const r of rings) {
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.size * r.t, 0, TAU);
      ctx.strokeStyle = r.color.replace(',1)', `,${(1 - r.t) * 0.8})`);
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    if (state.flash > 0.02) {
      ctx.fillStyle = `rgba(200,220,255,${state.flash * 0.45})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  /* ---------- HUD and tooltip ---------- */

  function updateHud() {
    if (!hud) return;
    const inOrbit = ships.filter((s) => s.mode !== 'gone').length;
    if (hud.ships) hud.ships.textContent = String(inOrbit).padStart(2, '0');
    if (hud.spice) hud.spice.textContent = String(state.spice).padStart(2, '0');
    if (hud.folds) hud.folds.textContent = String(state.folds).padStart(2, '0');
    if (hud.status) {
      hud.status.textContent = state.jump ? 'FOLDING SPACE' : state.heat > 0.7 ? 'HOLDS FULL · READY TO FOLD' : 'SPICE LOADING';
    }
    if (hud.fill) hud.fill.style.width = `${Math.round(clamp(state.spice / 12, 0, 1) * 100)}%`;
    if (hud.manifest) {
      const rows = ships.slice(0, 6).map((s) => {
        const st = { orbit: 'IN ORBIT', out: 'FERRYING', hold: 'DOCKED', back: 'RETURNING', fold: 'FOLDING', gone: 'IN TRANSIT', arrive: 'ARRIVING' }[s.mode] || 'IN ORBIT';
        return `<li><i style="background:rgb(${s.rgb.join(',')})"></i><span>${s.repo.name}</span><em>${st}</em></li>`;
      });
      const html = rows.join('');
      if (hud._m !== html) {
        hud._m = html;
        hud.manifest.innerHTML = html;
      }
    }
    if (hud.tip) {
      if (hover) {
        hud.tip.hidden = false;
        hud.tip.style.transform = `translate(${Math.round(hover.sx + 16)}px, ${Math.round(hover.sy - 12)}px)`;
        hud.tip.innerHTML = `<b>${hover.repo.name}</b><span>${String(hover.repo.language || 'UNKNOWN').toUpperCase()} · ★ ${hover.repo.stars || 0}</span>`;
      } else hud.tip.hidden = true;
    }
    canvas.style.cursor = hover ? 'pointer' : 'default';
  }

  /* ---------- events + loop ---------- */

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.inside = true;
  });
  canvas.addEventListener('pointerleave', () => {
    pointer.inside = false;
  });
  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.inside = true;
    let best = 22;
    let hit = null;
    for (const sh of ships) {
      if (sh.alpha < 0.6) continue;
      const d = Math.hypot(sh.sx - pointer.x, sh.sy - pointer.y);
      if (d < best) {
        best = d;
        hit = sh;
      }
    }
    if (hit && onSelect) onSelect(hit.repo);
  });

  function frame(now) {
    raf = 0;
    if (!visible) return;
    if (now - last < 31) {
      raf = requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min(0.06, (now - last) / 1000 || 0.033);
    last = now;
    update(dt);
    if (planet && planet.rc) {
      planet.rot += dt * (REDUCED ? 0.01 : 0.075);
      planet.rot2 += dt * (REDUCED ? 0.015 : 0.115);
      planetTick += 1;
      if (planetTick % 2 === 0 || !planet.rendered) { renderPlanet(); planet.rendered = true; }
    }
    draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (raf || !visible) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) {
        if (!planet) resize();
        syncShipsTimer = 0;
        start();
      }
    }, { rootMargin: '120px' }).observe(stage);
  } else {
    visible = true;
    resize();
    start();
  }
  let rt = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(rt);
    rt = window.setTimeout(() => { if (planet) resize(); }, 150);
  });

  return {
    fold: startJump,
    dispatch() {
      const free = ships.filter((s) => s.mode === 'orbit');
      for (let i = 0; i < 3 && free.length; i += 1) dispatchFerry(free.splice((Math.random() * free.length) | 0, 1)[0]);
    },
  };
}
