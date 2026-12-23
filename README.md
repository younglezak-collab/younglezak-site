# Younglezak® / prodbylezak — PS2-era Producer Archive

Static GitHub Pages website inspired by early-2000s console menus, blue CRT scanlines, floating translucent cubes, and a memory-card archive.

## Live date and world clocks
The date/time uses the visitor's device clock, formatted for Warsaw. World clocks use `Intl.DateTimeFormat` with IANA time zones and update every second. If a device's clock is wrong, the displayed time may be wrong too.

## Add beats
1. Upload MP3/WAV files to `assets/beats/`.
2. Edit the `BEATS` array in `script.js`.
3. Set `audio: "assets/beats/your-file.mp3"` and ensure the filename matches exactly.
4. Commit the changes.

## Add productions
Edit the `PRODUCTIONS` array in `script.js`, setting real track, artist, year, role, streaming, and genius values.

## Update GitHub Pages
Upload/replace `index.html`, `style.css`, `script.js`, and `README.md` in the root of the existing repository. Keep `.nojekyll`. Commit the changes; GitHub Pages redeploys automatically.
