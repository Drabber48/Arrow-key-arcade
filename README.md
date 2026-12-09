# Arrow Key Arcade

A static game shelf made for GitHub Pages. Snake is the featured game at the top of the page, sits in the full game list too, and is the only one that plays today. Eight unnamed "Coming soon" tiles carry a question mark until their games are ready. Opening a tile shows its art and details. **A game's HTML file is not requested until Play is pressed**, and closing the game removes it automatically.

No build step, no package manager, no server code. Just HTML, CSS, a local typeface, and a little JavaScript.

```
index.html                     the arcade shell, the featured Snake tile and nine game cards
assets/css/style.css           arcade styling and the Ember palette
assets/js/games.js             the shelf: one record per game
assets/js/app.js               menus, dialog focus, on-demand game loader
assets/art/*.svg               the key art, plus coming-soon.svg for unnamed games
assets/fonts/                  self-hosted Bricolage Grotesque and Instrument Sans
games/snake/index.html         the game entry loaded inside the player
.nojekyll                      tells GitHub Pages to serve the files as-is
```

## Deploy to GitHub Pages

1. Create a repository, then upload `index.html`, `.nojekyll`, `assets/`, and `games/` to the repository root. The optional `README.md` is safe to include; do not upload `.freebuff/`, which is local agent metadata.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then save.
5. Open `https://<your-username>.github.io/<repo-name>/` once the first deployment finishes.

Every URL in the site is relative, so it works from a project subfolder or a custom domain. The included `.nojekyll` file stops GitHub from running the files through Jekyll.

## How the on-demand player works

- The page loads no game iframe at rest.
- Opening a game loads only that game's key art and details.
- Pressing **Play** creates a single iframe pointing at the game's `entry` path.
- Closing the game or pressing Escape while focus is in the arcade removes it automatically. Choosing another game also replaces the previous one. The close button stays visible above the game.
- The player is sandbox-free so games can use audio, fullscreen, gamepads, storage, and canvas normally. Add a `sandbox` attribute in `assets/js/app.js` if you want stricter isolation.

Snake is a finished game, loaded the same way, and it appears in the grid as well as in the featured slot. `games/` holds only Snake. The eight unnamed records have no `entry`, so Play stays disabled until a real game arrives.

## Add a real game

1. Make a folder for the game, for example `games/<game-id>/`, and put its entry file there as `index.html`. Add any CSS, JavaScript, images, or audio beside it.
2. Keep every path inside a game relative, for example `./sprites.png` rather than `/sprites.png`.
3. Set that game's `entry` path in `assets/js/games.js`, for example `"games/<game-id>/index.html"`.
4. If the finished game needs a different frame shape, change `.menu-visual` and `.stage-frame` in `assets/css/style.css`.

Games run in their own document, so their styles and JavaScript cannot collide with the arcade shell.

## Change the shelf

Each game is one object in [`assets/js/games.js`](assets/js/games.js):

```js
{
  id: "neon-drift",
  title: "Coming soon",
  genre: "",
  tagline: "",
  description: "No details yet. Check back soon.",
  art: "assets/art/coming-soon.svg",
  entry: null,
  status: "Coming soon",
  placeholder: true
}
```

- Each card shows the game's art as its tile, loaded lazily. The menu repeats it at full size.
- Set `entry` to `null` to disable Play for a game that is not ready. Play and full screen both stay disabled.
- An empty `genre` or `tagline` hides that line in the menu, so an unnamed game shows only "Coming soon".
- `status` drives the detail status pill. Change it in one place when a game is ready.
- `placeholder: true` keeps the player note honest about the lightweight game page. Set it to `false` when the finished game replaces the placeholder.
- The cards in `index.html` are static so the shelf still appears with JavaScript switched off. Keep each card's `data-game` in sync with the matching `id`.
- The featured tile in the hero is a `.feature` link with `data-game="snake"`. To feature a different game, change that attribute and its image.
- Each card's tile is an `<img>` of the game's art; its accent colour lives in the `[data-game="..."]` rules in `assets/css/style.css`.

## Add a tenth game

1. Add a record to `assets/js/games.js`.
2. Add a matching card to the `.game-grid` in `index.html`, pointing its `data-game` and thumbnail `src` at the new game. Give one unnamed card its real title, description and art.
3. Add an artwork file and a `games/<game-id>/index.html` entry.
4. Add a `[data-game="<game-id>"]` colour rule to the stylesheet.
5. Update the shelf and rail counts in `index.html`.

The grid holds nine cards in three rows of three. With ten or more, adjust `.game-grid` so no card is left alone on its last row.
