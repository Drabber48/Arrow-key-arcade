# Game folders

Each game has its own folder and entry file:

```
games/snake/index.html
```

The arcade opens that file only after **Play** is pressed. Closing the game removes it automatically. Put each finished game in its own folder, keeping its CSS, JavaScript, images, and audio beside its `index.html`.

Keep paths inside a game relative (`./sprites.png`, not `/sprites.png`) so it survives a GitHub Pages project subfolder.

To register a new folder, update the matching `entry` path in [`../assets/js/games.js`](../assets/js/games.js). The full site guide is in the root [`README.md`](../README.md).
