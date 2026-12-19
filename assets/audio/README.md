# Soundtrack slot

This folder is reserved for the permanent soundtrack.

## Drop-in track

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
   panel and can be started from the console, the track rack, or the floating dock.

You can also skip this folder entirely and drag any audio file onto the soundtrack slot
at runtime — picked files are decoded locally and never leave the browser tab.

The generated ambient drone needs no files and plays until you replace it.
