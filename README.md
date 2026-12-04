# MegaBase Builder

Free, unofficial browser tools for planning base layouts in games. Palworld is the first supported game. Each builder is a single web page: pick sizes, see the top-down plan, place buildables, and follow a build order. No install and no server needed.

**Designs**

| Design | Folder |
| --- | --- |
| MegaBase Builder: Custom Base | `designs/custom-base/` |
| MegaBase Builder: 4-in-1 Clover | `designs/4-in-1-clover/` |

## Custom Base (start from a blank grid)

`designs/custom-base/` is a full editor, separate from the fixed designs:

- Start any number of named bases from a blank grid (default 20 x 20, from 5 x 5 up to 100 x 100).
- Draw, move and resize rooms on the top-down plan, and add stairways.
- Add floors above and below ground, and see them in the Side view.
- Place decor one item at a time from a drop-down, with a list of what is placed.
- Dimensions tab shows live checks against requirements you can change. Build order is made from your plan.
- Export a base to a `.megabase.json` file and import it again to share it with guildmates.

## Use it

- **In a browser:** after turning on GitHub Pages (below), share your Pages link. Guildmates open it and pick a design.
- **On a PC:** download the repository (Code, then Download ZIP), unzip it and double-click `index.html`. It works offline except the heading font, which falls back to a plain one.
- Each person's sizes, decor and build-order checkmarks are saved in their own browser only.

## Publish with GitHub Pages

1. Upload everything in this folder to the root of a repository (keep the folder structure).
2. In the repository, open **Settings, then Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then save.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Naming convention

- **Display name:** `MegaBase Builder: <Design name>`. This is the page title and the heading.
- **Folder name:** the design name in lowercase with hyphens, for example `4-in-1-clover`. GitHub file and folder names can't contain a colon, so the full display name lives inside the page, not in the file name.
- **Location:** `designs/<folder-name>/index.html`. Always call the page `index.html`, so the folder link opens it directly.

## Add a new design

1. Copy `designs/4-in-1-clover/` and rename the copy, for example `designs/<new-name>/`.
2. Open its `index.html` and change three things:
   - the `<title>` and the `<h1>` near the top of the body
   - `DESIGN.id` and `DESIGN.name` at the start of the script. A unique `id` keeps each design's saved settings separate.
   - the layout code itself. The sizes, rooms and floors are defined in the script, and the diagrams are drawn from them.
3. Add one entry for it in the game's `builders` list in `games.js` (copy an existing entry and change `id`, `name`, `path`, `summary`, `tags` and `added`).
4. Commit and upload. The home page picks it up from `games.js`.

## Files

```
index.html              home page: lists every game and its builders
games.js                the list of games and builders (edit this when you add one)
games/<game>/pack.js    everything specific to one game (items, materials, space types, words)
games/_template/        a blank pack to copy when adding a game
designs/<name>/index.html   one self-contained builder per design
about.html terms.html privacy.html 404.html   information pages
site.css site.js        shared styles and script for the information pages
assets/                 icons and the social preview image
LICENSE                 MIT licence for the code
.nojekyll               tells GitHub Pages to serve the files as they are
README.md               this file
```

### Custom Base updates
- Side view: adjustable panel scale, drag rooms and floors, drag floor/room height, labels move beside small rooms.
- Floors: panel height has an adjustable minimum; middle floors cannot be removed on their own; stairs are offered when a floor is added.
- Wall materials: Wooden, Stone, Metal, Glass, Japanese-Style, Futuristic, Ancient per base, floor or room.

### Custom Base: palette and 3D update
- Dark app layout with a light-mode toggle.
- Palette with the in-game categories (Production, Pal, Storage, Food, Infrastructure, Lighting, Foundations, Defenses, Furniture, Other), search, and the seven structure sets.
- Multi-select (drag a box, Shift+click, Ctrl+A), Rotate, Copy and Paste onto the active floor, floor stepper, build summary.
- 3D isometric tab with rotation and floor spacing.

### Custom Base: textures and colours
- Each wall material has its own texture on the plan (wood planks, stone bricks, metal plate, glass shine, Japanese lattice, Futuristic circuit, Ancient chevrons). Toggle with "Material textures".
- Legend swatches are colour pickers for space types and wall materials. Choices are saved in the browser, with a Reset colours button.
- "Suggested spaces" is a four-line scrolling list.

## Games and game packs

The Custom Base builder has no game data of its own. It reads a **game pack** from `games/<game>/pack.js`, chosen by the link: `designs/custom-base/index.html?game=palworld`. Opening it with no `game` uses the first game in `games.js`.

A pack holds the game's name and trademark notice, the words it uses for units, its anchor object (like the Palbox, or none), default sizes and requirements, space types and colours, wall and structure sets, palette categories and items, and a few messages. Everything in the interface follows from it: palette, materials, checks, build order, legend and footer notice.

### Add a game
1. Copy `games/_template/` to `games/<game-id>/` and rename the id inside `pack.js` to match the folder (lowercase letters, digits and hyphens).
2. Fill in every section. The comments in the template explain each one.
3. Add an entry to `games.js` with `id`, `name`, `owner`, `blurb`, `notice` and a `builders` list. Point the Custom Base builder's `path` at `designs/custom-base/index.html?game=<game-id>`.
4. Commit and upload. The home page, footer notices and builder pick it up. Each game saves its bases separately in the browser, and an exported file from one game will not import into another.

Palworld keeps its original saved-data keys, so bases saved before this change still open. The original 4-in-1 Clover design is a separate Palworld-only page and was not changed.

## Legal pages
`about.html`, `terms.html` and `privacy.html` are written to cover any game. Each game's trademark notice comes from its pack and is listed in every page footer. Contact and takedown requests go to the project's GitHub issue tracker; change the link in those pages if you add an email address. These pages are a starting point and not legal advice.

## Look and feel
`theme.css` and `theme.js` hold the shared look: **Terminal** (dark: near-black with cyan and neon green, square panels, monospace type, status tags and log-style messages) and **Paper** (light: white, black and red). Every first visit starts in dark mode, whatever the device setting; the toggle remembers the visitor's choice in the browser. Links, buttons, tabs, cards and the palette animate on hover and focus, and all motion switches off for visitors who ask their device for reduced motion. The original Clover page has its own styles.

## Moving to your own domain (megabasebuilder.com)
1. Run `python3 tools/set-domain.py megabasebuilder.com` from the repository root. It updates the meta tags, sitemap and robots file and writes a `CNAME` file.
2. At your domain registrar, add the DNS records GitHub lists under *Settings, Pages, Custom domain* (four `A` records for the apex domain and a `CNAME` for `www`). Turn on the registrar's domain privacy so your details are not public.
3. In the repository, open *Settings, Pages*, enter the domain and tick *Enforce HTTPS* once it becomes available.
4. Commit and push. Keep the old `github.io` address working for a while so existing links still lead somewhere.
5. Optional: a free email forwarder such as Cloudflare Email Routing lets you publish `contact@megabasebuilder.com` and forward it to your own inbox, so your personal address does not appear on the site.

## Game picker and builders
games.html has one "Available games" section. Each game from games.js is a box with its builders listed inside. Each builder is its own page with its own rules and UI; the registry only links to them. Deep link: games.html#<game id>.

## Phones and offline
The Custom Base builder supports touch (pinch, two-finger pan, bottom sheets). manifest.webmanifest and sw.js let phones add it to the home screen and reopen it offline (site files only, never your plans).
