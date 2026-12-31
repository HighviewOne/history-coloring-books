# History Coloring Books — notes for Claude

Live on GitHub Pages from the root of `main` (https://highviewone.github.io/history-coloring-books/).
Merging or pushing to `main` publishes it, so confirm with the user first. Work goes through a PR;
CI must be green.

## Workflow

- Edit the `.jsx` files, then `npm run build` and commit `dist/`. The HTML loads `dist/desktop.js` /
  `dist/mobile.js`, never the `.jsx` files. CI fails if `dist/` is stale.
- `npm test` runs `tests/app.test.js` (node:test + playwright-core, offline). Run it before every push.
- New `.jsx` file → add it to the lists in `build.mjs` (they set the load order).
- Offline: `sw.js` precaches the files in its `APP_FILES` list (network first, so updates show up
  online without bumping a version). A new page, script or icon the app needs → add it there, or it
  breaks offline (the offline test catches a missing precache file only if a page loads it).
  React is copied into `dist/` by `build.mjs` from `node_modules`; never point the HTML back at a CDN.
- Icons: edit `icons/icon.svg`, then regenerate the PNGs with ImageMagick (`convert -background none
  -density 192 icons/icon.svg -resize 512x512 icons/icon-512.png`; also 192 and 180 → apple-touch-icon).
- `npm run shots` (after `npm run build`) — `tests/shots.js` saves 9 screens (library, coloring,
  celebration, Word Quest, a world page, Grown-Ups gate, dashboard, reading map) for the desktop page at desktop
  1280 and tablet 820, the mobile page at phone 390 and sideways (844×390), and the desktop page at phone 390 (the start page
  offers both). Into `shots/` (git-ignored), offline like the tests, not in CI. Run after any UI change
  and look the pictures over — they catch what assertions can't (clipping, overlap, tiny canvases).

## Gotchas

- The `.jsx` files share one global scope: `build.mjs` joins them in order inside one IIFE rather
  than bundling them as modules, and files use each other's top-level names directly (e.g. `MLKSVG`,
  `STROKE_W`). That's why files alias hooks (`useState: useStateCol`): a duplicate top-level
  `const` breaks the build.
- Logic shared by desktop and mobile lives in `shared-hooks.jsx` (progress store, coloring tools,
  Word Quest, `useDialog`, read-aloud). Fix behavior there, not in one screen.
- `reg(fills, onRegion, id)` in `pages-data.jsx` builds every region's props, including keyboard
  focus and the aria-label (from the id). Display-only renders (thumbnails, celebration,
  dashboard) must pass `onRegion={null}` so they stay out of the Tab order.
- White (`WHITE_HEX`, the Cloud crayon) counts as colored; `ERASER_HEX` means "not colored". Count colored regions only
  with `countColored` (hand fills + `brushed`; Random's fills sit in `dice` until colored over). From 50% the child can
  press "I'm done".
- A region fully hidden behind later shapes can't be tapped, so its page never reaches 100% (a test checks this).
- In artwork, never animate `transform` on a `<g>` that has a `transform="…"` attribute: CSS replaces it and the figure
  jumps to the corner. `gentle-bob` uses `translate` for this reason (a test checks every page).
- `page-frame.jsx` wraps every page's art: it clips to the rounded frame and draws the outline on top, so ground and sky
  can be plain rectangles. It must load after all page files. It covers `PAGES_DATA` only, not direct uses like `<MLKSVG>`.
- Assigned links: `/?page=<id>` → `index.html` picks phone or desktop → `useAssignedPage` opens the page. Page ids are now
  public addresses (and progress keys): never rename one. `?page=` is dropped from the address when the child leaves the page.
- QR codes (`qr-handout.jsx`): `build.mjs` puts the `qrcode-generator` library in the desktop bundle as `qrcode`. The dashboard mounts
  either `PrintQr` or `PrintReport`, never both. `jsqr` is only for the test that scans what gets printed.
- Printing: `PrintReport` is a portal on `<body>`, and print CSS hides `#root`. It must fit one page with all 62
  pages finished (a test prints it). The app saves on leaving, so seed test progress from `index.html`, not the app.
- Word Quest scores use `quest.first` (first answer per blank); `correct`/`wrong` count every tap, replays included.
- Progress saves wait for a 600 ms pause in edits and save right away on `pagehide` or when the tab
  is hidden. Tests read saved progress via a helper that dispatches `pagehide` first.
- The Tweaks panel only opens on a `__activate_edit_mode` postMessage (built for a design-tool host);
  the mobile ⚙️ button posts it to its own window. Desktop settings live in the Grown-ups dashboard.
- Page facts: check each against a museum, archive or encyclopedia, and say "legend says" when it is one.
  Never credit made-up Word Quest lines to a real person or document: quote the real words, or write it as a riddle.
- A phone turned sideways (`useSidewaysPhone` in `mobile-coloring.jsx`) gets the full screen and
  side-by-side layouts. Its media query is repeated in the mobile HTML (CSS and script): change all three.
- `sw.js` waits 3 s for the network, then shows the cached copy; the late response updates the cache.

## Testing in a browser by hand

- Playwright's `.click()` on desktop library cards silently misses (100vh, overflow-hidden root):
  click with `el.click()` inside `page.evaluate`. Clear/Reset call `confirm()`, so stub it.
- Force the save-failure banner by making `Storage.prototype.setItem` throw for `hcb-progress-v1`.
- Close Chromium when done (this machine has 15 GB RAM).
