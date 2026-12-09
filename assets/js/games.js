/* ------------------------------------------------------------------
   Arrow Key Arcade shelf
   ------------------------------------------------------------------
   Every game is driven by this list. Snake is the featured game in
   index.html and the only one that plays today.

   The other eight are unnamed placeholders: same "Coming soon" label,
   same question-mark art, and no entry, so Play stays disabled until
   the real game is ready.

   entry: null disables Play; any path loads inside an iframe only after
   the visitor presses Play. Paths stay relative for GitHub Pages.
   ------------------------------------------------------------------ */

window.ARCADE_GAMES = [
  {
    id: "neon-drift",
    title: "Coming soon",
    genre: "",
    tagline: "",
    description: "",
    art: "assets/art/coming-soon.svg",
    entry: null,
    status: "Coming soon",
    placeholder: true
  },
  {
    id: "void-hopper",
    title: "Coming soon",
    genre: "",
    tagline: "",
    description: "",
    art: "assets/art/coming-soon.svg",
    entry: null,
    status: "Coming soon",
    placeholder: true
  },
  {
    id: "crypt-of-embers",
    title: "Coming soon",
    genre: "",
    tagline: "",
    description: "",
    art: "assets/art/coming-soon.svg",
    entry: null,
    status: "Coming soon",
    placeholder: true
  },
  {
    id: "pixel-harvest",
    title: "Coming soon",
    genre: "",
    tagline: "",
    description: "",
    art: "assets/art/coming-soon.svg",
    entry: null,
    status: "Coming soon",
    placeholder: true
  },
  {
    id: "snake",
    title: "Snake",
    genre: "Arcade",
    tagline: "One apple ahead, always.",
    description: "The classic chase, rebuilt: dozens of themes, daily challenges, gems to spend, and a time attack for the brave. Arrows, WASD, or a swipe.",
    art: "assets/art/snake.svg",
    entry: "games/snake/index.html",
    status: "Play now",
    placeholder: false
  },
  {
    id: "rune-breaker",
    title: "Coming soon",
    genre: "",
    tagline: "",
    description: "",
    art: "assets/art/coming-soon.svg",
    entry: null,
    status: "Coming soon",
    placeholder: true
  },
  {
    id: "gravball",
    title: "Coming soon",
    genre: "",
    tagline: "",
    description: "",
    art: "assets/art/coming-soon.svg",
    entry: null,
    status: "Coming soon",
    placeholder: true
  },
  {
    id: "echo-chambers",
    title: "Coming soon",
    genre: "",
    tagline: "",
    description: "",
    art: "assets/art/coming-soon.svg",
    entry: null,
    status: "Coming soon",
    placeholder: true
  },
  {
    id: "deep-current",
    title: "Coming soon",
    genre: "",
    tagline: "",
    description: "",
    art: "assets/art/coming-soon.svg",
    entry: null,
    status: "Coming soon",
    placeholder: true
  }
];
