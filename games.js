/* The list of games and their builders. The home page, legal pages and builders all read this file.
   To add a game: create games/<id>/pack.js (copy games/_template), then add an entry here.
   To add a builder to a game: add it to that game's "builders" list. */
window.MEGABASE_GAMES = [
  {
    id: "palworld",
    name: "Palworld",
    owner: "Pocketpair, Inc.",
    blurb: "Plan base layouts tile by tile for Palworld, with the in-game build menu, floors above and below ground, stairways, and side and 3D views.",
    notice: "Palworld and related names are trademarks of Pocketpair, Inc. This tool is not affiliated with, endorsed by or sponsored by Pocketpair, Inc.",
    builders: [
      {
        id: "custom-base",
        name: "Custom Base",
        path: "designs/custom-base/index.html?game=palworld",
        summary: "Start from a blank grid (5 x 5 up to 100 x 100). Draw spaces, stack floors, add stairways, place buildables from a palette, and save as many bases as you like.",
        tags: ["Blank slate", "Any size", "Multi-floor", "3D view"],
        added: "2026-11-24"
      },
      {
        id: "4-in-1-clover",
        name: "4-in-1 Clover",
        path: "designs/4-in-1-clover/index.html",
        summary: "Four leaf-shaped branches around a central convergence tower, joined by a wide stem walkway. All glass, with adjustable sizes and a decor placer.",
        tags: ["4-in-1", "Water base", "All glass"],
        added: "2026-11-20"
      }
    ]
  }
];
