# ARGUS project site

Static, responsive project site in Italian and English. Open `index.html` in a browser or publish the repository root to any static web host.

The language switch translates all page sections and updates the shareable `?lang=it` / `?lang=en` URL. The browser's language is used on first visit; a visitor's choice is remembered locally.

The interface pictures are real ARGUS Knowledge Hub and ARGUS Field screens with example data, each linked to the course chapter that explains it. The two demo scenarios use synthetic examples. Text is based on the current ARGUS Knowledge Hub repository documentation.

The use-case section links to four ARGUS Knowledge Hub walkthroughs: IT services,
building an IT datacenter from scratch, accelerator operations, and the ARGUS service desk.
Each card opens the video in the visitor's language and offers the other language as a second link.
Video thumbnails load from YouTube, and playback opens on YouTube when selected.

The course section presents the 20-chapter ARGUS Knowledge Hub course in the visitor's language:
an embedded playlist, the full course in a single video, and a direct link to every chapter.
All course and demo video IDs are in the `courses` and `demoVideos` objects in `script.js`; the
Italian ones are repeated in `index.html` as the default before the script runs.

The control room section links to the operational ARGUS demos for SPARC_LAB and DAΦNE BTF in Italian and English through clickable video previews. Playback opens on YouTube.

## Files

- `index.html` — content and page structure
- `styles.css` — responsive design and animations
- `script.js` — translations, language preference, interface pictures and course videos
- `assets/argus-field-icon.png` — the icon used by the Android application
- `assets/social-preview.png` — the 1200×630 picture shown when the link is shared
- `assets/hub/` — interface pictures and the short 3D animation, taken from the course videos (example data), one file per language: `<name>-it` and `<name>-en`; if a picture changes size, update `snapSizes` in `script.js`
- `assets/qr-web-app.png` — QR for `https://hub.argus.infn.it`
- `assets/qr-android-test.png` — QR for the ARGUS Field Google Play listing supplied by the project owner

The Android QR uses `https://play.google.com/store/apps/details?id=it.infn.argus.field`, supplied by the project owner. The page explains that access requires tester approval and links to a prefilled request email for Andrea Michelotti.

No build step or runtime service is required. Google Fonts are optional; system font fallbacks are included.

The site is part of the ARGUS project and uses the same EUPL-1.2 licence as ARGUS Knowledge Hub. The ARGUS Field icon is copied from the Android application in that repository.

To publish with GitHub Pages, configure this repository's Pages source to the `main` branch and the repository root. The public site and its audience should be reviewed before enabling Pages.

The official address is `https://argus.infn.it/`, which serves this GitHub Pages site; the canonical link and the share preview use it.
