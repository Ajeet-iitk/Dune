# Soundtrack & audio assets

This folder holds the audio the desert ships with.

| File | Purpose |
|---|---|
| `hans-zimmer-dune.mp3` | Default background soundtrack (`CONFIG.music.src` in `js/config.js`). Starts on the first non-audio user gesture. |
| `dune-thumper.mp3` | Recorded thumper-drum sample; the first ~3.2 s are played whenever a thumper is planted (layered over a low sub hit). |
| `dune-drums.mp3` | Extra drum loop available for custom mixes. |
| `my-desert-my-arrakis-my-dune.mp3` | Extra ambient cue available for custom mixes. |

## Using a different permanent track

1. Put your audio file here, for example `assets/audio/soundtrack.mp3`.
   Supported formats: MP3, WAV, OGG, M4A, FLAC (anything your browser can decode).
2. Open `js/config.js` and set:

   ```js
   music: {
     src: 'assets/audio/soundtrack.mp3',
     title: 'Your Soundtrack Title',
     artist: 'Composer / Artist',
     ...
   }
   ```

3. Reload the page. The track loads into **Soundtrack Slot // 02** on the Transmission
   panel as the default score and starts on the first click, tap or key press. You can
   also start it from the console, the track rack, or the floating dock.

To use the generative drone only, set `music.src` to `''`. The drone always remains
available as track 01.

You can also skip this folder entirely and drag any audio file onto the soundtrack slot
at runtime — picked files are decoded locally and never leave the browser tab.

The audio files here are used as a fan-made tribute and remain the property of their
respective rights holders.
