# Younglezak / prodbylezak — Producer Archive

A no-build static website designed for GitHub Pages.

## Files
- `index.html` — page structure and about/social links
- `style.css` is embedded in `index.html` for easy editing
- `script.js` — beat archive and productions data
- `assets/beats/` — put your audio files here

## Add a beat
1. Copy your MP3/WAV file into `assets/beats/`.
2. Open `script.js`.
3. Add an object to `BEATS`, for example:
   `{ year: 2026, title: "MY BEAT", type: "UNRELEASED", audio: "assets/beats/my-beat.mp3", tags: "rage, dark" }`
4. Make sure the filename and path match exactly.
5. Upload/commit the changed files to GitHub.

## Add a production
In `script.js`, replace the examples in `PRODUCTIONS` with real entries:
`{ title: "TRACK TITLE", artist: "ARTIST", year: "2026", role: "PRODUCER", streaming: "https://...", genius: "https://..." }`

## Change profile links
Edit the social links in `index.html` and replace `#` / placeholder email with your own public links. Do not publish private contact details.

## Publish on GitHub Pages
1. Create a GitHub repository named `younglezak-site` (or any available name).
2. Upload the contents of this folder, not the outer folder itself. `index.html` should be in the repository root.
3. In repository Settings → Pages, choose **Deploy from a branch**, select `main` and `/(root)`, then Save.
4. Wait for the deployment. GitHub shows the public URL in Settings → Pages.

GitHub Pages is public. Do not upload private files, passwords, or anything you don't want everyone to see.
