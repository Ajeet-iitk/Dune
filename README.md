<div align="center">

# ARRAKIS — A Living Desert of Code

**Your GitHub repositories crawl the dunes as spice harvesters.**
**Move to read the wind, plant a thumper, and call what sleeps beneath the sand.**

[![Vanilla HTML · CSS · JS](https://img.shields.io/badge/stack-Vanilla%20HTML%20%C2%B7%20CSS%20%C2%B7%20JS-f97316?style=flat-square)](#-under-the-hood)
[![Zero dependencies](https://img.shields.io/badge/dependencies-0-14b8a6?style=flat-square)](#-under-the-hood)
[![No build step](https://img.shields.io/badge/build%20step-none-eab308?style=flat-square)](#-run-it-locally)
[![Display face Dune Rise](https://img.shields.io/badge/display%20face-Dune%20Rise%20%C2%B7%20OFL-9ca3af?style=flat-square)](assets/fonts/License.txt)

<img src="assets/screenshots/hero-day.png" alt="ARRAKIS hero — a cream-and-amber desert with crawler harvesters roaming behind the title" width="100%" />

<sub>**Day mode** · live GitHub telemetry at the right · crawler harvesters and drifting spice blooms on the fixed desert canvas.</sub>

</div>

---

## 🌐 Live site / GitHub Pages

**Status: live at [ajeet-iitk.github.io/Dune](https://ajeet-iitk.github.io/Dune/)** — published from the [`Ajeet-iitk/Dune`](https://github.com/Ajeet-iitk/Dune) repository on the `main` branch with GitHub Pages (branch deploy, no build step, relative asset paths).

Want to host your own copy? Follow [Deploying to GitHub Pages](#-deploying-to-github-pages) below. Locally, any static server works too (ES modules need HTTP, not `file://` — see [Quick start](#-run-it-locally)).

---

## What is this?

**ARRAKIS Field Terminal** is a Dune-inspired, single-page interactive website that turns a GitHub profile into a living desert:

- Every eligible public repository (forks and archived repos filtered out) is listed in the Harvest gallery — shown in batches of `CONFIG.repoBatchSize` with a **See more harvesters** button — and rebuilt as a **spice harvester crawler**. A slow, randomly chosen cast of `CONFIG.homeHarvesters` crawlers (6 desktop / 4 mobile) roams the hero dunes, while other harvesters drive in from the dunes and old ones fade away over time, rotating through the full roster.
- Repository cards and the manifest drawer offer a one-click **Play / Open** link whenever the repo has a homepage or GitHub Pages site (valid `homepage`, otherwise `https://<user>.github.io/<repo>/`).
- **The whole site sits on the sand** — one fixed full-viewport Canvas desert floats behind *every* section. Harvest, Explore, Transmission and the footer are translucent panes, so dunes, worms, crawlers and spice show through the full length of the page in both day and night themes.
- **Spice drifts across the entire site** — a lightweight fixed overlay canvas layers glowing spice motes, embers and drifting storms above every section, follows the pointer, and picks up burst events from thumpers, worm clashes and spice blooms.
- **Dune battle mode** — press <kbd>D</kbd> or choose **Dune** in the nav (or mobile menu): a cinematic sweep of sand dunes wipes the interface away and leaves the full-viewport desert, where harvesters and Shai-Hulud clash in clouds of spice. Thumpers are never planted for you: use the on-screen toolbar (Plant thumper / Call a worm / Gust), then click the sand. Exit with the on-screen button or <kbd>Esc</kbd>.
- **Moving the pointer stirs the sand beneath you** — grain by grain on a full-viewport Canvas 2D simulation. A wider, stronger sweep force pushes grains away along your path, lifts warm glowing grains into a curling wake, throws sparks on fast strokes and sends out ripples, on every section of the page (not only the hero). Wind-driven sand streaks and hot-grain trails layer over the dunes.
- **Plant a thumper** anywhere in the dunes and watch it hammer out concentric ground waves. Each activation plays a recorded thumper-drum hit, and worms within 560 m turn toward it, breach in a ring of teeth and sand, swallow the drum, and leave a bloom of raw spice behind.
- **Three Shai-Hulud** roam below the surface — faster, curvier patrols, shaded cylindrical bodies with a sunlit ridge, richer breaching maws, kicked-up sand wakes, thicker visible trails, spontaneous deep-vibration breaches every few seconds and a quick lunge when a thumper calls.
- **Day/night mode** re-paints the entire scene with motion: cream dunes and amber rock at day; indigo sands, two moons and glowing spice at night. The sun sinks below the dunes as the moons rise, stars fade in, the palette glides through a 3.6-second eased sweep on the canvas, section veils cross-fade over 2.8 seconds, and a soft light veil washes across the page.
- **Hans Zimmer's Dune soundtrack** is the default background score and starts on your first click, tap or key press (browser autoplay rules permitting). A ready **soundtrack slot** still lets you drop in your own OST (file picker, drag-and-drop, or a permanent file in `assets/audio/`), and the generative four-oscillator drone waits as track 01.
- An **Explore** section of eight field notes doubles as a launcher for every mechanism on the page.
- A **live GitHub API sync** (paginated, with cached data, a curated offline archive, and an editable callsign) is built straight into the wave. Typography is sized for readability across the site, with larger labels, body copy and controls.

No frameworks, no bundler, no npm install, no image assets for the scene — just HTML, CSS, Canvas 2D, Web Audio and ES modules.

---

## ✨ Highlights

| | Feature | What it does |
|---|---|---|
| 🏜️ | **Living sand** | ~2,500 sand grains rendered every frame on a fixed full-viewport canvas. Moving the pointer applies a wide radial stir force (190 px aura) plus a trailing sweep push, lifts glowing warm grains into a curved wake with spiral gust arcs and sand sprays, and on fast strokes emits expanding ripples. Batched wind streaks curve over the dunes, fast hot grains leave short glowing trails, and gusts kick both airborne dust and the sand bed. Grains also react to wind, gusts, thumper waves, worm wakes, harvesters and spice fallout. An adaptive quality pass trims DPR and grain density if the frame rate sags, and the desert idles at ~20 fps as a backdrop once the hero scrolls away. |
| 🏝️ | **Whole site on the sand** | Every section sits over the live desert: section veils are translucent day and night, while cards, console panels, drawers and the footer are dark frosted glass (with `backdrop-filter`) so dune lines, worm trails and passing crawlers stay visible underneath Harvest, Explore, Transmission and the footer. |
| ✨ | **Global spice drift** | A fixed, pointer-transparent overlay canvas (`js/spice.js`) floats above every section with layered glowing spice motes, embers, twinkling sprites and cursor-reactive eddies. It follows the desert's day/night palette in smooth steps, scales density with quality and reduced-motion preferences, and receives burst events from thumpers, worm clashes and spice blooms. |
| 🎬 | **Dune battle mode** | **Dune** in the nav (or mobile menu), or <kbd>D</kbd>, triggers a sweeping sand-dune veil that fades the whole interface away and leaves only the living desert. The engine runs at full frame rate, never plants thumpers for you (the toolbar does, on your click), sends Shai-Hulud surfacing beside harvesters every few seconds, blooms new spice patches, and feeds spice storms into the overlay. Exit with the **EXIT DUNE** pill or <kbd>Esc</kbd>. |
| 🚜 | **Repositories as harvesters** | Every eligible public repo becomes an animated crawler with treads, hoppers, livery coloured by language, labels, dust trails, staggered idling and a slow roaming AI. A rotating cast of 6 crawlers on desktop (4 on mobile) wanders the hero dunes: newcomers fade in from the edges while old ones fade out, drawing fresh repos from the full roster. Any repo outside the cast can be located and promoted on demand. Size maps to crawler class, stars to hopper glow. Cards show a **Play / Open** pill when the repo has a live GitHub Page or homepage. |
| 🥁 | **Thumpers anywhere** | Arm, click the dunes (or tap on mobile). Up to three drums can sing at once; each pulses for ~32 seconds before sinking, sending ground-wave rings across the sand. Activation plays a layered thumper-drum sample (with a synthesised fallback), and each hammer beat thumps in rhythm. Plant one while the dunes are scrolled off-screen and the page pulls you back to the sand. |
| 🪱 | **Shai-Hulud** | Three worms patrol under the sand at higher speed (56–96 px/s, up to 136 px/s when lured) with curvier roaming, visible wake trails, a shaded belly ribbon, sunlit back ridge, subtle body undulation, rim-lit snout and pressure-ringed maw. Spontaneous breaches fire roughly every 9–16 seconds when no thumper is planted, and the lure radius is 560 px. A worm that reaches a thumper opens a ringed maw, consumes it and grows a spice bloom where the drum used to be. You can also summon one directly. |
| ☀️/🌙 | **Day / night** | Eased 3.6-second canvas palette sweep with motion: the sun sinks below the dunes, the two moons climb out of the east, stars fade and twinkle in, and dune light shifts. Section and footer veils cross-fade over 2.8 seconds, UI colors transition over 2.6 seconds, and a soft theme veil washes across the page. Defaults to the time of day (night after 19:00, before 06:00), remembered afterwards. |
| 🎛️ | **Audio console** | A real Web Audio transport: play/pause, mute, volume sliders in the console and the floating dock, live spectrum bars, a timeline, an engine readout and a two-track rack (`DRONE` + `OST`). |
| 🎵 | **Soundtrack slot** | **Hans Zimmer's Dune soundtrack** ships as the default score (`CONFIG.music.src`) and begins on the first non-audio interaction. Drop your own audio file onto **Soundtrack Slot // 02**, or replace the permanent track in `assets/audio/` + `CONFIG.music.src`. Files never leave the browser tab. |
| 🔊 | **Sound effects** | Thumper activation uses a recorded drum sample layered with a low sub hit; periodic hammer thuds, subterranean rumble, worm breach, spice bloom, sand gust, UI ticks and drops are synthesised live in Web Audio and silenced when muted. |
| 🧭 | **Explore field notes** | Eight cards (Cursor Wind, Thumper Protocol, Shai-Hulud, Nightfall on Arrakis, Resonance & OST Slot, Seismic Archive, Field Manual) each explain a mechanism and act as a one-click trigger. |
| 📡 | **Live GitHub sync** | `GET /users/:username/repos` is paged (`per_page=100`, up to `CONFIG.maxRepoPages` pages) so every public repo — including future ones — is pulled in; forks and archived repos are filtered out and the rest sorted by latest push. The gallery pages through the roster with **See more harvesters** (`CONFIG.repoBatchSize`, 9 at a time) while the desert rotates a cast of `CONFIG.homeHarvesters` (6 desktop / 4 mobile) through the roster. 30-minute `localStorage` cache, loading skeletons, friendly error states, and an offline archive fallback. |
| 🪪 | **Harvester manifest drawer** | Click any card (or crawler) for a blueprint-style side panel: language livery, estimated yield bar, stars, forks, footprint, crawler class, last push, topics, GitHub link, a **Play / Open live site** button when deployed, and a **Locate in desert** ping. |
| 🖱️ | **Custom reticle cursor** | A lagging dual-ring reticle that snaps onto harvesters, shows a hover tip (`name · language · stars · class`), and morphs into an armed crosshair when a thumper is primed. |
| 📱 | **Mobile-friendly** | Responsive from 320 px to wide desktops: slide-in navigation sheet, touch-placed thumpers, tap-and-drag sand, full-width drawer, compact dock, no horizontal overflow. |
| ♿ | **Thoughtful details** | Prefers-reduced-motion support, keyboard shortcuts, focus-visible rings, focus-trapped modals and drawer, `aria-live` toasts, semantic landmarks, screen-reader labels, Esc to close anything. |
| 🎨 | **Dune Rise display type** | The bundled geometric display face drives every heading; Space Grotesk and IBM Plex Mono carry UI and telemetry. |

---

## 🚀 Run it locally

The site is completely static. Any HTTP server works:

```bash
# Python 3 (already on most machines)
python -m http.server 5173
# → http://localhost:5173

# or Node
npx serve -l 5173
```

> Opening `index.html` directly with `file://` will not work because the page uses ES modules and fetches fonts over HTTP. Use one of the servers above.

No `npm install`, no build, no environment variables.

---

## 🎮 Controls

| Action | Pointer / touch | Keyboard |
|---|---|---|
| Stir the sand | Move, tap or drag across the desert | — |
| Send a sand gust | — | <kbd>G</kbd> |
| Arm / disarm thumper placement | **Plant a thumper** button, or the hero / Explore / mobile-menu action | <kbd>T</kbd> |
| Plant a thumper | Click / tap the dunes while armed (one drum per click) | — |
| Cancel arming | **CANCEL** in the top banner | <kbd>Esc</kbd> |
| Summon a worm | **Call a Worm** note in Explore | <kbd>W</kbd> |
| Toggle day / night | Sun / moon icon in the navbar, Explore note, or mobile menu | <kbd>N</kbd> |
| Enter / exit Dune mode | **Dune** in the navbar or mobile menu; **EXIT DUNE** pill in Dune mode | <kbd>D</kbd> to enter, <kbd>Esc</kbd> to exit |
| Play / pause audio | Play button in the console or floating dock | <kbd>Space</kbd> (when not focused on a control) |
| Mute / unmute | Speaker icon in the navbar, console or dock | <kbd>M</kbd> |
| Open the field manual | Footer link, Explore note, or **?** button | <kbd>?</kbd> |
| Close menu / drawer / modal | Click the scrim, ✕ button | <kbd>Esc</kbd> |

**On the desert:** hovering a crawler highlights it and shows a tooltip; clicking it opens its manifest. Harvesters join and leave the active cast over time, so the dunes slowly cycle through the full roster. On the harvest grid, hovering a card lights that harvester's locator beacon in the dunes above; **Locate** jumps back to the sand and pulses the harvester for a few seconds. The gallery shows nine cards at a time — press **See more harvesters** to append the next batch, or pick a language filter to reset the list.

**In Dune mode:** the nav, sections, dock and overlays fade into the dunes behind a cinematic sand sweep. The desert runs at full frame rate while thumpers auto-plant and worms erupt beside harvesters; clicking or tapping the sand plants a thumper immediately. Press <kbd>Esc</kbd> or the **EXIT DUNE** button to return.

**Thumper etiquette:** a thumper lives ~32 seconds and up to three can be active. A worm needs one within 560 m to be lured; if the drum sinks or is consumed before it arrives, the worm loses interest. Each consumed thumper leaves a spice bloom (and the **Spice harvested** telemetry climbs).

---

## 🖼️ Screenshots

### Hero & day/night

| Day — living desert | Night — two moons over the dunes |
|---|---|
| <img src="assets/screenshots/hero-day.png" alt="Day mode hero with ARRAKIS title, plant a thumper CTA, telemetry and harvesters on cream dunes" width="100%" /> | <img src="assets/screenshots/hero-night.jpg" alt="Night mode hero with indigo dunes, two moons and glowing harvesters" width="100%" /> |

### Harvesters, manifest & Explore

| Spice Harvesters — repos as crawlers | Harvester manifest drawer |
|---|---|
| <img src="assets/screenshots/spice-harvesters.jpg" alt="Spice Harvesters section with REPO cards, language filters and a See more harvesters button" width="100%" /> | <img src="assets/screenshots/harvester-manifest.jpg" alt="Harvester manifest drawer with crawler blueprint and yield bar" width="100%" /> |

| Explore the Sand — eight field notes | Sound of the Sands — Hans Zimmer loaded by default |
|---|---|
| <img src="assets/screenshots/explore-the-sand.jpg" alt="Explore section with numbered field-note cards" width="100%" /> | <img src="assets/screenshots/sound-of-the-sands.jpg" alt="Transmission section with the audio console showing the default Hans Zimmer soundtrack loaded and ready" width="100%" /> |

### Soundtrack, thumpers & tools

| Hans Zimmer playing — spectrum live, timeline running | Drone playing — console + OST slot empty |
|---|---|
| <img src="assets/screenshots/soundtrack-slot.jpg" alt="Audio console playing the default Hans Zimmer Dune soundtrack with live spectrum and ON AIR indicators" width="100%" /> | <img src="assets/screenshots/audio-console-playing.jpg" alt="Audio console playing the generative drone with the soundtrack slot empty" width="100%" /> |

| Thumper planted — lure radius visible | Worm sign — a breach flashes across the title |
|---|---|
| <img src="assets/screenshots/thumper-armed.jpg" alt="Thumper planted in the dunes with lure radius ring and status toasts" width="100%" /> | <img src="assets/screenshots/worm-sign.jpg" alt="Worm sign overlay flashing across the ARRAKIS hero title" width="100%" /> |

### Dune battle mode

<img src="assets/screenshots/dune-mode.jpg" alt="Dune mode — the interface is gone, leaving the full-screen desert with harvesters, thumpers, sandworms and spice storms" width="100%" />

<sub>**Dune mode** — interface faded away; harvesters, thumpers, Shai-Hulud and spice storms fill the viewport.</sub>

| GitHub callsign — sync any public account | Field manual — keyboard and rites |
|---|---|
| <img src="assets/screenshots/github-callsign.jpg" alt="GitHub callsign settings modal" width="100%" /> | <img src="assets/screenshots/field-manual.jpg" alt="Field manual modal listing keyboard shortcuts and rules of the desert" width="100%" /> |

### On a phone (390 × 844)

| Hero (day) | Navigation sheet | Harvesters | Transmission |
|---|---|---|---|
| <img src="assets/screenshots/mobile-hero.jpg" alt="Mobile hero in day mode" width="170" /> | <img src="assets/screenshots/mobile-menu.jpg" alt="Mobile navigation sheet" width="170" /> | <img src="assets/screenshots/mobile-harvest.jpg" alt="Mobile harvest view with crawler cards" width="170" /> | <img src="assets/screenshots/mobile-transmission.jpg" alt="Mobile audio console" width="170" /> |

All screenshots were captured from the running site in headless Chrome at 1440 px wide (900 px tall; the Harvest gallery view is 1440 × 1410 so the **See more harvesters** button is visible) and 390 × 844 @2x (mobile).

---

## 🎵 Soundtrack & audio

The site ships with **Hans Zimmer's Dune soundtrack** as the default score (`assets/audio/hans-zimmer-dune.mp3`, wired through `CONFIG.music.src`). Because browsers only allow audio to start after a user gesture, it loads silently and begins playing on your first click, tap or key press — excluding the audio transport controls themselves, so pressing Play/Pause never fights the autoplay. A user-paused track stays paused. The **generative four-oscillator drone** remains available as track 01 in the console rack.

### Option A — the in-page OST slot (no code)

1. Open **Transmission** (`#transmission`).
2. On the **Soundtrack Slot // 02** panel, click the drop zone or drag an audio file (MP3, WAV, OGG, M4A, FLAC) onto it.
3. The file is decoded locally in your browser, listed in the rack, and starts **ON AIR** straight away. **Replace** swaps it, **Eject** clears the slot and returns to the drone.
4. It stays loaded for the session; picked files never leave your browser tab and are not uploaded anywhere.

### Option B — the permanent slot

1. Put your track in `assets/audio/` (replace `hans-zimmer-dune.mp3` or add your own file, for example `assets/audio/soundtrack.mp3`).
2. Set `CONFIG.music.src`, `title` and `artist` in [`js/config.js`](js/config.js):

```js
music: {
  src: 'assets/audio/hans-zimmer-dune.mp3',
  title: 'Hans Zimmer — Dune Soundtrack',
  artist: 'Dune OST · Live Performance',
  generatedTitle: 'Arrakis Resonance',
  generatedSub: 'GENERATIVE DRONE · 4 OSCILLATORS',
},
```

3. Reload — the slot loads the file automatically as the default OST and it appears in the rack. If the file is missing or cannot be played, the slot clears itself gracefully and the drone remains available.

### Audio cheat-sheet

| Control | Where |
|---|---|
| Play / pause | Big button in the console, play button in the floating dock, navbar speaker icon, or <kbd>Space</kbd> |
| Mute / unmute (drone, OST and SFX) | Navbar speaker icon, console/dock mute buttons, or <kbd>M</kbd> |
| Volume | Range sliders in the console and dock (synced, remembered in `localStorage['arrakis:volume']`) |
| Switch tracks | Track rows in the console: `01 ARRAKIS RESONANCE` and the OST row (shows the loaded track title) |
| Spectrum & timeline | Live analyser bars in the console and dock; OST mode shows elapsed / total time and a progress bar |
| Thumper sound | Planting a thumper plays the recorded drum sample from `assets/audio/dune-thumper.mp3` (first ~3.2 s, layered with a low sub hit); the periodic hammer beats stay synthesised |

Audio preferences persist across visits (`arrakis:volume`, `arrakis:muted`).

---

## 📡 Point the desert at your GitHub

- **Default account:** `Ajeet-iitk` (set in `CONFIG.githubUsername`).
- **At runtime:** open the settings gear in the navbar (or footer → **Change call sign**) and type any public GitHub username, then **Sync harvesters**. The form in the Transmission section does the same inline.
- **How it works:**
  1. Requests `https://api.github.com/users/<username>/repos?per_page=100&sort=updated&page=N` page by page (unauthenticated, 16 s overall timeout with an `AbortController`), continuing while a page is full and up to `CONFIG.maxRepoPages` (5 → 500 repos).
  2. Filters out forks and archived repositories, sorts by `pushed_at`, and keeps the whole eligible roster (no artificial cap).
  3. Maps docs, language, stars, forks, size, last push, topics, homepage and `has_pages` into harvester metadata; derives a live URL (valid `homepage` first, otherwise `https://<user>.github.io/<repo>/` or the root `<user>.github.io` site) and a **Play** label for game-like repos / **Open** for the rest. Missing language colours fall back to `LANGUAGE_COLORS.default`.
  4. Caches the fetched repository list in `localStorage['arrakis:repos:<username>']` for 30 minutes (`CONFIG.repoCacheTTL`). **Resync** / **Force resync** bypasses the cache.
- **When GitHub is unreachable or rate-limited:** the last cached repos stay on the dunes, the archive chip switches to **FALLBACK / CACHE**, errors are toasted and explained under the settings field, and a cold start always has the curated offline archive to show.

The **Seismic Archive** panel shows the live source line and time (`LIVE FROM @USER · 57 PUBLIC REPOS`, `SYNCED JUST NOW`), and links straight to the profile.

---

## ⚙️ Configuration reference

Everything a site owner normally changes lives in [`js/config.js`](js/config.js):

| Key | Default | Purpose |
|---|---|---|
| `githubUsername` | `'Ajeet-iitk'` | Default GitHub account whose repositories become harvesters. |
| `homeHarvesters` | `6` | Size of the rotating cast of repos that crawls the hero dunes on desktop; the Harvest gallery always lists the full roster. |
| `homeHarvestersMobile` | `4` | Smaller active cast on screens narrower than 760 px. |
| `repoBatchSize` | `9` | Cards rendered per **See more harvesters** batch in the Harvest gallery. |
| `maxRepoPages` | `5` | Maximum GitHub API pages of 100 repos to page through (auto-includes future repos). |
| `wormCount` | `6` | Number of worms patrolling beneath the sand. |
| `maxThumpers` | `3` | Maximum active thumpers at once. |
| `thumperLifetime` | `32000` | Milliseconds before a thumper sinks back into the sand. |
| `music.src` | `'assets/audio/hans-zimmer-dune.mp3'` | Permanent default soundtrack path. Set to `''` to fall back to the generative drone only. |
| `music.title` / `music.artist` | `'Hans Zimmer — Dune Soundtrack'` / `'Dune OST · Live Performance'` | Labels shown in the console and dock for the OST. |
| `music.generatedTitle` / `music.generatedSub` | `'Arrakis Resonance'` / `'GENERATIVE DRONE · 4 OSCILLATORS'` | Name for the built-in generative drone. |
| `repoCacheTTL` | `1000 * 60 * 30` | GitHub cache lifetime in milliseconds. |
| `siteUrl` | `'https://ajeet-iitk.github.io/Dune/'` | Deployed GitHub Pages URL; also used to make Open Graph / social image URLs absolute. |

Browser storage keys used by the site (all safe to clear):

| Key | Stores |
|---|---|
| `arrakis:theme` | `'day'` or `'night'` |
| `arrakis:volume` | Master volume, `0`–`1` |
| `arrakis:muted` | `'1'` or `'0'` |
| `arrakis:username` | Last synced GitHub callsign |
| `arrakis:repos:<username>` | Cached repo list with fetch timestamp |

---

## 🧠 Under the hood

```
Dune/
├─ index.html                 # Markup, SVG icon sprite, inline theme bootstrap, ARIA structure
├─ README.md                  # You are here
├─ Instructions.md            # Original brief for the build
├─ assets/
│  ├─ favicon.svg             # Dune-style ringed maw / spice sigil favicon
│  ├─ fonts/                  # Dune Rise (TTF + OTF) + SIL OFL license
│  ├─ audio/                  # Default Hans Zimmer soundtrack, thumper sample, extra drums + slot README
│  └─ screenshots/            # README + Open Graph imagery
├─ css/
│  ├─ style.css               # Imports the four stylesheets below
│  ├─ base.css                # Tokens, theme variables, reset, buttons, nav, hero, telemetry
│  ├─ sections.css            # Harvest grid, notes, audio console, OST slot, archive, footer
│  ├─ overlays.css            # Arm banner, worm sign, toasts, dock, drawer, modals, mobile menu
│  └─ responsive.css          # Breakpoints, touch rules, reduced-motion preferences
└─ js/
   ├─ config.js               # CONFIG, language colours, offline repo archive
   ├─ github.js               # GitHub API client, normalisation, cache, fallbacks
   ├─ audio.js                # AudioEngine: drone synthesis, OST playback, SFX, analyser
   ├─ desert.js               # DesertEngine: sand, harvesters, thumpers, worms, rendering
   ├─ spice.js                # SpiceField: global spice particle overlay across every section
   ├─ console.js              # Audio console UI, spectrum visualisers, OST slot
   ├─ harvest.js              # Repo cards, filters, archive sync, drawer, settings modal
   └─ app.js                  # Boot + glue: theme, cursor, modals, navigation, shortcuts
```

**Canvas 2D desert (`js/desert.js`)**
- One fixed full-viewport `<canvas>` sits behind the whole page (`z-index: 0`, DPR-aware sizing) with an adaptive quality ladder: full 1.6× desktop / 1.4× mobile, dropping to 1.3×/1.2× and 1.0× (and fewer grains) if the rolling frame rate falls below ~34 fps. All sections, cards, console panels and the footer are translucent so the desert is visible from the hero to the footer; once the hero scrolls off-screen the simulation keeps animating at ~20 fps as a light backdrop.
- Pointer handler (`_stir`) pushes grains along the pointer's velocity plus an outward curl in a radius of 150–320 px, adds warm "hot" grains that glow and grow, sprays sand particles and emits a ripple on fast strokes. Each animation frame (`_updateGrains`) also applies a 190 px radial stir aura around the pointer on any section, so the sand keeps moving even during a slow drag or a pause. `_drawPointerWake` draws spiral gust arcs and orbiting lifted grains around a moving cursor.
- Procedural dunes, moons, rock spires, crawlers (treads, hopper, beacon, intake glow, dust, labels), thumper drums with pulsing ground waves and a 560 px lure ring, three tapered worm ribbons with shaded belly ribbons, sunlit back ridges, body undulation, rim-lit snouts, pressure-ringed breaching maws, sand wakes and spice blooms, plus wind-driven sand streaks, hot-grain trails and drifting spice motes.
- Rendering is batched and cached for smoothness: grains, sand streaks, hot-grain trails and spark motes are bucketed or stroked in single paths; spice dots are batched into two paths per bloom with a cached glow sprite; background, vignette, sun and moon gradients are cached across frames; harvester bodies use flat fills with batched tread strokes and cached label widths; worm ribbon arrays and grain buckets are reused between frames; the pointer-aura decay is precomputed once per frame instead of per grain. The extra streaks, grain trails and worm wake particles are skipped or thinned on the lower adaptive quality tiers and under `prefers-reduced-motion`.
- Palette interpolates between **day** (cream sand, amber haze, espresso ink) and **night** (indigo dunes, twin moons, glowing orange spice) with an eased 3.6-second `nightT` sweep. The sun arcs down behind the dunes while the two moons rise from the east, stars fade and twinkle in, and CSS section/footer veils cross-fade in sync. `setDune(on)` switches the engine into battle mode: full frame rate, wider worm lure radius, faster rotations and periodic worm-vs-harvester clashes.
- Harvester cast rotation: `setRepos(cast, roster)` seeds the active cast while keeping the full roster; every 9–17 s (4–8 s in Dune mode) `_rotateCast()` fades one crawler out toward the nearest edge and brings a fresh repo in from another edge, while `addHarvester()` promotes any located repo on demand. Crawlers move at a slower 15 px/s patrol, 14 px/s while harvesting and 58 px/s when panicking.
- Respects `prefers-reduced-motion` by lowering grain counts, shortening the theme tween, skipping the dune/theme veil animations and pausing spontaneous breaches.

**Audio (`js/audio.js`)**
- Generative drone: four detuned oscillators through a low-pass filter with slow LFO movement, plus filtered noise for desert wind, all routed through a master gain.
- Default soundtrack: `CONFIG.music.src` is bound on boot by `loadOstFromUrl()` and armed with `primeDefault()`; the first non-audio pointer/key gesture starts playback (with user-pause, mute and audio-control exclusion), and a failed/removed file clears the slot gracefully. `loadOstFromFile()` decodes a local file via `FileReader` / `decodeAudioData`; one `<audio>` element handles OST playback through `MediaElementSource`, with analyser data shared by the visualisers.
- Sound effects: the `thumper` activation sample (`assets/audio/dune-thumper.mp3`) is preloaded and decoded into an `AudioBuffer` when the context is created, then played as a ~3.2 s slice with fades and a low sub hit (falling back to the synthesised `thump` until the buffer is ready). The remaining SFX (`thump`, `rumble`, `breach`, `spice`, `whoosh`, `tick`, `drop`) are synthesised live and silenced when muted.

**Accessibility & UX**
- Dialogs and the drawer trap Tab focus, close on Esc and restore focus to the trigger.
- Toasts are `role="status"`/`role="alert"` and capped at four; live regions announce worm signs and sync state.
- All interactive controls are real buttons/links with visible `:focus-visible` rings and screen-reader labels; the canvas interactions have keyboard equivalents (Explore cards, shortcuts).

**Browser support:** current Chrome, Edge, Firefox and Safari (desktop and mobile). Requires ES modules, Canvas 2D, Web Audio and `IntersectionObserver`. If Web Audio or `localStorage` is blocked, the desert still runs and settings simply don't persist.

---

## 🌍 Deploying to GitHub Pages

This site is already deployed from [`Ajeet-iitk/Dune`](https://github.com/Ajeet-iitk/Dune) at **https://ajeet-iitk.github.io/Dune/**. The repository was published with:

1. Contents pushed to `main`:
   ```bash
   git init
   git add .
   git commit -m "ARRAKIS — a living desert of code"
   git branch -M main
   git remote add origin https://github.com/Ajeet-iitk/Dune.git
   git push -u origin main
   ```
2. GitHub Pages enabled for the repository from the `main` branch, root folder (`/`).
3. `CONFIG.siteUrl` in `js/config.js` set to `https://ajeet-iitk.github.io/Dune/`.

To publish an updated copy under another repo, repeat the steps with your repo name, then open **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save** and update `CONFIG.siteUrl`.

No workflow files, base-path tweaks or build commands are needed: every asset is referenced relatively, so the site works from a project sub-path as well as from a custom domain.

---

## 🧾 Credits & licence

- **Dune Rise** display typeface by Jesta Designs / Fontswan — SIL Open Font License 1.1. The font files and licence text live in [`assets/fonts/`](assets/fonts/) (`License.txt`).
- **Space Grotesk** (Florian Karsten) and **IBM Plex Mono** (IBM) are loaded from Google Fonts under the SIL Open Font License.
- Live repository data comes from the public **GitHub REST API** and remains the property of its authors.
- The bundled audio tracks in [`assets/audio/`](assets/audio/) — including *Hans Zimmer — Dune Soundtrack* and the thumper sample — are used as a fan-made tribute and remain the property of their respective rights holders.
- The site is a **fan-made tribute** to the world of *Dune*. It is not affiliated with, endorsed by, or connected to Legendary Pictures, Warner Bros., the Herbert estate, or any official Dune production.
- Canvas simulation, audio synthesis, interface and copy were written from scratch for this project using only standard web APIs.

<div align="center">

**Long live the fighters. May the spice flow.** 🏜️

</div>

## Cursor sculpting

Moving the cursor ploughs a groove with raised berms into the dune surface (eroded by wind over ~11 s) while grains scatter. **Press and hold** on the desert to dig a swirling sand pit that drains grains inward: release after ~1.5 s to unearth a spice bloom, or hold past 3 s to make Shai-Hulud surface beside you.

## Worm vs harvester drama (Dune mode)

Every ~10 s a Shai-Hulud hunts a harvester. Usually a Carryall answers the distress call: if it hooks the crawler before the maw closes the harvester is **saved** and dropped far from the worms; if it is late the harvester is **lost**. A small SAVED / LOST score pill tracks the battle (reset each time you enter Dune mode).

## Carryall deliveries

When the cast rotates, new harvesters are airlifted in: a four-rotor Carryall flies over the dunes, hovers, lowers the crawler on cables with rotor downwash kicking up sand, releases it and climbs away. (Reduced-motion users get a simple fade-in.)

## Harvester cards

Each repo card is a machine bay: a top-down crawler in the language colour, sized by repo footprint, with a hopper that fills with its spice-yield score. Treads roll and the intake rotor spins on hover.

## Automatic repo updates

- The page reads your repositories live from the GitHub API and re-checks every 30 minutes while open.
- `.github/workflows/update-repos.yml` runs daily (03:17 UTC) and commits `data/repos.json`, the archive used when the API is slow or rate-limited. Enable Actions and run it once via **Actions → Update repo archive → Run workflow** to populate it.
- Every card has a **Play** button: it opens the repo's homepage or GitHub Pages site, and is greyed out for repos with no live build.

## Opening locally

`index.html` loads `js/arrakis.bundle.js`, a classic-script bundle of `js/*.js`, so it works when double-clicked (browsers block ES modules on `file://`). After editing anything in `js/`, run `npm install` once, then `npm run build` to regenerate the bundle.
