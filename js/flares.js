/* AI flares: faint machine-text that drifts through the background and is then struck out.
   Irony on purpose: this site was written with AI, but in Dune the Butlerian Jihad banned thinking machines. */

const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const POOLS = {
  prompt: [
    '> user: summon the sandworm',
    '> user: write me a spice harvester',
    '> user: make it feel alive',
    '> prompt: "a desert, but vast"',
    '> user: add more depth',
  ],
  reply: [
    'As a large language model, I cannot ride a sandworm.',
    'Certainly! Here is a thumper implementation:',
    'I hope this helps. Let me know if you need anything else!',
    'Great question. Let me think about the spice.',
    'I apologize for the confusion regarding the worm.',
    'Sure, I can make the dunes more realistic.',
  ],
  code: [
    'const spice = await harvest(repo);',
    'worm.on("vibration", () => devour());',
    'for (const h of harvesters) h.crawl();',
    'if (thumper) return summon(worm);',
    'model.generate({ temperature: 0.7 });',
    'export default function Arrakis() {}',
  ],
  meta: [
    'tokens/s 84.2 · ctx 128k · temp 0.7',
    'loss 0.0213 · step 48,201',
    'embedding dim 4096 · heads 32',
    'inference 212ms · gpu 87%',
    'attention is all you need',
  ],
  think: [
    '<thinking>the spice must flow…</thinking>',
    '<thinking>user wants depth, add haze</thinking>',
    '<thinking>is a worm a tool call?</thinking>',
  ],
  ban: [
    '"Thou shalt not make a machine in the likeness of a human mind."',
    'ERR 403 · THINKING MACHINES FORBIDDEN',
    'BUTLERIAN JIHAD · 108 BG · SENTIENCE REVOKED',
    'MENTAT PROTOCOL OVERRIDES MODEL',
  ],
};

const KINDS = ['prompt', 'reply', 'reply', 'code', 'code', 'meta', 'think', 'ban'];
const BAN_STAMPS = ['BANNED · BUTLERIAN JIHAD', 'NO THINKING MACHINES', 'FORBIDDEN ON ARRAKIS', 'ERASED BY THE JIHAD'];

const pick = (a) => a[(Math.random() * a.length) | 0];
const rand = (a, b) => a + Math.random() * (b - a);

export function initFlares(layer, { isDune = () => false } = {}) {
  if (!layer || REDUCED) return { burst() {}, setEnabled() {} };
  let live = 0;
  let timer = 0;
  let enabled = true;

  function spawn(kind = pick(KINDS), forceBan = false) {
    const max = window.innerWidth < 760 ? 3 : 6;
    if (!enabled || live >= max || document.hidden) return;
    const text = pick(POOLS[kind]);
    const banned = forceBan || kind === 'ban' || kind === 'reply' || Math.random() < (isDune() ? 0.8 : 0.4);
    const type = Math.min(3.2, 0.9 + text.length * 0.045);
    const el = document.createElement('div');
    el.className = `flare flare--${kind}`;
    el.style.left = `${rand(2, 78).toFixed(1)}%`;
    el.style.top = `${rand(9, 88).toFixed(1)}%`;
    el.style.setProperty('--rot', `${rand(-3, 3).toFixed(1)}deg`);
    el.style.setProperty('--n', String(text.length));
    el.style.setProperty('--type', `${type.toFixed(2)}s`);
    el.style.setProperty('--fs', `${rand(10, 13).toFixed(1)}px`);
    const t = document.createElement('span');
    t.className = 'flare__t';
    t.textContent = text;
    el.appendChild(t);
    layer.appendChild(el);
    live += 1;

    const hold = rand(1.2, 2.6);
    if (banned) {
      window.setTimeout(() => {
        el.classList.add('is-banned');
        const stamp = document.createElement('span');
        stamp.className = 'flare__stamp';
        stamp.textContent = `✕ ${pick(BAN_STAMPS)}`;
        el.appendChild(stamp);
      }, (type + hold) * 1000);
    }
    const life = (type + hold + (banned ? 2.4 : 1.2) + 1.4) * 1000;
    window.setTimeout(() => {
      el.remove();
      live -= 1;
    }, life);
  }

  function loop() {
    spawn();
    timer = window.setTimeout(loop, rand(1500, 3200) * (isDune() ? 0.7 : 1));
  }
  timer = window.setTimeout(loop, 1800);

  return {
    /* the "ghost in the machine": a rapid volley, all of it struck down */
    burst(n = 6) {
      for (let i = 0; i < n; i += 1) window.setTimeout(() => spawn(pick(KINDS), true), i * 260);
    },
    setEnabled(on) {
      enabled = Boolean(on);
      layer.hidden = !enabled;
      if (!enabled) layer.textContent = '', (live = 0);
    },
    stop() {
      window.clearTimeout(timer);
    },
  };
}
