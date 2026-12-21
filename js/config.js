/* ============================================================
   ARRAKIS FIELD TERMINAL — configuration
   Edit this file to point the desert at your own GitHub account
   and to drop in the soundtrack when it is ready.
   ============================================================ */

export const CONFIG = {
  /* GitHub account whose repositories become spice harvesters. */
  githubUsername: 'Ajeet-iitk',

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
  thumperLifetime: 32000, // ms before a thumper sinks back into the sand

  /* ------------------------------------------------------------
     SOUNDTRACK SLOT
     Hans Zimmer's Dune soundtrack is the default background score.
     Replace `src` to ship a different permanent track, or use the
     on-page "Load OST" slot at runtime. The generative drone stays
     available as track 01.
     ------------------------------------------------------------ */
  music: {
    src: 'assets/audio/hans-zimmer-dune.mp3',
    title: 'Hans Zimmer — Dune Soundtrack',
    artist: 'Dune OST · Live Performance',
    generatedTitle: 'Arrakis Resonance',
    generatedSub: 'GENERATIVE DRONE · 4 OSCILLATORS',
  },

  /* Cache live GitHub data for this many milliseconds. */
  repoCacheTTL: 1000 * 60 * 30,

  /* GitHub Pages / live site link used in the footer. */
  siteUrl: 'https://ajeet-iitk.github.io/Dune/',
};

/* Language colours used for harvester livery + manifest chips. */
export const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#9b6dd6',
  Python: '#3572a5',
  'Jupyter Notebook': '#da5b0b',
  C: '#555555',
  'C++': '#f34b7d',
  Java: '#b07219',
  Kotlin: '#a97bff',
  Rust: '#dea584',
  Go: '#00add8',
  Shell: '#89e051',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  default: '#c9a878',
};

/* ------------------------------------------------------------
   OFFLINE ARCHIVE
   Shown instantly while the GitHub API wakes up — and kept if
   the API is rate-limited or offline. Real repository metadata.
   ------------------------------------------------------------ */
export const FALLBACK_REPOS = [
  {
    name: 'Noor',
    description:
      'NOOR — The Last Light: a handcrafted cosmic arcade fable. A playable browser game with a Star Atlas, Raga Lab, generative music and 12 hidden mysteries. Zero engines, zero build step.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    size: 1790,
    updated: '2026-12-18T04:56:54Z',
    url: 'https://github.com/Ajeet-iitk/Noor',
    homepage: 'https://ajeet-iitk.github.io/Noor/',
    topics: ['canvas', 'creative-coding', 'generative-music', 'github-pages'],
  },
  {
    name: 'akash',
    description:
      'A game about the space between — a gravitational drifter in a sky that remembers.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    size: 4832,
    updated: '2026-12-03T04:38:06Z',
    url: 'https://github.com/Ajeet-iitk/akash',
    homepage: 'https://ajeet-iitk.github.io/akash/',
    topics: ['canvas', 'webgl', 'space', 'zero-dependencies'],
  },
  {
    name: 'PhotoExhibition',
    description:
      'A photographic exhibition rendered in the browser. Image, light and interface in slow orbit.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    size: 20832,
    updated: '2026-12-03T03:38:27Z',
    url: 'https://github.com/Ajeet-iitk/PhotoExhibition',
    homepage: 'https://ajeet-iitk.github.io/PhotoExhibition/',
    topics: [],
  },
  {
    name: 'family-tree',
    description: 'Sakura family tree: a living tree on a textured wall.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    size: 22477,
    updated: '2026-12-02T03:44:15Z',
    url: 'https://github.com/Ajeet-iitk/family-tree',
    homepage: 'https://ajeet-iitk.github.io/family-tree/',
    topics: [],
  },
  {
    name: 'mental-maths',
    description:
      'Fast, free mental-maths trainer: 14 research-based exercises, adaptive difficulty, daily workout, timers, music, day/night mode. Works offline.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    size: 49669,
    updated: '2026-12-01T15:15:46Z',
    url: 'https://github.com/Ajeet-iitk/mental-maths',
    homepage: 'https://ajeet-iitk.github.io/mental-maths/',
    topics: [],
  },
  {
    name: 'IVC',
    description: 'Indus Valley Civilization — an interactive excavation.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    size: 19208,
    updated: '2026-11-29T08:36:36Z',
    url: 'https://github.com/Ajeet-iitk/IVC',
    homepage: 'https://ajeet-iitk.github.io/IVC/',
    topics: [],
  },
  {
    name: 'noonfall',
    description:
      'NOONFALL — a game of light and absence. A single-screen puzzle-platformer where sunlight erases the world and only shadow is solid.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    size: 595,
    updated: '2026-11-26T02:54:18Z',
    url: 'https://github.com/Ajeet-iitk/noonfall',
    homepage: 'https://ajeet-iitk.github.io/noonfall/',
    topics: [],
  },
  {
    name: 'upsc-desk',
    description:
      'Interactive 3D UPSC aspirant desk — Three.js + cannon-es physics, day/night, laptop OS.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    size: 10913,
    updated: '2026-11-21T12:24:55Z',
    url: 'https://github.com/Ajeet-iitk/upsc-desk',
    homepage: 'https://ajeet-iitk.github.io/upsc-desk/',
    topics: [],
  },
  {
    name: 'ChiriyaUdd',
    description:
      'The courtyard game of flying names — hold the palm, lift only when it flies. Vanilla JS, procedural music, 127 trilingual names.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    size: 41030,
    updated: '2026-11-17T09:45:13Z',
    url: 'https://github.com/Ajeet-iitk/ChiriyaUdd',
    homepage: 'https://ajeet-iitk.github.io/ChiriyaUdd/',
    topics: [],
  },
];
