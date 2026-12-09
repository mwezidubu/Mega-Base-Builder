# Changelog

Newest first. Each entry lists what changed and the files touched, so it can be pasted into a commit message.

## 2026-12-08 - Phone layout: grid first; Buildables; Wooden default
- Phones (820px and narrower): the plan grid fills the screen. Status tags, base controls, floor/grid options and copy/paste move into an Options sheet (bottom bar). The bottom bar now has Buildables, Rotate, Delete, Undo, Inspect, Options and stays available on every tab.
- Grid fits the screen automatically (width and height) and refits on rotation and resize, until you zoom in yourself. Zoom range is now 2 to 40 so 100 x 100 fits a phone.
- "Palette" is now "Buildables". Pal is the first list so the Palbox is the obvious first placement.
- All Buildables lists start collapsed (Foundations no longer opens by default).
- Default wall material is Wooden (new bases only; saved bases keep their material).
- Files changed: designs/custom-base/index.html, games/palworld/pack.js, CHANGELOG.md

## 2026-12-08 - Phase 3 UI feedback polish
- Toast messages (theme.js `MBToast`, announced to screen readers) for New, Duplicate, Delete, Export, Import, Undo/Redo with nothing to do, and failed saves. Import errors no longer use browser pop-ups.
- SAVE tag flashes "SAVED" on each autosave; GRID, FLOORS and OBJECTS tags pulse when they change.
- Press feedback on buttons, cards and palette items; one consistent keyboard focus ring.
- Respects reduced-motion.
- Files changed: theme.css, theme.js, designs/custom-base/index.html, CHANGELOG.md
- Unchanged: designs/4-in-1-clover/index.html

## 2026-12-04 - Game picker, touch and mobile support, offline cache
- Home: "Open Custom Base" is now "Choose a game" and links to games.html. The About button is removed (top links stay). Added a "How it works" section.
- New games.html: a single "Available games" section. Each game is a box with its builders listed inside it (no separate builders section). Deep link: games.html#palworld. Builders are listed from games.js, so each game's builders stay fully independent.
- Custom Base: two-finger pinch-zoom and pan, Pan tool (H key, middle mouse), tap-to-place when an item is armed, "Stop placing" button, 3D view drag-to-turn and pinch zoom, side view pinch zoom.
- Custom Base on phones (820px and narrower): palette and inspector open as bottom sheets, fixed bottom action bar (Palette, Rotate, Delete, Undo, Inspect), 44px touch targets, 16px inputs, safe-area padding.
- Breadcrumb game link and CHANGE_GAME now go to games.html.
- Fix: page-rise animation left a transform on views, which trapped fixed-position sheets (theme.css).
- Offline cache: manifest.webmanifest and sw.js (network first, no plans stored); privacy page mentions it.
- Files changed: index.html, games.html (new), designs/custom-base/index.html, theme.css, site.js, manifest.webmanifest (new), sw.js (new), about.html, terms.html, privacy.html, 404.html, sitemap.xml, CHANGELOG.md (new), README.md
- Unchanged: designs/4-in-1-clover/index.html

## Earlier uploads (summary)
- Terminal (dark, default) and Paper (light) theme with toggle; legal pages (About, Terms, Privacy, 404); game-pack architecture (games.js, games/<id>/pack.js); domain switch tool.
