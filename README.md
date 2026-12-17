# RoadReady Kenya — Static edition

A dependency-free, standalone driving theory learning website. Everything needed to learn is included: 18 handbook units, 38 learning sections, 76 theory questions, 83 traffic signs, revision games, mock exams, achievements and the original interactive Model Town Board (11 challenges, 38 decisions).

No Node.js, npm, backend, database server, API key, or build step is required. There is no central administration panel or server-side account system in this edition.

## Open locally (Windows, macOS, Linux)

Extract the ZIP, then double-click `index.html` or open it in a modern browser. Keep all the included folders together. Some browsers restrict local storage for `file:` pages, and service workers do not operate in file mode. The site displays a warning when browser storage cannot be used. For reliable storage and offline caching, host the site or, optionally, serve it through any static HTTP server, such as the built-in Python server:

```sh
python -m http.server 8000
```

Open http://localhost:8000/ (run the command from the extracted folder). This is optional and is not a backend needed by the app. Progress saved under a local file or localhost is separate from progress saved on a GitHub Pages URL.

## Deploy on GitHub Pages

1. Create a repository on GitHub, for example `roadready-kenya`. GitHub Free supports Pages for public repositories; make sure you are permitted to publish your supplied learning content and chart images. Do not add personal data.
2. Extract the ZIP. Upload **the contents of this folder** to the repository root, including `.nojekyll`, `index.html`, `css/`, `js/`, `data/`, `assets/`, `icon.svg`, `manifest.webmanifest` and `sw.js`. Do not upload only the ZIP or put everything in an extra top-level folder.
3. Commit to `main`.
4. In repository Settings → Pages, choose Deploy from a branch, `main`, `/ (root)`, and Save.
5. Once Pages deploys, open the URL shown in the Pages settings, typically `https://YOUR_USERNAME.github.io/roadready-kenya/`.

With Git installed, the equivalent upload from the extracted folder is:

```sh
git init
git add .
git commit -m "Publish static RoadReady Kenya"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/roadready-kenya.git
git push -u origin main
```

Then enable Pages as above. All asset paths and the service-worker scope are relative to the website, so installation in a repository subdirectory is supported.

## Learning progress and optional local profiles

- On the first visit, the learner automatically receives a Guest learner profile. All exercises work without registration.
- Progress, XP, completed units, bookmarks, exam results, simulator scores and daily goals are saved in the browser's localStorage.
- Under Profile → Create local profile, a learner can choose a display name. A guest can optionally copy their current progress into the new profile (the original guest record remains). Other newly created profiles start fresh.
- Choose Switch profile or Continue as guest to change the active learner. The active profile is remembered on reload. Profiles have independent learning records; they are **not** secure login accounts and are not protected from other people using the same browser.
- Progress is not sent to a server and cannot automatically sync to another browser, device, origin, repository path or local file.
- Clearing site data, private browsing, browser storage restrictions or quota limits may result in data loss; the site warns when storage is unavailable. A browser can also evict data. Avoid modifying the same profile simultaneously in multiple tabs, which can overwrite newer progress.
- Once successfully cached over HTTPS or localhost, the site can also load offline. All learning content is packaged in local files. Offline caching is best-effort and depends on browser support.

## Content and safety

The content and signs were structured from the supplied Driving Theory Manual Handbook and chart; no new official examination approval is implied. Model Town Board is a simplified decision-training simulator, not free-steering physics or an official NTSA assessment. Parking sequences are handbook model-board exercises, not universal instructions for maneuvering on roads. Use qualified Kenyan driving instruction and verify current road rules and exam requirements.

Source files are editable plain HTML, CSS and JavaScript. The content bundle is `data/content.js` and traffic sign images are in `assets/signs/`. When updating cached files in future, update the version identifier in `sw.js` as well. The source ZIP includes no deployment credentials, user data or local backend.
