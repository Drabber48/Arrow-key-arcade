/* Arrow Key Arcade: game menus and the on-demand game loader. */
(function () {
  "use strict";

  var games = Array.isArray(window.ARCADE_GAMES) ? window.ARCADE_GAMES : [];
  var dialog = document.getElementById("game-dialog");
  if (!dialog || !games.length) return;

  var gameArt = document.getElementById("game-art");
  var gameGenre = document.getElementById("game-genre");
  var gameStatus = document.getElementById("game-status");
  var gameTitle = document.getElementById("game-title");
  var gameTagline = document.getElementById("game-tagline");
  var gameDescription = document.getElementById("game-description");
  var gameStage = document.getElementById("game-stage");
  var stageFrame = document.getElementById("stage-frame");
  var stageStatus = document.getElementById("stage-status");
  var menuArt = document.getElementById("menu-art");
  var playButton = document.getElementById("play-game");
  var playLabel = document.getElementById("play-label");
  var playNote = document.getElementById("play-note");
  var closeButton = document.getElementById("close-game");
  var fullscreenButton = document.getElementById("fullscreen-game");

  var currentGame = null;
  var lastTrigger = null;
  var playerFrame = null;
  var fullscreenMode = false;

  function findGame(id) {
    for (var i = 0; i < games.length; i += 1) {
      if (games[i].id === id) return games[i];
    }
    return null;
  }

  function removePlayer() {
    setFullscreenMode(false);

    if (playerFrame) {
      playerFrame.src = "about:blank";
      playerFrame.remove();
      playerFrame = null;
    }
    stageFrame.replaceChildren();
    gameStage.hidden = true;
    menuArt.hidden = false;
    playButton.disabled = false;
    playLabel.textContent = "Play";
    fullscreenButton.disabled = false;
  }

  function syncShelfLabels() {
    Array.prototype.forEach.call(document.querySelectorAll("#shelf [data-game]"), function (card) {
      var game = findGame(card.getAttribute("data-game"));
      if (!game) return;
      var title = card.querySelector(".game-title");
      var status = card.querySelector("[data-status]");
      if (title) title.textContent = game.title;
      if (status) status.textContent = game.status;
    });

    var feature = document.querySelector(".feature[data-game]");
    var featuredGame = feature ? findGame(feature.getAttribute("data-game")) : null;
    if (!feature || !featuredGame) return;

    var featureTitle = feature.querySelector(".feature-title");
    var featureGenre = feature.querySelector("[data-feature-genre]");
    var featureStatus = feature.querySelector("[data-feature-status]");
    if (featureTitle) featureTitle.textContent = featuredGame.title;
    if (featureGenre) featureGenre.textContent = featuredGame.genre;
    if (featureStatus) featureStatus.textContent = featuredGame.status;
  }

  function openGame(game, trigger) {
    currentGame = game;
    lastTrigger = trigger || null;
    removePlayer();

    gameArt.src = game.art;
    gameArt.alt = game.title + " key art";
    gameGenre.textContent = game.genre;
    gameGenre.hidden = !game.genre;
    gameStatus.textContent = game.status;
    gameStatus.hidden = !game.status || game.status === game.title;
    gameTitle.textContent = game.title;
    gameTagline.textContent = game.tagline;
    gameTagline.hidden = !game.tagline;
    gameDescription.textContent = game.description;
    gameDescription.hidden = !game.description;
    stageStatus.textContent = game.placeholder ? "Game preview" : "Now playing";
    playNote.textContent = game.entry
      ? game.placeholder
        ? "This game is still in development. Play opens a short preview."
        : "Close this window when you're finished."
      : "This game is not ready to play yet.";

    if (!game.entry) {
      playButton.disabled = true;
      playLabel.textContent = "Not ready";
      fullscreenButton.disabled = true;
    }

    dialog.showModal();
  }

  function playCurrentGame() {
    if (!currentGame || !currentGame.entry || playerFrame) return;

    playButton.disabled = true;
    playLabel.textContent = "Loading";
    menuArt.hidden = true;
    gameStage.hidden = false;

    playerFrame = document.createElement("iframe");
    playerFrame.src = currentGame.entry;
    playerFrame.title = currentGame.title + " game";
    playerFrame.setAttribute("allow", "autoplay; fullscreen; gamepad; clipboard-write");

    playerFrame.addEventListener("load", function () {
      if (!playerFrame) return;
      playLabel.textContent = "Playing";

      var doc = null;
      try {
        doc = playerFrame.contentDocument;
      } catch (error) {
        doc = null;
      }

      if (!doc) return;

      doc.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && fullscreenMode) {
          event.preventDefault();
          setFullscreenMode(false);
        }
      });
    });

    stageFrame.appendChild(playerFrame);
    playerFrame.focus();
  }

  function setFullscreenMode(active) {
    fullscreenMode = active;
    dialog.classList.toggle("is-fullscreen", active);
    fullscreenButton.setAttribute("aria-pressed", active ? "true" : "false");
    fullscreenButton.setAttribute("aria-label", active ? "Exit full screen" : "Full screen");
    fullscreenButton.title = active ? "Exit full screen" : "Full screen";
  }

  function toggleFullscreen() {
    if (fullscreenMode) {
      setFullscreenMode(false);
      return;
    }

    if (!currentGame || !currentGame.entry) return;

    if (!playerFrame) playCurrentGame();
    setFullscreenMode(true);
  }

  syncShelfLabels();

  Array.prototype.forEach.call(document.querySelectorAll("[data-game]"), function (trigger) {
    trigger.addEventListener("click", function (event) {
      var game = findGame(trigger.getAttribute("data-game"));
      if (!game) return;
      event.preventDefault();
      openGame(game, trigger);
    });
  });

  playButton.addEventListener("click", playCurrentGame);
  fullscreenButton.addEventListener("click", toggleFullscreen);
  closeButton.addEventListener("click", function () { dialog.close(); });

  dialog.addEventListener("cancel", function (event) {
    if (!fullscreenMode) return;
    event.preventDefault();
    setFullscreenMode(false);
  });

  dialog.addEventListener("click", function (event) {
    if (event.target !== dialog) return;

    var box = dialog.getBoundingClientRect();
    var outside = event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom;

    if (outside) dialog.close();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key !== "Tab") return;

    var focusable = Array.prototype.filter.call(
      dialog.querySelectorAll("button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex='-1'])"),
      function (element) { return element.getClientRects().length > 0; }
    );

    if (!focusable.length) return;

    var first = focusable[0];
    var last = focusable[focusable.length - 1];

    if (!dialog.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
      return;
    }

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  dialog.addEventListener("close", function () {
    removePlayer();
    setFullscreenMode(false);
    currentGame = null;
    if (lastTrigger) lastTrigger.focus();
    lastTrigger = null;
  });
})();
