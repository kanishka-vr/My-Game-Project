const boardElement = document.querySelector("#game-board");
const railCountElement = document.querySelector("#rail-count");
const selectionHintElement = document.querySelector("#selection-hint");
const connectionStatusElement = document.querySelector("#connection-status");
const statusCard = document.querySelector(".status-card");
const statusIcon = document.querySelector("#status-icon");
const statusMessage = document.querySelector("#status-message");
const dispatchButton = document.querySelector("#dispatch-button");
const resetButton = document.querySelector("#reset-button");
const polaritySwitchButton = document.querySelector("#switch-polarity-button");
const selectedPolarityElement = document.querySelector("#selected-polarity");
const polarityModeButtons = [...document.querySelectorAll("[data-polarity-mode]")];
const refractorModeButton = document.querySelector("#refractor-mode-button");
const selectedRefractorDirectionElement = document.querySelector("#selected-refractor-direction");
const refractorDirectionButtons = [...document.querySelectorAll("[data-refractor-direction]")];
const mainMenu = document.querySelector("#main-menu");
const instructionsScreen = document.querySelector("#instructions-screen");
const instructionsButton = document.querySelector("#instructions-button");
const instructionsButtonLabel = document.querySelector("#instructions-button-label");
const tutorialStepCards = [...document.querySelectorAll(".guide-step-card")];
const tutorialProgress = document.querySelector(".tutorial-progress");
const tutorialStepCount = document.querySelector("#tutorial-step-count");
const tutorialStepTitle = document.querySelector("#tutorial-step-title");
const tutorialProgressFill = document.querySelector("#tutorial-progress-fill");
const tutorialControlSpotlight = document.querySelector("#tutorial-control-spotlight");
const tutorialControlTitle = document.querySelector("#tutorial-control-title");
const tutorialControlHint = document.querySelector("#tutorial-control-hint");
const tutorialPreviousButton = document.querySelector("#tutorial-previous-button");
const tutorialNextButton = document.querySelector("#tutorial-next-button");
const tutorialSkipButton = document.querySelector("#tutorial-skip-button");
const tutorialFinishButton = document.querySelector("#guide-play-button");
const mainMenuButton = document.querySelector("#main-menu-button");
const resumeGameButton = document.querySelector("#resume-game-button");
const restartPausedLevelButton = document.querySelector("#restart-paused-level-button");
const restartConfirmationOverlay = document.querySelector("#restart-confirmation-overlay");
const confirmRestartButton = document.querySelector("#confirm-restart-button");
const cancelRestartButton = document.querySelector("#cancel-restart-button");
const levelSelectionScreen = document.querySelector("#level-selection-screen");
const levelGrid = document.querySelector("#level-grid");
const levelProgressLabel = document.querySelector("#level-progress-label");
const menuLevelProgress = document.querySelector("#menu-level-progress");
const levelSelectBackButton = document.querySelector("#level-select-back-button");
const gameLevelsButton = document.querySelector("#game-levels-button");
const pauseGameButton = document.querySelector("#pause-game-button");
const pauseOverlay = document.querySelector("#pause-overlay");
const pauseOverlayButtons = [...pauseOverlay.querySelectorAll("button")];
const timeUpOverlay = document.querySelector("#time-up-overlay");
const levelTimeLimitElement = document.querySelector("#level-time-limit");
const timerCardElement = document.querySelector("#level-timer").closest(".score-hud-stat");
const currentScoreElement = document.querySelector("#current-score");
const scoreDisplayLabelElement = document.querySelector("#score-display-label");
const currentBestScoreElement = document.querySelector("#current-best-score");
const levelTimerElement = document.querySelector("#level-timer");
const finalScoreElement = document.querySelector("#final-score");
const scoreBasePointsElement = document.querySelector("#score-base-points");
const scoreMoveBonusElement = document.querySelector("#score-move-bonus");
const scoreTimeBonusElement = document.querySelector("#score-time-bonus");
const scoreMovePenaltyElement = document.querySelector("#score-move-penalty");
const scoreFailurePenaltyElement = document.querySelector("#score-failure-penalty");
const starRatingElement = document.querySelector("#star-rating");
const starRatingCaptionElement = document.querySelector("#star-rating-caption");
const scoreSaveStatusElement = document.querySelector("#score-save-status");
const gameShell = document.querySelector("#game-shell");
const levelNumberElement = document.querySelector("#level-number");
const levelTitleElement = document.querySelector("#level-title");
const missionLevelElement = document.querySelector("#mission-level");
const completionPanel = document.querySelector("#level-completion");
const completedLevelNumberElement = document.querySelector("#completed-level-number");
const performanceSummaryElement = document.querySelector("#performance-summary");
const performanceEditsElement = document.querySelector("#performance-edits");
const performanceDispatchesElement = document.querySelector("#performance-dispatches");
const performanceStepsElement = document.querySelector("#performance-steps");
const progressSaveStatusElement = document.querySelector("#progress-save-status");
const nextLevelButton = document.querySelector("#next-level-button");
const replayLevelButton = document.querySelector("#replay-level-button");
const completionMenuButton = document.querySelector("#completion-menu-button");
const soundButtons = [
  document.querySelector("#menu-sound-button"),
  document.querySelector("#game-sound-button"),
  document.querySelector("#guide-sound-button"),
  document.querySelector("#level-selection-sound-button"),
].filter(Boolean);
const volumeSliders = [...document.querySelectorAll(".volume-slider")];

const SIZE = 7;
const CARGO_STEP_DURATION = 230;
const CARGO_ATTRACT_DURATION = 185;
const CARGO_REPEL_DURATION = 280;
const LEVEL_COMPLETION_POINTS = 500;
const MOVE_BONUS_BASE = 400;
const MOVE_BONUS_PER_MOVE = 40;
const MOVE_BONUS_MAX = 600;
const TIME_BONUS_MAX = 300;
const EXTRA_MOVE_PENALTY = 25;
const FAILED_DISPATCH_PENALTY = 100;
const LEVEL_PROGRESS_KEY = "refractMagneticRailways.completedLevel";
const BEST_SCORES_KEY = "refractMagneticRailways.bestScores";
const SOUND_SETTINGS_KEY = "refractMagneticRailways.soundSettings";
const TUTORIAL_PROGRESS_KEY = "refractMagneticRailways.tutorialCompleted";
const DEFAULT_SOUND_VOLUME = 0.35;
const POLARITY = { NORTH: "north", SOUTH: "south" };
const CARGO_POLARITY = POLARITY.NORTH;
const POLARITY_LABELS = { north: "North", south: "South" };
const POLARITY_SIGNS = { north: "+", south: "-" };
const START = { row: 3, col: 0 };
const DESTINATION = { row: 3, col: 6 };
const DIRECTIONS = {
  N: { row: -1, col: 0 },
  E: { row: 0, col: 1 },
  S: { row: 1, col: 0 },
  W: { row: 0, col: -1 },
};
const OPPOSITE = { N: "S", E: "W", S: "N", W: "E" };
const REFRACTOR_LABELS = { N: "up", E: "right", S: "down", W: "left" };
const REFRACTOR_ARROWS = { N: "↑", E: "→", S: "↓", W: "←" };
const TILE_TYPES = [
  "horizontal",
  "vertical",
  "curveNE",
  "curveES",
  "curveSW",
  "curveWN",
  "junctionNEW",
  "junctionNES",
  "junctionESW",
  "junctionSWN",
  "cross",
];
const TILE_CONNECTIONS = {
  horizontal: ["W", "E"],
  vertical: ["N", "S"],
  curveNE: ["N", "E"],
  curveES: ["E", "S"],
  curveSW: ["S", "W"],
  curveWN: ["W", "N"],
  junctionNEW: ["N", "E", "W"],
  junctionNES: ["N", "E", "S"],
  junctionESW: ["E", "S", "W"],
  junctionSWN: ["S", "W", "N"],
  cross: ["N", "E", "S", "W"],
};
const TILE_LABELS = {
  horizontal: "horizontal straight",
  vertical: "vertical straight",
  curveNE: "curved north-east",
  curveES: "curved east-south",
  curveSW: "curved south-west",
  curveWN: "curved west-north",
  junctionNEW: "north-east-west junction",
  junctionNES: "north-east-south junction",
  junctionESW: "east-south-west junction",
  junctionSWN: "south-west-north junction",
  cross: "four-way junction",
};

function directionFromTo(fromIndex, toIndex) {
  const rowDifference = Math.floor(toIndex / SIZE) - Math.floor(fromIndex / SIZE);
  const colDifference = (toIndex % SIZE) - (fromIndex % SIZE);
  const direction = Object.entries(DIRECTIONS).find(
    ([, offset]) => offset.row === rowDifference && offset.col === colDifference,
  );
  if (!direction) throw new Error(`Level route contains non-adjacent cells ${fromIndex} and ${toIndex}.`);
  return direction[0];
}

function createLevel(definition) {
  const route = definition.route.map(([row, col]) => indexOf(row, col));
  if (
    !Number.isInteger(definition.timeLimitSeconds) ||
    definition.timeLimitSeconds <= 0 ||
    route[0] !== indexOf(START.row, START.col) ||
    route[route.length - 1] !== indexOf(DESTINATION.row, DESTINATION.col) ||
    new Set(route).size !== route.length
  ) {
    throw new Error(`Level ${definition.number} has an invalid Polar-to-Nova solution path.`);
  }

  const junctionOverrides = new Map(
    (definition.junctions || []).map(([row, col, type]) => [indexOf(row, col), type]),
  );
  const routeTracks = new Map();
  for (let position = 1; position < route.length - 1; position += 1) {
    const index = route[position];
    const requiredPorts = [
      directionFromTo(index, route[position - 1]),
      directionFromTo(index, route[position + 1]),
    ];
    const type = junctionOverrides.get(index) || TILE_TYPES.find((tileType) =>
      requiredPorts.every((port) => TILE_CONNECTIONS[tileType].includes(port)),
    );
    if (!type || !TILE_CONNECTIONS[type]) {
      throw new Error(`Level ${definition.number} has no valid rail for route cell ${index}.`);
    }
    routeTracks.set(index, type);
  }

  const gaps = new Map();
  (definition.gaps || []).forEach(([row, col]) => {
    const index = indexOf(row, col);
    const type = routeTracks.get(index);
    if (!type) throw new Error(`Level ${definition.number} has a gap outside its solution path.`);
    gaps.set(index, type);
  });

  const tracks = new Map([...routeTracks].filter(([index]) => !gaps.has(index)));
  (definition.extras || []).forEach(([row, col, type]) => {
    const index = indexOf(row, col);
    if (route.includes(index) || !TILE_CONNECTIONS[type]) {
      throw new Error(`Level ${definition.number} has an invalid extra rail at cell ${index}.`);
    }
    tracks.set(index, type);
  });

  const polarities = new Map([...tracks.keys()].map((index) => [index, POLARITY.NORTH]));
  (definition.polarities || []).forEach(([row, col, polarity]) => {
    const index = indexOf(row, col);
    if (!tracks.has(index) || !Object.values(POLARITY).includes(polarity)) {
      throw new Error(`Level ${definition.number} has an invalid magnetic rail at cell ${index}.`);
    }
    polarities.set(index, polarity);
  });

  const refractors = new Map();
  (definition.refractors || []).forEach(([row, col, direction]) => {
    const index = indexOf(row, col);
    const position = route.indexOf(index);
    if (
      position < 1 ||
      position >= route.length - 1 ||
      !routeTracks.has(index) ||
      !TILE_CONNECTIONS[routeTracks.get(index)].includes(direction) ||
      directionFromTo(index, route[position + 1]) !== direction
    ) {
      throw new Error(`Level ${definition.number} has an invalid refractor at cell ${index}.`);
    }
    refractors.set(index, direction);
  });

  return {
    title: definition.title,
    difficulty: definition.difficulty,
    summary: definition.summary,
    timeLimitSeconds: definition.timeLimitSeconds,
    gaps,
    tracks,
    polarities,
    refractors,
  };
}

const LEVELS = [
  {
    number: 1,
    title: "THE PRISM PASS",
    difficulty: "EASY",
    summary: "Two missing rails. Find the first bend.",
    timeLimitSeconds: 90,
    route: [[3, 0], [3, 1], [3, 2], [2, 2], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [3, 5], [3, 6]],
    gaps: [[3, 2], [2, 2]],
    extras: [[5, 3, "junctionNEW"]],
  },
  {
    number: 2,
    title: "THE LOWER LOOP",
    difficulty: "EASY",
    summary: "A low route with a pair of tight turns.",
    timeLimitSeconds: 100,
    route: [[3, 0], [3, 1], [3, 2], [4, 2], [5, 2], [5, 3], [5, 4], [4, 4], [3, 4], [3, 5], [3, 6]],
    gaps: [[4, 2], [5, 3]],
    extras: [[1, 3, "junctionNES"]],
  },
  {
    number: 3,
    title: "THE SWITCHBACK",
    difficulty: "NORMAL",
    summary: "Thread the cargo through a northbound switchback.",
    timeLimitSeconds: 110,
    route: [[3, 0], [3, 1], [4, 1], [4, 2], [4, 3], [3, 3], [2, 3], [2, 4], [2, 5], [3, 5], [3, 6]],
    gaps: [[4, 1], [2, 4]],
    junctions: [[4, 3, "junctionSWN"]],
    polarities: [[3, 1, "south"], [4, 2, "south"], [2, 5, "south"]],
  },
  {
    number: 4,
    title: "THE HIGH LINE",
    difficulty: "NORMAL",
    summary: "Three gaps lead across an elevated rail.",
    timeLimitSeconds: 120,
    route: [[3, 0], [3, 1], [2, 1], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [3, 5], [3, 6]],
    gaps: [[2, 1], [1, 3], [2, 5]],
    junctions: [[1, 3, "junctionESW"]],
    extras: [[4, 3, "cross"]],
    refractors: [[1, 1, "E"]],
    polarities: [[3, 1, "south"], [1, 2, "south"], [1, 5, "south"]],
  },
  {
    number: 5,
    title: "THE PRISM FORK",
    difficulty: "MEDIUM",
    summary: "A junction and a refractor steer the cargo.",
    timeLimitSeconds: 135,
    route: [[3, 0], [3, 1], [3, 2], [2, 2], [2, 3], [2, 4], [3, 4], [3, 5], [3, 6]],
    gaps: [[3, 2], [2, 3], [3, 4]],
    junctions: [[2, 3, "junctionNEW"]],
    refractors: [[2, 4, "S"]],
    polarities: [[3, 1, "south"], [2, 2, "south"], [3, 5, "south"]],
  },
  {
    number: 6,
    title: "THE MAGNETIC CUT",
    difficulty: "MEDIUM",
    summary: "Follow the lower rail and turn north.",
    timeLimitSeconds: 145,
    route: [[3, 0], [3, 1], [4, 1], [5, 1], [5, 2], [5, 3], [5, 4], [4, 4], [3, 4], [3, 5], [3, 6]],
    gaps: [[4, 1], [5, 3], [3, 4]],
    junctions: [[5, 3, "junctionNEW"]],
    refractors: [[5, 4, "N"]],
    polarities: [[3, 1, "south"], [5, 2, "south"], [4, 4, "south"]],
  },
  {
    number: 7,
    title: "THE REFRACTOR RISE",
    difficulty: "ADVANCED",
    summary: "Three gaps and a beam-controlled turn.",
    timeLimitSeconds: 160,
    route: [[3, 0], [3, 1], [2, 1], [2, 2], [2, 3], [3, 3], [3, 4], [3, 5], [3, 6]],
    gaps: [[2, 1], [2, 3], [3, 4]],
    junctions: [[2, 2, "junctionNEW"]],
    refractors: [[2, 3, "S"]],
    polarities: [[3, 1, "south"], [2, 2, "south"], [3, 5, "south"]],
  },
  {
    number: 8,
    title: "THE TWIN BENDS",
    difficulty: "ADVANCED",
    summary: "Two refractors guide a winding route.",
    timeLimitSeconds: 170,
    route: [[3, 0], [3, 1], [4, 1], [4, 2], [4, 3], [3, 3], [2, 3], [2, 4], [2, 5], [3, 5], [3, 6]],
    gaps: [[4, 1], [4, 3], [2, 4]],
    junctions: [[4, 2, "junctionESW"]],
    refractors: [[2, 3, "E"], [2, 5, "S"]],
    polarities: [[3, 1, "south"], [4, 2, "south"], [3, 5, "south"]],
  },
  {
    number: 9,
    title: "THE FOUR-WAY FIELD",
    difficulty: "EXPERT",
    summary: "A junction, magnetic rails, and a refractor.",
    timeLimitSeconds: 190,
    route: [[3, 0], [3, 1], [2, 1], [2, 2], [1, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 5], [3, 6]],
    gaps: [[2, 1], [1, 3], [2, 5]],
    junctions: [[2, 2, "junctionSWN"]],
    refractors: [[2, 4, "E"]],
    polarities: [[3, 1, "south"], [2, 2, "south"], [1, 4, "south"], [3, 5, "south"]],
  },
  {
    number: 10,
    title: "THE NOVA GAUNTLET",
    difficulty: "EXPERT",
    summary: "Four gaps, a cross-rail, and a final refraction.",
    timeLimitSeconds: 210,
    route: [[3, 0], [3, 1], [3, 2], [4, 2], [5, 2], [5, 3], [5, 4], [5, 5], [4, 5], [3, 5], [3, 6]],
    gaps: [[3, 2], [4, 2], [5, 4], [3, 5]],
    junctions: [[5, 3, "junctionNEW"], [5, 4, "cross"]],
    refractors: [[5, 5, "N"], [3, 5, "E"]],
    polarities: [[3, 1, "south"], [5, 2, "south"], [4, 5, "south"]],
  },
].map(createLevel);
let progressStorageWarning = null;
let scoreStorageWarning = null;

function readCompletedLevel() {
  try {
    const savedProgress = window.localStorage.getItem(LEVEL_PROGRESS_KEY);
    if (savedProgress === null) return 0;

    const completedLevel = Number(savedProgress);
    if (!Number.isInteger(completedLevel) || completedLevel < 0) {
      progressStorageWarning = "Saved level progress was invalid. Starting from Level 1.";
      console.warn(progressStorageWarning);
      return 0;
    }

    return Math.min(completedLevel, LEVELS.length);
  } catch (error) {
    progressStorageWarning = "Could not read saved progress in this browser.";
    console.error("Could not read Refract Magnetic Railways progress.", error);
    return 0;
  }
}

function readBestScores() {
  try {
    const savedScores = window.localStorage.getItem(BEST_SCORES_KEY);
    if (savedScores === null) return {};

    const parsedScores = JSON.parse(savedScores);
    if (!parsedScores || typeof parsedScores !== "object" || Array.isArray(parsedScores)) {
      scoreStorageWarning = "Saved best scores were invalid and have been ignored.";
      console.warn(scoreStorageWarning);
      return {};
    }

    const scores = {};
    Object.entries(parsedScores).forEach(([level, score]) => {
      const levelNumber = Number(level);
      if (
        Number.isInteger(levelNumber) &&
        levelNumber >= 1 &&
        levelNumber <= LEVELS.length &&
        Number.isSafeInteger(score) &&
        score >= 0
      ) {
        scores[levelNumber] = score;
      } else {
        scoreStorageWarning = "Some saved best scores were invalid and have been ignored.";
      }
    });
    if (scoreStorageWarning) console.warn(scoreStorageWarning);
    return scores;
  } catch (error) {
    scoreStorageWarning = "Could not read saved best scores in this browser.";
    console.error("Could not read Refract Magnetic Railways best scores.", error);
    return {};
  }
}

function readSoundSettings() {
  try {
    const savedSettings = window.localStorage.getItem(SOUND_SETTINGS_KEY);
    if (savedSettings === null) {
      return { enabled: false, volume: DEFAULT_SOUND_VOLUME };
    }

    const parsedSettings = JSON.parse(savedSettings);
    if (!parsedSettings || typeof parsedSettings !== "object" || Array.isArray(parsedSettings)) {
      console.warn("Saved sound settings were invalid. Using default audio preferences.");
      return { enabled: false, volume: DEFAULT_SOUND_VOLUME };
    }

    const enabled = typeof parsedSettings.enabled === "boolean" ? parsedSettings.enabled : false;
    const volume = Number.isFinite(parsedSettings.volume)
      ? Math.min(1, Math.max(0, parsedSettings.volume))
      : DEFAULT_SOUND_VOLUME;
    return { enabled, volume };
  } catch (error) {
    console.error("Could not read Refract Magnetic Railways sound settings.", error);
    return { enabled: false, volume: DEFAULT_SOUND_VOLUME };
  }
}

function readTutorialCompletion() {
  try {
    const savedCompletion = window.localStorage.getItem(TUTORIAL_PROGRESS_KEY);
    if (savedCompletion === null || savedCompletion === "false") return false;
    if (savedCompletion === "true") return true;
    console.warn("Saved tutorial progress was invalid. The tutorial will be shown as incomplete.");
    return false;
  } catch (error) {
    console.error("Could not read Refract Magnetic Railways tutorial progress.", error);
    return false;
  }
}

let highestCompletedLevel = readCompletedLevel();
let bestScores = readBestScores();
const savedSoundSettings = readSoundSettings();
let tutorialCompleted = readTutorialCompletion();
let currentLevelIndex = Math.min(highestCompletedLevel, LEVELS.length - 1);
let tracks = new Map(LEVELS[currentLevelIndex].tracks);
let polarities = new Map(LEVELS[currentLevelIndex].polarities);
let refractors = new Map(LEVELS[currentLevelIndex].refractors);
let cargoIndex = indexOf(START.row, START.col);
let selectedIndex = null;
let isDispatching = false;
let levelCompleted = false;
let levelFailed = false;
let dispatchGeneration = 0;
let levelStats = {
  trackEdits: 0,
  dispatchAttempts: 0,
  failedDispatches: 0,
  cargoSteps: 0,
};
let polarityMode = false;
let selectedPolarity = POLARITY.NORTH;
let cargoStepDuration = CARGO_STEP_DURATION;
let refractorMode = false;
let refractorDirection = "E";
let soundEnabled = savedSoundSettings.enabled;
let soundVolume = savedSoundSettings.volume;
let soundContext;
let masterGain;
let backgroundMusicTimer = null;
let backgroundMusicScene = null;
let backgroundMusicGeneration = 0;
let backgroundMusicOscillators = new Set();
let audioUnavailableWarningLogged = false;
let lastButtonSoundAt = 0;
let levelSelectionReturnToGame = false;
let currentTutorialStep = 0;
let gamePaused = false;
let activeDispatchDelay = null;
let pausedBoardAnimations = [];
const screenEntryListeners = new WeakMap();
let levelStartedAt = Date.now();
let completedLevelScore = null;
let gameHasStarted = false;
let scoreClockPausedAt = null;

function calculateScoreBreakdown(finishedAt = Date.now()) {
  const activeLevel = LEVELS[currentLevelIndex];
  const scoreTime = scoreClockPausedAt === null
    ? finishedAt
    : Math.min(finishedAt, scoreClockPausedAt);
  const elapsedSeconds = Math.max(0, Math.floor((scoreTime - levelStartedAt) / 1000));
  const parMoves = activeLevel.gaps.size;
  const scoredMoves = levelCompleted
    ? levelStats.trackEdits
    : Math.max(levelStats.trackEdits, parMoves);
  const moveBonus = Math.max(
    0,
    Math.min(
      MOVE_BONUS_MAX,
      MOVE_BONUS_BASE + (parMoves - scoredMoves) * MOVE_BONUS_PER_MOVE,
    ),
  );
  const unnecessaryMoves = Math.max(0, levelStats.trackEdits - parMoves);
  const remainingSeconds = Math.max(0, activeLevel.timeLimitSeconds - elapsedSeconds);
  const timeBonus = Math.round(TIME_BONUS_MAX * remainingSeconds / activeLevel.timeLimitSeconds);
  const movePenalty = unnecessaryMoves * EXTRA_MOVE_PENALTY;
  const failurePenalty = levelStats.failedDispatches * FAILED_DISPATCH_PENALTY;
  const penalties = movePenalty + failurePenalty;

  return {
    total: Math.max(0, LEVEL_COMPLETION_POINTS + moveBonus + timeBonus - penalties),
    completionPoints: LEVEL_COMPLETION_POINTS,
    moveBonus,
    timeBonus,
    movePenalty,
    failurePenalty,
    penalties,
    elapsedSeconds,
    remainingSeconds,
  };
}

function pauseScoreClock() {
  if (!gameHasStarted || levelCompleted || levelFailed || scoreClockPausedAt !== null) return;
  scoreClockPausedAt = Date.now();
}

function resumeScoreClock() {
  if (scoreClockPausedAt === null || levelCompleted || levelFailed) return;
  levelStartedAt += Date.now() - scoreClockPausedAt;
  scoreClockPausedAt = null;
}

function syncGameplayControls() {
  const blocked = gamePaused || levelCompleted || levelFailed;
  const routeLocked = blocked || isDispatching;
  gameLevelsButton.disabled = routeLocked;
  mainMenuButton.disabled = routeLocked;
  dispatchButton.disabled = routeLocked;
  resetButton.disabled = routeLocked;
  pauseGameButton.disabled = blocked;
  boardElement.querySelectorAll(".cell:not(.station-cell)").forEach((cell) => {
    cell.disabled = routeLocked;
  });
  syncPolarityControl();
  syncRefractorControls();
}

function pauseDispatchDelay() {
  if (!activeDispatchDelay || activeDispatchDelay.timeoutId === null) return;
  window.clearTimeout(activeDispatchDelay.timeoutId);
  activeDispatchDelay.remaining = Math.max(
    0,
    activeDispatchDelay.remaining - (performance.now() - activeDispatchDelay.startedAt),
  );
  activeDispatchDelay.timeoutId = null;
}

function resumeDispatchDelay() {
  const delay = activeDispatchDelay;
  if (!delay || delay.timeoutId !== null || gamePaused) return;
  delay.startedAt = performance.now();
  delay.timeoutId = window.setTimeout(() => {
    if (activeDispatchDelay !== delay) return;
    activeDispatchDelay = null;
    delay.resolve();
  }, delay.remaining);
}

function cancelDispatchDelay() {
  const delay = activeDispatchDelay;
  if (!delay) return;
  if (delay.timeoutId !== null) window.clearTimeout(delay.timeoutId);
  activeDispatchDelay = null;
  delay.resolve();
}

function pauseBoardAnimations() {
  pausedBoardAnimations = boardElement
    .getAnimations({ subtree: true })
    .filter((animation) => animation.playState === "running");
  pausedBoardAnimations.forEach((animation) => animation.pause());
}

function resumeBoardAnimations() {
  pausedBoardAnimations.forEach((animation) => {
    if (animation.playState === "paused") animation.play();
  });
  pausedBoardAnimations = [];
}

function cancelPausedBoardAnimations() {
  pausedBoardAnimations.forEach((animation) => animation.cancel());
  pausedBoardAnimations = [];
}

function pauseGame() {
  if (gamePaused || levelCompleted || levelFailed || gameShell.hidden) return;
  gamePaused = true;
  pauseScoreClock();
  updateScoreHud();
  pauseDispatchDelay();
  pauseBoardAnimations();
  pauseOverlay.hidden = false;
  syncGameplayControls();
  pauseGameButton.setAttribute("aria-pressed", "true");
  stopBackgroundMusic();
  document.querySelector("#resume-game-button").focus({ preventScroll: true });
}

function resumeGame() {
  if (!gamePaused || levelCompleted || levelFailed) return;
  restartConfirmationOverlay.hidden = true;
  pauseOverlayButtons.forEach((button) => {
    button.disabled = false;
  });
  pauseOverlay.hidden = true;
  gamePaused = false;
  resumeScoreClock();
  resumeBoardAnimations();
  syncGameplayControls();
  pauseGameButton.setAttribute("aria-pressed", "false");
  resumeDispatchDelay();
  updateScoreHud();
  pauseGameButton.focus({ preventScroll: true });
  syncBackgroundMusic();
}

function showRestartConfirmation() {
  if (!gamePaused || levelCompleted || levelFailed) return;
  pauseOverlayButtons.forEach((button) => {
    button.disabled = true;
  });
  restartConfirmationOverlay.hidden = false;
  cancelRestartButton.focus({ preventScroll: true });
}

function cancelRestartConfirmation() {
  if (restartConfirmationOverlay.hidden) return;
  restartConfirmationOverlay.hidden = true;
  pauseOverlayButtons.forEach((button) => {
    button.disabled = false;
  });
  restartPausedLevelButton.focus({ preventScroll: true });
}

function confirmRestartLevel() {
  if (!gamePaused || levelCompleted || levelFailed) return;
  prepareLevelState();
  renderBoard();
  setStatus(`Level ${currentLevelIndex + 1} restarted. Reconnect the highlighted gaps.`, "neutral");
  document.querySelector("#game-title").focus({ preventScroll: true });
}

function handleTimeUp() {
  if (levelCompleted || levelFailed) return;
  levelFailed = true;
  scoreClockPausedAt = Date.now();
  dispatchGeneration += 1;
  cancelDispatchDelay();
  cancelPausedBoardAnimations();
  gamePaused = false;
  isDispatching = false;
  clearMagneticEffects();
  clearRefractionEffects();
  pauseOverlay.hidden = true;
  restartConfirmationOverlay.hidden = true;
  timeUpOverlay.hidden = false;
  syncGameplayControls();
  setStatus("Time is up. Retry this level to reset the countdown.", "error");
  playFailureSound(true);
  updateScoreHud();
  document.querySelector("#retry-time-up-button").focus({ preventScroll: true });
}

function retryTimedOutLevel() {
  if (!levelFailed) return;
  prepareLevelState();
  renderBoard();
  setStatus(`Level ${currentLevelIndex + 1} restarted. Reconnect the highlighted gaps.`, "neutral");
  document.querySelector("#game-title").focus({ preventScroll: true });
}

function formatScore(score) {
  return score.toLocaleString();
}

function formatElapsedTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function updateScoreHud(now = Date.now()) {
  const breakdown = calculateScoreBreakdown(now);
  const activeLevel = LEVELS[currentLevelIndex];
  const score = completedLevelScore === null ? breakdown.total : completedLevelScore;
  currentScoreElement.textContent = formatScore(score);
  const hasBestScore = Object.prototype.hasOwnProperty.call(bestScores, currentLevelIndex + 1);
  currentBestScoreElement.textContent = hasBestScore
    ? formatScore(bestScores[currentLevelIndex + 1])
    : "—";
  levelTimerElement.textContent = formatElapsedTime(breakdown.remainingSeconds);
  levelTimeLimitElement.textContent = `LIMIT ${formatElapsedTime(activeLevel.timeLimitSeconds)}`;
  timerCardElement.classList.toggle("timer-warning", breakdown.remainingSeconds <= 30);
  timerCardElement.classList.toggle("timer-critical", breakdown.remainingSeconds <= 10);
  timerCardElement.setAttribute(
    "aria-label",
    `${formatElapsedTime(breakdown.remainingSeconds)} remaining of ${formatElapsedTime(activeLevel.timeLimitSeconds)}.`,
  );
  scoreDisplayLabelElement.textContent = completedLevelScore === null ? "PROJECTED SCORE" : "FINAL SCORE";
}

function tickLevelTimer() {
  if (!gameHasStarted || gameShell.hidden || scoreClockPausedAt !== null) return;
  updateScoreHud();
  const breakdown = calculateScoreBreakdown();
  if (
    gameHasStarted &&
    !levelCompleted &&
    !levelFailed &&
    scoreClockPausedAt === null &&
    breakdown.remainingSeconds === 0
  ) {
    handleTimeUp();
  }
}

function saveBestScore(levelNumber, score) {
  const hasPreviousBest = Object.prototype.hasOwnProperty.call(bestScores, levelNumber);
  const previousBest = hasPreviousBest ? bestScores[levelNumber] : null;
  if (hasPreviousBest && score <= previousBest) {
    return { saved: true, isRecord: false, bestScore: previousBest };
  }

  bestScores[levelNumber] = score;
  try {
    window.localStorage.setItem(BEST_SCORES_KEY, JSON.stringify(bestScores));
    return { saved: true, isRecord: true, bestScore: score };
  } catch (error) {
    console.error("Could not save Refract Magnetic Railways best score.", error);
    return { saved: false, isRecord: true, bestScore: score };
  }
}

function ensureSoundContext() {
  if (!soundEnabled) return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    if (!audioUnavailableWarningLogged) {
      console.error("Web Audio is not available; Refract Magnetic Railways audio is disabled.");
      audioUnavailableWarningLogged = true;
    }
    return null;
  }

  if (!soundContext) {
    soundContext = new AudioContextClass();
    masterGain = soundContext.createGain();
    masterGain.gain.value = soundVolume;
    masterGain.connect(soundContext.destination);
  }
  if (soundContext.state === "suspended") {
    void soundContext.resume().catch((error) => {
      console.error("Could not resume Refract Magnetic Railways audio.", error);
    });
  }
  masterGain.gain.setTargetAtTime(soundVolume, soundContext.currentTime, 0.04);
  return soundContext;
}

function scheduleTone(frequency, duration, waveform, peakGain, startOffset = 0, isMusic = false) {
  const context = ensureSoundContext();
  if (!context || !masterGain) return;

  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  const start = context.currentTime + startOffset;
  const musicVoice = { oscillator, envelope };

  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency, start);
  envelope.gain.setValueAtTime(0.0001, start);
  envelope.gain.exponentialRampToValueAtTime(peakGain, start + 0.02);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(envelope);
  envelope.connect(masterGain);
  if (isMusic) {
    backgroundMusicOscillators.add(musicVoice);
    oscillator.addEventListener("ended", () => backgroundMusicOscillators.delete(musicVoice), { once: true });
  }
  oscillator.start(start);
  oscillator.stop(start + duration);
}

function playTone(frequency, duration = 0.12, waveform = "sine", peakGain = 0.045, startOffset = 0) {
  if (!soundEnabled || soundVolume === 0) return;
  scheduleTone(frequency, duration, waveform, peakGain, startOffset);
}

function playBackgroundPhrase(scene) {
  const menuNotes = [523.25, 659.25, 783.99, 659.25, 587.33, 392];
  const gameNotes = [261.63, 329.63, 392, 329.63, 293.66];
  const notes = scene === "menu" ? menuNotes : gameNotes;
  const spacing = scene === "menu" ? 0.52 : 0.55;

  notes.forEach((frequency, index) => {
    scheduleTone(frequency, 0.64, "sine", 0.012, index * spacing, true);
  });
}

function stopBackgroundMusic() {
  backgroundMusicGeneration += 1;
  if (backgroundMusicTimer !== null) {
    window.clearInterval(backgroundMusicTimer);
    backgroundMusicTimer = null;
  }
  backgroundMusicScene = null;

  if (!soundContext) return;
  const now = soundContext.currentTime;
  backgroundMusicOscillators.forEach(({ oscillator, envelope }) => {
    envelope.gain.cancelScheduledValues(now);
    envelope.gain.setTargetAtTime(0.0001, now, 0.025);
    oscillator.stop(now + 0.12);
  });
  backgroundMusicOscillators.clear();
}

function syncBackgroundMusic() {
  if (!soundEnabled || soundVolume === 0 || gamePaused) {
    stopBackgroundMusic();
    return;
  }

  const context = ensureSoundContext();
  if (!context) return;
  const scene = gameShell.hidden ? "menu" : "game";
  if (backgroundMusicScene === scene && backgroundMusicTimer !== null) return;

  stopBackgroundMusic();
  backgroundMusicScene = scene;
  playBackgroundPhrase(scene);
  const generation = backgroundMusicGeneration;
  const phraseDuration = scene === "menu" ? 3500 : 3300;
  backgroundMusicTimer = window.setInterval(() => {
    if (generation !== backgroundMusicGeneration) return;
    if (
      !soundEnabled ||
      soundVolume === 0 ||
      gamePaused ||
      (gameShell.hidden ? "menu" : "game") !== scene
    ) {
      stopBackgroundMusic();
      return;
    }
    playBackgroundPhrase(scene);
  }, phraseDuration);
}

function saveSoundSettings() {
  try {
    window.localStorage.setItem(
      SOUND_SETTINGS_KEY,
      JSON.stringify({ enabled: soundEnabled, volume: soundVolume }),
    );
  } catch (error) {
    console.error("Could not save Refract Magnetic Railways sound settings.", error);
  }
}

function syncSoundButtons() {
  soundButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(soundEnabled));
    button.setAttribute("aria-label", soundEnabled ? "Turn sound off" : "Turn sound on");
    button.querySelector(".sound-state").textContent = soundEnabled ? "ON" : "OFF";
  });
  volumeSliders.forEach((slider) => {
    slider.value = String(Math.round(soundVolume * 100));
    const output = slider.closest(".volume-control")?.querySelector(".volume-value");
    if (output) output.value = `${Math.round(soundVolume * 100)}%`;
  });
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  syncSoundButtons();
  saveSoundSettings();
  if (soundEnabled) {
    ensureSoundContext();
    playTone(660, 0.14, "sine", 0.035);
    syncBackgroundMusic();
    return;
  }

  stopBackgroundMusic();
  if (masterGain && soundContext) {
    masterGain.gain.setTargetAtTime(0, soundContext.currentTime, 0.035);
  }
}

function updateSoundVolume(event, persist = false) {
  const value = Number(event.currentTarget.value);
  if (!Number.isFinite(value)) return;
  soundVolume = Math.min(1, Math.max(0, value / 100));
  syncSoundButtons();
  if (masterGain && soundContext) {
    masterGain.gain.setTargetAtTime(
      soundEnabled ? soundVolume : 0,
      soundContext.currentTime,
      0.04,
    );
  }
  if (soundEnabled) {
    if (soundVolume === 0) stopBackgroundMusic();
    else syncBackgroundMusic();
  }
  if (persist) saveSoundSettings();
}

function playButtonSound(event) {
  const target = event.target;
  const button = target instanceof Element ? target.closest("button") : null;
  if (
    !soundEnabled ||
    soundVolume === 0 ||
    !button ||
    button.disabled ||
    button.classList.contains("sound-toggle") ||
    button.classList.contains("cell")
  ) {
    return;
  }

  const now = performance.now() / 1000;
  if (now - lastButtonSoundAt < 0.045) return;
  lastButtonSoundAt = now;
  playTone(880, 0.045, "triangle", 0.014);
}

function playCargoDepartureSound() {
  playTone(392, 0.2, "triangle", 0.038);
  playTone(587.33, 0.24, "sine", 0.022, 0.06);
}

function playMagneticSound(polarity) {
  const attracted = polarity !== CARGO_POLARITY;
  playTone(attracted ? 659.25 : 293.66, 0.11, attracted ? "sine" : "triangle", 0.026);
}

function playDeliverySound() {
  playTone(523.25, 0.27, "triangle", 0.035);
  playTone(659.25, 0.3, "triangle", 0.035, 0.11);
  playTone(783.99, 0.42, "sine", 0.04, 0.23);
}

function playFailureSound(isTimeout = false) {
  const notes = isTimeout ? [440, 349.23, 261.63] : [349.23, 261.63];
  notes.forEach((frequency, index) => {
    playTone(frequency, 0.3, "triangle", 0.03, index * 0.16);
  });
}

function startGame() {
  const returningFromCompletion = levelCompleted;
  const restartingAfterTimeout = levelFailed;
  if (levelCompleted) {
    currentLevelIndex = Math.min(highestCompletedLevel, LEVELS.length - 1);
    prepareLevelState();
  } else if (levelFailed) {
    prepareLevelState();
  } else if (!gameHasStarted) {
    levelStartedAt = Date.now();
    gameHasStarted = true;
  } else {
    resumeScoreClock();
  }
  completionPanel.hidden = true;
  pauseOverlay.hidden = true;
  restartConfirmationOverlay.hidden = true;
  timeUpOverlay.hidden = true;
  mainMenu.hidden = true;
  instructionsScreen.hidden = true;
  levelSelectionScreen.hidden = true;
  gameShell.hidden = false;
  levelSelectionReturnToGame = false;
  renderBoard();
  animateScreenEntry(gameShell);
  const storageWarnings = [progressStorageWarning, scoreStorageWarning].filter(Boolean);
  if (storageWarnings.length > 0) {
    setStatus(storageWarnings.join(" "), "error");
    progressStorageWarning = null;
    scoreStorageWarning = null;
  } else if (returningFromCompletion || restartingAfterTimeout || currentLevelIndex > 0) {
    setStatus(`Level ${currentLevelIndex + 1}: ${LEVELS[currentLevelIndex].title}. Connect Polar to Nova.`, "neutral");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector("#game-title").focus({ preventScroll: true });
}

function showMainMenu() {
  if (isDispatching && !gamePaused) return;
  if (gamePaused) cancelPausedGame();
  pauseScoreClock();
  completionPanel.hidden = true;
  pauseOverlay.hidden = true;
  restartConfirmationOverlay.hidden = true;
  timeUpOverlay.hidden = true;
  gameShell.hidden = true;
  instructionsScreen.hidden = true;
  levelSelectionScreen.hidden = true;
  mainMenu.hidden = false;
  levelSelectionReturnToGame = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector("#play-button").focus({ preventScroll: true });
}

function syncTutorialMenuButton() {
  instructionsButtonLabel.textContent = tutorialCompleted ? "REPLAY TUTORIAL" : "HOW TO PLAY";
  instructionsButton.setAttribute(
    "aria-label",
    tutorialCompleted ? "Replay the interactive tutorial" : "Open the interactive tutorial",
  );
}

function renderTutorialStep(stepIndex) {
  currentTutorialStep = Math.max(0, Math.min(stepIndex, tutorialStepCards.length - 1));
  const currentCard = tutorialStepCards[currentTutorialStep];
  const stepNumber = currentTutorialStep + 1;
  const totalSteps = tutorialStepCards.length;
  const title = currentCard.querySelector("h3").textContent;

  tutorialStepCards.forEach((card, index) => {
    const isCurrent = index === currentTutorialStep;
    card.hidden = !isCurrent;
    if (isCurrent) {
      card.setAttribute("aria-current", "step");
    } else {
      card.removeAttribute("aria-current");
    }
  });
  tutorialStepCount.textContent =
    `STEP ${String(stepNumber).padStart(2, "0")} OF ${String(totalSteps).padStart(2, "0")}`;
  tutorialStepTitle.textContent = title.toUpperCase();
  tutorialProgress.setAttribute("aria-valuenow", String(stepNumber));
  tutorialProgressFill.style.width = `${(stepNumber / totalSteps) * 100}%`;
  tutorialControlTitle.textContent = currentCard.dataset.controlTitle;
  tutorialControlHint.textContent = currentCard.dataset.controlHint;
  tutorialControlSpotlight.classList.remove("spotlight-pulse");
  void tutorialControlSpotlight.offsetWidth;
  tutorialControlSpotlight.classList.add("spotlight-pulse");
  tutorialPreviousButton.disabled = currentTutorialStep === 0;
  tutorialNextButton.hidden = currentTutorialStep === totalSteps - 1;
  tutorialFinishButton.hidden = currentTutorialStep !== totalSteps - 1;
}

function saveTutorialCompletion() {
  tutorialCompleted = true;
  syncTutorialMenuButton();
  try {
    window.localStorage.setItem(TUTORIAL_PROGRESS_KEY, "true");
    return true;
  } catch (error) {
    console.error("Could not save Refract Magnetic Railways tutorial progress.", error);
    return false;
  }
}

function finishTutorial() {
  saveTutorialCompletion();
  startGame();
}

function skipTutorial() {
  saveTutorialCompletion();
  startGame();
}

function showInstructions() {
  mainMenu.hidden = true;
  gameShell.hidden = true;
  pauseOverlay.hidden = true;
  timeUpOverlay.hidden = true;
  levelSelectionScreen.hidden = true;
  renderTutorialStep(0);
  instructionsScreen.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector("#guide-title").focus({ preventScroll: true });
}

function renderLevelSelection() {
  const unlockedCount = Math.min(highestCompletedLevel + 1, LEVELS.length);
  menuLevelProgress.textContent = `${unlockedCount} / ${LEVELS.length} OPEN`;
  levelProgressLabel.textContent = `${unlockedCount} OF ${LEVELS.length} ROUTES AVAILABLE`;
  levelGrid.replaceChildren();

  LEVELS.forEach((level, index) => {
    const unlocked = index <= highestCompletedLevel;
    const completed = index < highestCompletedLevel;
    const bestScore = bestScores[index + 1];
    const hasBestScore = Object.prototype.hasOwnProperty.call(bestScores, index + 1);
    const levelNumber = String(index + 1).padStart(2, "0");
    const card = document.createElement("button");
    card.type = "button";
    card.className = `level-card ${unlocked ? "unlocked" : "locked"}${completed ? " completed" : ""}`;
    card.disabled = !unlocked;
    card.setAttribute(
      "aria-label",
      `Level ${index + 1}, ${level.title}, ${level.difficulty}. ${completed ? "Completed." : unlocked ? "Available to play." : "Locked. Complete the previous level to unlock."}`,
    );
    card.setAttribute("aria-current", index === currentLevelIndex ? "true" : "false");
    card.style.setProperty("--card-index", String(index));
    card.innerHTML = `
      <span class="level-card-topline">
        <span class="level-card-route">ROUTE ${levelNumber}</span>
        <span class="level-card-state">${completed ? "✓ COMPLETED" : unlocked ? "● AVAILABLE" : "● LOCKED"}</span>
      </span>
      <span class="level-card-number" aria-hidden="true">${levelNumber}</span>
      <span class="level-card-title">${level.title}</span>
      <span class="level-card-summary">${level.summary}</span>
      <span class="level-card-limit">TIME LIMIT · ${formatElapsedTime(level.timeLimitSeconds)}</span>
      <span class="level-card-best">${hasBestScore ? `BEST ${formatScore(bestScore)} PTS` : "BEST SCORE —"}</span>
      <span class="level-card-bottom">
        <span class="level-card-difficulty difficulty-${level.difficulty.toLowerCase()}">${level.difficulty}</span>
        <span class="level-card-arrow" aria-hidden="true">${unlocked ? "↗" : "🔒"}</span>
      </span>`;
    if (unlocked) card.addEventListener("click", () => startSelectedLevel(index));
    levelGrid.append(card);
  });
}

function showLevelSelection(source = "menu") {
  if (isDispatching || gamePaused) return;
  levelSelectionReturnToGame = source === "game";
  if (levelSelectionReturnToGame) pauseScoreClock();
  mainMenu.hidden = true;
  instructionsScreen.hidden = true;
  gameShell.hidden = true;
  levelSelectionScreen.hidden = false;
  renderLevelSelection();
  levelSelectBackButton.innerHTML = levelSelectionReturnToGame
    ? '<span aria-hidden="true">←</span> BACK TO GAME'
    : '<span aria-hidden="true">←</span> BACK TO MAIN MENU';
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector("#level-selection-title").focus({ preventScroll: true });
}

function leaveLevelSelection() {
  if (levelSelectionReturnToGame) {
    resumeScoreClock();
    levelSelectionScreen.hidden = true;
    gameShell.hidden = false;
    renderBoard();
    animateScreenEntry(gameShell);
    document.querySelector("#game-title").focus({ preventScroll: true });
    levelSelectionReturnToGame = false;
    return;
  }
  showMainMenu();
}

function startSelectedLevel(levelIndex) {
  if (levelIndex < 0 || levelIndex >= LEVELS.length || levelIndex > highestCompletedLevel) return;
  currentLevelIndex = levelIndex;
  prepareLevelState();
  completionPanel.hidden = true;
  pauseOverlay.hidden = true;
  timeUpOverlay.hidden = true;
  mainMenu.hidden = true;
  instructionsScreen.hidden = true;
  levelSelectionScreen.hidden = true;
  gameShell.hidden = false;
  levelSelectionReturnToGame = false;
  renderBoard();
  animateScreenEntry(gameShell);
  setStatus(`Level ${currentLevelIndex + 1}: ${LEVELS[currentLevelIndex].title}. Connect Polar to Nova.`, "neutral");
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector("#game-title").focus({ preventScroll: true });
}

function indexOf(row, col) {
  return row * SIZE + col;
}

function animateScreenEntry(screen) {
  screen.classList.remove("screen-enter");
  const previousListener = screenEntryListeners.get(screen);
  if (previousListener) screen.removeEventListener("animationend", previousListener);
  const finishAnimation = (event) => {
    if (event.target !== screen || event.animationName !== "screen-enter") return;
    screen.classList.remove("screen-enter");
    screen.removeEventListener("animationend", finishAnimation);
    screenEntryListeners.delete(screen);
  };
  screenEntryListeners.set(screen, finishAnimation);
  screen.addEventListener("animationend", finishAnimation);
  void screen.offsetWidth;
  screen.classList.add("screen-enter");
}

function svgFor(type, polarity, refractorDirection, connectionStates) {
  const points = {
    N: "35 0",
    E: "70 35",
    S: "35 70",
    W: "0 35",
  };
  const paths = TILE_CONNECTIONS[type]
    .map((direction) => `M 35 35 L ${points[direction]}`)
    .join(" ");
  const connectionMarkers = TILE_CONNECTIONS[type]
    .map((direction) => {
      const point = {
        N: { x: 35, y: 5 },
        E: { x: 65, y: 35 },
        S: { x: 35, y: 65 },
        W: { x: 5, y: 35 },
      }[direction];
      const markerClass = connectionStates.connected.has(direction) ? "linked" : "open";
      return `<circle class="connection-marker ${markerClass}" cx="${point.x}" cy="${point.y}" r="4.5"></circle>`;
    })
    .join("");
  const magnetMarkup = polarity
    ? `<span class="magnet-core" aria-hidden="true"></span><span class="polarity-mark" aria-hidden="true">${polarity === POLARITY.SOUTH ? "S-" : "N+"}</span>`
    : "";

  return `<svg class="rail-svg" viewBox="0 0 70 70" aria-hidden="true">
    <path class="rail-shadow" d="${paths}"></path>
    <path class="rail-metal" d="${paths}"></path>
    <path class="rail-glint" d="${paths}"></path>
    ${connectionMarkers}
  </svg>${magnetMarkup}${refractorDirection ? `<span class="refractor-mark" aria-hidden="true">${REFRACTOR_ARROWS[refractorDirection]}</span>` : ""}`;
}

function stationMarkup(isDestination) {
  if (isDestination) {
    return '<span class="station destination"><span class="station-symbol" aria-hidden="true">⌖</span><span class="station-tag">NOVA</span></span>';
  }
  return '<span class="station start"><span class="station-symbol" aria-hidden="true">⌂</span><span class="station-tag">POLAR</span></span>';
}

function renderBoard(animatedTile = null) {
  const connectionAnalysis = analyzeRailwayConnections();
  const routeCells = new Set(connectionAnalysis.route.path);
  const activeLevel = LEVELS[currentLevelIndex];
  const formattedLevelNumber = String(currentLevelIndex + 1).padStart(2, "0");
  const cells = document.createDocumentFragment();

  for (let row = 0; row < SIZE; row += 1) {
    for (let col = 0; col < SIZE; col += 1) {
      const index = indexOf(row, col);
      const isStart = row === START.row && col === START.col;
      const isDestination = row === DESTINATION.row && col === DESTINATION.col;
      const type = tracks.get(index);
      const polarity = polarities.get(index);
      const refractor = refractors.get(index);
      const connectionStates = connectionAnalysis.ports.get(index);
      const cell = document.createElement("button");

      cell.type = "button";
      cell.className = "cell";
      cell.setAttribute("role", "gridcell");
      cell.dataset.index = String(index);
      if (animatedTile?.index === index) {
        cell.classList.add(`track-${animatedTile.effect}`);
      }
      cell.setAttribute("aria-selected", String(index === selectedIndex));
      cell.classList.toggle("selected", index === selectedIndex);

      if (isStart || isDestination) {
        cell.classList.add("station-cell");
        cell.innerHTML = stationMarkup(isDestination);
        cell.setAttribute(
          "aria-label",
          isStart ? "Polar Station, cargo departure" : "Nova Station, cargo destination",
        );
        cell.disabled = true;
      } else {
        const tileName = type ? TILE_LABELS[type] : "empty";
        const magneticBehavior = polarity
          ? `${POLARITY_LABELS[polarity]} (${POLARITY_SIGNS[polarity]}) pole, ${polarity === CARGO_POLARITY ? "repels" : "attracts"} North cargo`
          : "";
        const refractorLabel = refractor
          ? `, refractor points ${REFRACTOR_LABELS[refractor]}`
          : "";
        const connectionLabel = type
          ? `, ${connectionAnalysis.reachable.has(index) ? "connected to" : "disconnected from"} Polar's network, ${connectionStates.open.size} open rail ends`
          : "";
        const tileAction = refractorMode
          ? "set or remove its refractor"
          : polarityMode
            ? polarity ? "apply the selected pole to this magnetic rail" : "choose a magnetic rail before changing polarity"
            : type ? "rotate it" : "place it";
        cell.setAttribute(
          "aria-label",
          `Row ${row + 1}, column ${col + 1}: ${tileName} rail${magneticBehavior ? `, ${magneticBehavior}` : ""}${connectionLabel}${refractorLabel}. Click or tap to ${tileAction}.`,
        );
        cell.classList.toggle("empty", !type);
        cell.classList.toggle("route-gap", activeLevel.gaps.has(index) && !type);
        cell.disabled = gamePaused || isDispatching || levelCompleted || levelFailed;
        if (type) {
          cell.dataset.type = type;
          if (polarity) cell.dataset.polarity = polarity;
          if (refractor) cell.dataset.refractor = refractor;
          cell.innerHTML = svgFor(type, polarity, refractor, connectionStates);
        }
        cell.addEventListener("click", () => rotateTile(index));
      }

      cell.classList.toggle("route-on-path", routeCells.has(index));
      cell.classList.toggle(
        "connection-error",
        connectionAnalysis.route.errorIndex !== null && connectionAnalysis.route.errorIndex === index,
      );
      cell.classList.toggle("network-reachable", connectionAnalysis.reachable.has(index));
      cell.classList.toggle(
        "network-isolated",
        Boolean(type) && !connectionAnalysis.reachable.has(index),
      );
      cell.classList.toggle("cargo-here", index === cargoIndex);

      cells.append(cell);
    }
  }

  const cargo = document.createElement("span");
  cargo.className = "cargo-pod";
  cargo.setAttribute("aria-label", "Magnetic cargo pod");
  cargo.setAttribute("role", "img");
  cargo.textContent = "✦";

  boardElement.replaceChildren(cells, cargo);
  positionCargo(false);
  railCountElement.textContent = `${String(tracks.size).padStart(2, "0")} RAIL SECTIONS`;
  levelNumberElement.textContent = formattedLevelNumber;
  missionLevelElement.textContent = formattedLevelNumber;
  levelTitleElement.textContent = activeLevel.title;
  const routeComplete = connectionAnalysis.route.errorIndex === null;
  connectionStatusElement.textContent = routeComplete
    ? "POLAR → NOVA CONNECTED"
    : `ROUTE INCOMPLETE · ${connectionAnalysis.route.message}`;
  connectionStatusElement.dataset.state = routeComplete ? "connected" : "incomplete";
  connectionStatusElement.setAttribute(
    "aria-label",
    `${routeComplete ? "Polar Station is connected to Nova Station." : connectionAnalysis.route.message} Green rail-end dots are connected; red rail-end dots are open.`,
  );
  gameLevelsButton.disabled = gamePaused || isDispatching || levelCompleted || levelFailed;
  mainMenuButton.disabled = gamePaused || isDispatching || levelCompleted || levelFailed;
  pauseGameButton.disabled = gamePaused || levelCompleted || levelFailed;
  dispatchButton.disabled = gamePaused || isDispatching || levelCompleted || levelFailed;
  resetButton.disabled = gamePaused || isDispatching || levelCompleted || levelFailed;
  selectionHintElement.lastChild.textContent = refractorMode
    ? " REFRACTOR MODE · TAP A TILE TO SET / REMOVE"
    : polarityMode
      ? " POLE SWITCH · TAP A RAIL TO APPLY"
      : selectedIndex === null
        ? " TAP A TILE TO SELECT"
        : " TILE SELECTED · TAP AGAIN TO ROTATE";
  syncPolarityControl();
  syncRefractorControls();
  updateScoreHud();
}

function syncPolarityControl() {
  const polarity = polarities.get(selectedIndex);
  const hasSelectedTrack = tracks.has(selectedIndex) && polarity;
  selectedPolarityElement.textContent = hasSelectedTrack
    ? `SELECTED RAIL · ${POLARITY_LABELS[polarity].toUpperCase()} (${POLARITY_SIGNS[polarity]})`
    : polarityMode ? "POLE MODE · TAP A RAIL" : "NO RAIL SELECTED";
  if (hasSelectedTrack) {
    selectedPolarityElement.dataset.polarity = polarity;
  } else {
    selectedPolarityElement.removeAttribute("data-polarity");
  }
  polaritySwitchButton.disabled = gamePaused || isDispatching || levelCompleted || levelFailed;
  polaritySwitchButton.textContent = `POLE SWITCH: ${polarityMode ? "ON" : "OFF"}`;
  polaritySwitchButton.setAttribute("aria-pressed", String(polarityMode));
  polaritySwitchButton.setAttribute(
    "aria-label",
    `${polarityMode ? "Disable" : "Enable"} magnetic pole switching mode`,
  );
  polarityModeButtons.forEach((button) => {
    const isSelected = button.dataset.polarityMode === selectedPolarity;
    button.disabled = gamePaused || isDispatching || levelCompleted || levelFailed;
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function syncRefractorControls() {
  selectedRefractorDirectionElement.textContent =
    `DIRECTION · ${REFRACTOR_LABELS[refractorDirection].toUpperCase()}`;
  refractorModeButton.disabled = gamePaused || isDispatching || levelCompleted || levelFailed;
  refractorModeButton.textContent = `REFRACTOR: ${refractorMode ? "ON" : "OFF"}`;
  refractorModeButton.setAttribute("aria-pressed", String(refractorMode));
  refractorModeButton.setAttribute(
    "aria-label",
    `${refractorMode ? "Disable" : "Enable"} refractor placement mode`,
  );
  refractorDirectionButtons.forEach((button) => {
    const isSelected = button.dataset.refractorDirection === refractorDirection;
    button.disabled = gamePaused || isDispatching || levelCompleted || levelFailed;
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function positionCargo(smooth = true, duration = CARGO_STEP_DURATION) {
  const cargo = boardElement.querySelector(".cargo-pod");
  const targetCell = boardElement.querySelector(`[data-index="${cargoIndex}"]`);
  if (!cargo || !targetCell) return;

  boardElement.querySelector(".cargo-here")?.classList.remove("cargo-here");
  targetCell.classList.add("cargo-here");

  const boardRect = boardElement.getBoundingClientRect();
  const cellRect = targetCell.getBoundingClientRect();
  if (!smooth) {
    cargo.style.transition = "none";
    cargo.style.removeProperty("--cargo-step-duration");
  } else {
    cargo.style.setProperty("--cargo-step-duration", `${duration}ms`);
  }
  cargo.style.left = `${cellRect.left - boardRect.left + cellRect.width / 2}px`;
  cargo.style.top = `${cellRect.top - boardRect.top + cellRect.height / 2}px`;

  if (!smooth) {
    cargo.getBoundingClientRect();
    cargo.style.removeProperty("transition");
  }
}

function togglePolarityMode() {
  if (gamePaused || isDispatching || levelCompleted || levelFailed) return;
  polarityMode = !polarityMode;
  if (polarityMode) refractorMode = false;
  playTone(polarityMode ? 610 : 310, 0.12, "triangle");
  syncPolarityControl();
  syncRefractorControls();
  setStatus(
    polarityMode
      ? `Pole switch mode on. Tap a magnetic rail to set it to ${POLARITY_LABELS[selectedPolarity]} (${POLARITY_SIGNS[selectedPolarity]}).`
      : "Pole switch mode off. Tap a rail to rotate its shape.",
  );
}

function choosePolarity(polarity) {
  if (gamePaused || isDispatching || levelCompleted || levelFailed) return;
  selectedPolarity = polarity;
  syncPolarityControl();
  setStatus(
    `${POLARITY_LABELS[polarity]} (${POLARITY_SIGNS[polarity]}) selected. Enable Pole Switch and tap a magnetic rail to apply it.`,
  );
}

function toggleRefractorMode() {
  if (gamePaused || isDispatching || levelCompleted || levelFailed) return;
  refractorMode = !refractorMode;
  if (refractorMode) polarityMode = false;
  playTone(refractorMode ? 740 : 330, 0.12, "triangle");
  syncPolarityControl();
  syncRefractorControls();
  setStatus(
    refractorMode
      ? `Refractor mode on. Tap a rail to set its arrow ${REFRACTOR_LABELS[refractorDirection]}.`
      : "Refractor mode off. Tap a rail to rotate its shape.",
  );
}

function chooseRefractorDirection(direction) {
  if (gamePaused || isDispatching || levelCompleted || levelFailed) return;
  refractorDirection = direction;
  syncRefractorControls();
  setStatus(
    refractorMode
      ? `Refractor direction set to ${REFRACTOR_LABELS[direction]}. Tap a rail to apply it.`
      : `Refractor direction set to ${REFRACTOR_LABELS[direction]}. Turn Refractor mode on and tap a rail to apply it.`,
  );
}

function animatePolarityChange(index) {
  boardElement.querySelector(`[data-index="${index}"]`)?.classList.add("polarity-changing");
}

function applySelectedPolarity(index) {
  if (levelCompleted) return;
  if (!tracks.has(index) || !polarities.has(index)) {
    renderBoard();
    setStatus("Only an existing magnetic rail can change polarity. Place a magnetic rail first.", "error");
    return;
  }

  const currentPolarity = polarities.get(index);
  if (currentPolarity === selectedPolarity) {
    renderBoard();
    setStatus(`This rail is already ${POLARITY_LABELS[selectedPolarity]} (${POLARITY_SIGNS[selectedPolarity]}).`);
    return;
  }

  polarities.set(index, selectedPolarity);
  levelStats.trackEdits += 1;
  playTone(selectedPolarity === POLARITY.SOUTH ? 610 : 310, 0.12, "triangle");
  renderBoard();
  animatePolarityChange(index);
  const behavior = selectedPolarity === CARGO_POLARITY
    ? "repel the cargo and slow it down"
    : "attract the cargo and speed it up";
  setStatus(
    `Rail polarity changed to ${POLARITY_LABELS[selectedPolarity]} (${POLARITY_SIGNS[selectedPolarity]}). It will ${behavior}.`,
  );
}

function rotateTile(index) {
  if (gamePaused || isDispatching || levelCompleted || levelFailed) return;

  selectedIndex = index;

  const currentType = tracks.get(index);
  if (polarityMode) {
    applySelectedPolarity(index);
    return;
  }

  if (refractorMode) {
    const placedTrack = !currentType;
    if (!currentType) {
      tracks.set(index, LEVELS[currentLevelIndex].gaps.get(index) || TILE_TYPES[0]);
      polarities.set(index, POLARITY.NORTH);
    }

    if (refractors.get(index) === refractorDirection) {
      refractors.delete(index);
      levelStats.trackEdits += 1;
      playTone(420, 0.08, "sine", 0.025);
      renderBoard();
      setStatus("Refractor arrow removed from this rail.");
      return;
    }

    refractors.set(index, refractorDirection);
    levelStats.trackEdits += 1;
    playTone(620, 0.1, "triangle", 0.025);
    renderBoard({ index, effect: placedTrack ? "placed" : "refractor-changed" });
    setStatus(`Refractor set to point ${REFRACTOR_LABELS[refractorDirection]}. Check that the rail exits that way.`);
    return;
  }

  const effect = currentType ? "rotated" : "placed";
  if (!currentType) {
    tracks.set(index, LEVELS[currentLevelIndex].gaps.get(index) || TILE_TYPES[0]);
    polarities.set(index, POLARITY.NORTH);
  } else {
    const currentPosition = TILE_TYPES.indexOf(currentType);
    const nextType = TILE_TYPES[(currentPosition + 1) % TILE_TYPES.length];
    tracks.set(index, nextType);
  }

  levelStats.trackEdits += 1;
  playTone(350 + (index % 5) * 55, 0.09, "triangle");
  clearStatus();
  renderBoard({ index, effect });
}

function setStatus(message, kind = "neutral") {
  statusMessage.textContent = message;
  statusCard.classList.remove("success", "error");
  if (kind !== "neutral") statusCard.classList.add(kind);
  statusIcon.textContent = kind === "success" ? "✓" : kind === "error" ? "!" : "◎";
}

function clearStatus() {
  setStatus("Track updated. Check the route and dispatch.", "neutral");
}

function findRoute() {
  const startIndex = indexOf(START.row, START.col);
  const destinationIndex = indexOf(DESTINATION.row, DESTINATION.col);
  const queue = [{
    row: START.row,
    col: START.col,
    direction: "E",
    path: [startIndex],
  }];
  const explored = new Set();
  let deadEnd = null;

  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const state = queue[cursor];
    const offset = DIRECTIONS[state.direction];
    const row = state.row + offset.row;
    const col = state.col + offset.col;

    if (row < 0 || row >= SIZE || col < 0 || col >= SIZE) {
      deadEnd ||= {
        path: state.path,
        errorIndex: indexOf(state.row, state.col),
        message: "The track ends before reaching Nova Station.",
      };
      continue;
    }

    const nextIndex = indexOf(row, col);
    if (nextIndex === destinationIndex) {
      if (state.direction === "E") {
        return { path: [...state.path, nextIndex], errorIndex: null, message: "" };
      }

      deadEnd ||= {
        path: state.path,
        errorIndex: nextIndex,
        message: "Nova Station can only receive the cargo from the west.",
      };
      continue;
    }

    const connections = TILE_CONNECTIONS[tracks.get(nextIndex)];
    const entrySide = OPPOSITE[state.direction];
    if (!connections || !connections.includes(entrySide)) {
      deadEnd ||= {
        path: state.path,
        errorIndex: nextIndex,
        message: `Route breaks at row ${row + 1}, column ${col + 1}.`,
      };
      continue;
    }

    const entryKey = `${nextIndex}:${entrySide}`;
    if (explored.has(entryKey)) {
      deadEnd ||= {
        path: state.path,
        errorIndex: nextIndex,
        message: "The route loops back on itself.",
      };
      continue;
    }
    explored.add(entryKey);

    const connectedExits = connections.filter((connection) => connection !== entrySide);
    const refractorDirection = refractors.get(nextIndex);
    if (refractorDirection && !connectedExits.includes(refractorDirection)) {
      deadEnd ||= {
        path: [...state.path, nextIndex],
        errorIndex: nextIndex,
        message: `Refractor at row ${row + 1}, column ${col + 1} points ${REFRACTOR_LABELS[refractorDirection]}, but this rail has no connected exit that way.`,
      };
      continue;
    }

    const exits = refractorDirection ? [refractorDirection] : connectedExits;
    exits.sort((a, b) => Number(b === state.direction) - Number(a === state.direction));
    exits.forEach((direction) => {
      queue.push({
        row,
        col,
        direction,
        path: [...state.path, nextIndex],
      });
    });
  }

  return deadEnd || {
    path: [startIndex],
    errorIndex: startIndex,
    message: "The cargo could not find a clear route.",
  };
}

function getNeighborIndex(index, direction) {
  const position = DIRECTIONS[direction];
  const row = Math.floor(index / SIZE) + position.row;
  const col = index % SIZE + position.col;
  if (row < 0 || row >= SIZE || col < 0 || col >= SIZE) return null;
  return indexOf(row, col);
}

function analyzeRailwayConnections() {
  const startIndex = indexOf(START.row, START.col);
  const destinationIndex = indexOf(DESTINATION.row, DESTINATION.col);
  const ports = new Map();

  tracks.forEach((type, index) => {
    const connected = new Set();
    const open = new Set();
    const neighbors = new Set();

    TILE_CONNECTIONS[type].forEach((side) => {
      const neighborIndex = getNeighborIndex(index, side);
      if (neighborIndex === null) {
        open.add(side);
        return;
      }

      const neighborConnections = neighborIndex === startIndex
        ? ["E"]
        : neighborIndex === destinationIndex
          ? ["W"]
          : TILE_CONNECTIONS[tracks.get(neighborIndex)] || [];
      if (neighborConnections.includes(OPPOSITE[side])) {
        connected.add(side);
        neighbors.add(neighborIndex);
      } else {
        open.add(side);
      }
    });

    ports.set(index, { connected, open, neighbors });
  });

  const reachable = new Set();
  const queue = [];
  const firstRail = getNeighborIndex(startIndex, "E");
  if (firstRail !== null && ports.get(firstRail)?.connected.has("W")) {
    reachable.add(firstRail);
    queue.push(firstRail);
  }

  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const index = queue[cursor];
    ports.get(index).neighbors.forEach((neighborIndex) => {
      if (
        neighborIndex !== startIndex
        && neighborIndex !== destinationIndex
        && !reachable.has(neighborIndex)
      ) {
        reachable.add(neighborIndex);
        queue.push(neighborIndex);
      }
    });
  }

  return { ports, reachable, route: findRoute() };
}

function wait(milliseconds) {
  return new Promise((resolve) => {
    activeDispatchDelay = {
      remaining: milliseconds,
      startedAt: 0,
      timeoutId: null,
      resolve,
    };
    resumeDispatchDelay();
  });
}

function cancelPausedGame() {
  if (!gamePaused) return;
  dispatchGeneration += 1;
  cancelDispatchDelay();
  cancelPausedBoardAnimations();
  clearMagneticEffects();
  clearRefractionEffects();
  gamePaused = false;
  isDispatching = false;
  pauseGameButton.setAttribute("aria-pressed", "false");
}

function clearMagneticEffects() {
  boardElement.querySelectorAll(".field-attract, .field-repel").forEach((cell) => {
    cell.classList.remove("field-attract", "field-repel");
  });
  boardElement.querySelector(".cargo-pod")?.classList.remove("cargo-attract", "cargo-repel");
}

function showMagneticEffect(index) {
  clearMagneticEffects();
  const polarity = polarities.get(index);
  const cell = boardElement.querySelector(`[data-index="${index}"]`);
  const cargo = boardElement.querySelector(".cargo-pod");
  if (!polarity || !cell || !cargo) return;

  const effect = polarity === CARGO_POLARITY ? "repel" : "attract";
  cell.classList.add(`field-${effect}`);
  cargo.classList.add(`cargo-${effect}`);
  playMagneticSound(polarity);
}

function directionBetween(fromIndex, toIndex) {
  const fromRow = Math.floor(fromIndex / SIZE);
  const fromCol = fromIndex % SIZE;
  const toRow = Math.floor(toIndex / SIZE);
  const toCol = toIndex % SIZE;
  if (toRow < fromRow) return "N";
  if (toCol > fromCol) return "E";
  if (toRow > fromRow) return "S";
  if (toCol < fromCol) return "W";
  return null;
}

function clearRefractionEffects() {
  boardElement.querySelectorAll(".refraction-active").forEach((cell) => {
    cell.classList.remove("refraction-active");
  });
  const cargo = boardElement.querySelector(".cargo-pod");
  cargo?.classList.remove("cargo-turning");
  cargo?.removeAttribute("data-heading");
  cargo?.style.removeProperty("--turn-angle");
}

function showArrivalEffect() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const destinationIndex = indexOf(DESTINATION.row, DESTINATION.col);
  const station = boardElement.querySelector(`[data-index="${destinationIndex}"]`);
  if (!station) return;

  const bounds = station.getBoundingClientRect();
  const particles = document.createElement("span");
  particles.className = "arrival-particles";
  particles.setAttribute("aria-hidden", "true");
  particles.style.left = `${bounds.left + bounds.width / 2}px`;
  particles.style.top = `${bounds.top + bounds.height / 2}px`;
  for (let index = 0; index < 8; index += 1) {
    const particle = document.createElement("span");
    particle.style.setProperty("--particle-angle", `${index * 45}deg`);
    particle.style.setProperty("--particle-distance", `${18 + (index % 3) * 5}px`);
    particles.append(particle);
  }
  document.body.append(particles);
  window.setTimeout(() => particles.remove(), 760);
}

function showRefractionEffect(index, direction, incomingDirection) {
  clearRefractionEffects();
  const cell = boardElement.querySelector(`[data-index="${index}"]`);
  const cargo = boardElement.querySelector(".cargo-pod");
  if (!cell || !cargo) return;

  const headingDegrees = { N: 0, E: 90, S: 180, W: 270 };
  let turnAngle = (headingDegrees[direction] - headingDegrees[incomingDirection] + 360) % 360;
  if (turnAngle > 180) turnAngle -= 360;
  cell.classList.add("refraction-active");
  cargo.dataset.heading = direction;
  cargo.style.setProperty("--turn-angle", `${turnAngle}deg`);
  cargo.classList.add("cargo-turning");
}

async function dispatchCargo() {
  if (gamePaused || isDispatching || levelCompleted || levelFailed) return;
  if (calculateScoreBreakdown().remainingSeconds === 0) {
    handleTimeUp();
    return;
  }

  const runGeneration = ++dispatchGeneration;
  cargoIndex = indexOf(START.row, START.col);
  positionCargo(false);
  const route = findRoute();
  levelStats.dispatchAttempts += 1;
  levelStats.cargoSteps += Math.max(0, route.path.length - 1);
  isDispatching = true;
  syncGameplayControls();
  setStatus("Cargo pod is leaving Polar Station…", "neutral");
  playCargoDepartureSound();

  let heading = "E";
  for (const index of route.path.slice(1)) {
    clearRefractionEffects();
    const nextHeading = directionBetween(cargoIndex, index);
    if (refractors.has(cargoIndex) && nextHeading && nextHeading !== heading) {
      showRefractionEffect(cargoIndex, nextHeading, heading);
      playTone(780, 0.16, "triangle");
      await wait(100);
      if (runGeneration !== dispatchGeneration) return;
      if (calculateScoreBreakdown().remainingSeconds === 0) {
        handleTimeUp();
        return;
      }
    }

    showMagneticEffect(index);
    cargoIndex = index;
    const polarity = polarities.get(index);
    cargoStepDuration = !polarity
      ? CARGO_STEP_DURATION
      : polarity === CARGO_POLARITY ? CARGO_REPEL_DURATION : CARGO_ATTRACT_DURATION;
    positionCargo(true, cargoStepDuration);
    if (!polarity) playTone(450 + (index % SIZE) * 60, 0.12, "sine", 0.025);
    await wait(cargoStepDuration);
    if (runGeneration !== dispatchGeneration) return;
    if (calculateScoreBreakdown().remainingSeconds === 0) {
      handleTimeUp();
      return;
    }
    if (nextHeading) heading = nextHeading;
  }

  if (route.errorIndex !== null && refractors.has(route.errorIndex)) {
    const previousIndex = route.path.length > 1
      ? route.path[route.path.length - 2]
      : indexOf(START.row, START.col);
    const incomingDirection = directionBetween(previousIndex, route.errorIndex) || "E";
    showRefractionEffect(
      route.errorIndex,
      refractors.get(route.errorIndex),
      incomingDirection,
    );
    playTone(780, 0.16, "triangle");
    await wait(180);
    if (runGeneration !== dispatchGeneration) return;
  }

  if (calculateScoreBreakdown().remainingSeconds === 0) {
    handleTimeUp();
    return;
  }
  clearMagneticEffects();
  clearRefractionEffects();
  isDispatching = false;
  syncGameplayControls();

  if (route.errorIndex !== null) {
    levelStats.failedDispatches += 1;
    updateScoreHud();
    playFailureSound();
    setStatus(`Cargo stopped before Nova: ${route.message} Adjust the highlighted track and try again.`, "error");
    const brokenCell = boardElement.querySelector(`[data-index="${route.errorIndex}"]`);
    brokenCell?.classList.add("route-broken");
    return;
  }

  showArrivalEffect();
  playDeliverySound();
  completeCurrentLevel();
}

function saveLevelProgress(completedLevel) {
  highestCompletedLevel = Math.max(highestCompletedLevel, completedLevel);
  try {
    window.localStorage.setItem(LEVEL_PROGRESS_KEY, String(highestCompletedLevel));
    return true;
  } catch (error) {
    console.error("Could not save Refract Magnetic Railways progress.", error);
    return false;
  }
}

function completeCurrentLevel() {
  levelCompleted = true;
  scoreClockPausedAt = Date.now();
  const completedLevel = currentLevelIndex + 1;
  const scoreBreakdown = calculateScoreBreakdown();
  completedLevelScore = scoreBreakdown.total;
  const saved = saveLevelProgress(completedLevel);
  const scoreSave = saveBestScore(completedLevel, completedLevelScore);
  renderLevelSelection();
  finalScoreElement.textContent = formatScore(completedLevelScore);
  scoreBasePointsElement.textContent = `+${formatScore(scoreBreakdown.completionPoints)}`;
  scoreMoveBonusElement.textContent = `+${formatScore(scoreBreakdown.moveBonus)}`;
  scoreTimeBonusElement.textContent = `+${formatScore(scoreBreakdown.timeBonus)}`;
  scoreMovePenaltyElement.textContent = `−${formatScore(scoreBreakdown.movePenalty)}`;
  scoreFailurePenaltyElement.textContent = `−${formatScore(scoreBreakdown.failurePenalty)}`;
  const stars = completedLevelScore >= 1150 ? 3 : completedLevelScore >= 850 ? 2 : 1;
  starRatingElement.setAttribute("aria-label", `${stars} out of 3 stars`);
  starRatingElement.querySelectorAll(".rating-star").forEach((star, index) => {
    star.classList.toggle("earned", index < stars);
  });
  const ratingLabel = stars === 3 ? "EXCELLENT RUN" : stars === 2 ? "STRONG RUN" : "DELIVERY COMPLETE";
  starRatingCaptionElement.textContent =
    `${stars} ${stars === 1 ? "STAR" : "STARS"} · ${ratingLabel}`;
  scoreSaveStatusElement.textContent = scoreSave.isRecord
    ? scoreSave.saved
      ? `NEW LEVEL BEST · ${formatScore(scoreSave.bestScore)} PTS`
      : `New score ${formatScore(scoreSave.bestScore)} PTS; best score could not be saved.`
    : `PERSONAL BEST · ${formatScore(scoreSave.bestScore)} PTS`;
  updateScoreHud();
  const retrySummary = levelStats.failedDispatches === 0
    ? "First dispatch success"
    : `${levelStats.failedDispatches} ${levelStats.failedDispatches === 1 ? "retry" : "retries"} before delivery`;
  const editLabel = levelStats.trackEdits === 1 ? "track edit" : "track edits";
  const dispatchLabel = levelStats.dispatchAttempts === 1 ? "dispatch" : "dispatches";
  const stepLabel = levelStats.cargoSteps === 1 ? "cargo step" : "cargo steps";

  completedLevelNumberElement.textContent = String(completedLevel).padStart(2, "0");
  performanceEditsElement.textContent = String(levelStats.trackEdits);
  performanceDispatchesElement.textContent = String(levelStats.dispatchAttempts);
  performanceStepsElement.textContent = String(levelStats.cargoSteps);
  performanceSummaryElement.setAttribute(
    "aria-label",
    `${levelStats.trackEdits} ${editLabel}, ${levelStats.dispatchAttempts} ${dispatchLabel}, ${levelStats.cargoSteps} ${stepLabel}.`,
  );
  progressSaveStatusElement.textContent = saved
    ? `Progress saved · ${retrySummary}`
    : "Level complete, but progress could not be saved in this browser.";
  nextLevelButton.disabled = currentLevelIndex >= LEVELS.length - 1;
  nextLevelButton.querySelector("span:nth-child(2)").textContent =
    nextLevelButton.disabled ? "ALL LEVELS COMPLETE" : "NEXT LEVEL";
  nextLevelButton.setAttribute(
    "aria-label",
    nextLevelButton.disabled ? "All levels completed" : `Continue to level ${completedLevel + 1}`,
  );

  completionPanel.hidden = false;
  pauseOverlay.hidden = true;
  timeUpOverlay.hidden = true;
  completionPanel.classList.remove("victory-open");
  void completionPanel.offsetWidth;
  completionPanel.classList.add("victory-open");
  dispatchButton.disabled = true;
  resetButton.disabled = true;
  gameLevelsButton.disabled = true;
  pauseGameButton.disabled = true;
  boardElement.querySelectorAll(".cell").forEach((cell) => {
    cell.disabled = true;
  });
  syncPolarityControl();
  syncRefractorControls();
  setStatus(`Level ${completedLevel} completed! Nova Station received the cargo.`, "success");
  (nextLevelButton.disabled ? replayLevelButton : nextLevelButton).focus({ preventScroll: true });
}

function prepareLevelState() {
  const activeLevel = LEVELS[currentLevelIndex];
  cancelDispatchDelay();
  cancelPausedBoardAnimations();
  tracks = new Map(activeLevel.tracks);
  polarities = new Map(activeLevel.polarities);
  refractors = new Map(activeLevel.refractors);
  cargoIndex = indexOf(START.row, START.col);
  selectedIndex = null;
  isDispatching = false;
  gamePaused = false;
  levelCompleted = false;
  levelFailed = false;
  dispatchGeneration += 1;
  levelStats = {
    trackEdits: 0,
    dispatchAttempts: 0,
    failedDispatches: 0,
    cargoSteps: 0,
  };
  polarityMode = false;
  selectedPolarity = POLARITY.NORTH;
  cargoStepDuration = CARGO_STEP_DURATION;
  refractorMode = false;
  refractorDirection = "E";
  completionPanel.hidden = true;
  pauseOverlay.hidden = true;
  restartConfirmationOverlay.hidden = true;
  timeUpOverlay.hidden = true;
  pauseOverlayButtons.forEach((button) => {
    button.disabled = false;
  });
  pauseGameButton.setAttribute("aria-pressed", "false");
  levelStartedAt = Date.now();
  completedLevelScore = null;
  gameHasStarted = true;
  scoreClockPausedAt = null;
  syncGameplayControls();
}

function resetTracks() {
  if (gamePaused || isDispatching || levelCompleted || levelFailed) return;
  prepareLevelState();
  renderBoard();
  setStatus(`Level ${currentLevelIndex + 1} reset. Reconnect the highlighted gaps.`, "neutral");
}

function startNextLevel() {
  if (!levelCompleted || currentLevelIndex >= LEVELS.length - 1) return;
  currentLevelIndex += 1;
  prepareLevelState();
  renderBoard();
  setStatus(`Level ${currentLevelIndex + 1}: ${LEVELS[currentLevelIndex].title}. Connect Polar to Nova.`, "neutral");
  document.querySelector("#game-title").focus({ preventScroll: true });
}

function replayCurrentLevel() {
  if (!levelCompleted) return;
  prepareLevelState();
  renderBoard();
  setStatus(`Level ${currentLevelIndex + 1} restarted. Reconnect the highlighted gaps.`, "neutral");
  document.querySelector("#game-title").focus({ preventScroll: true });
}

dispatchButton.addEventListener("click", dispatchCargo);
resetButton.addEventListener("click", resetTracks);
polaritySwitchButton.addEventListener("click", togglePolarityMode);
polarityModeButtons.forEach((button) => {
  button.addEventListener("click", () => choosePolarity(button.dataset.polarityMode));
});
refractorModeButton.addEventListener("click", toggleRefractorMode);
refractorDirectionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    chooseRefractorDirection(button.dataset.refractorDirection);
  });
});
soundButtons.forEach((button) => button.addEventListener("click", toggleSound));
volumeSliders.forEach((slider) => {
  slider.addEventListener("input", updateSoundVolume);
  slider.addEventListener("change", (event) => updateSoundVolume(event, true));
});
document.addEventListener("click", playButtonSound, true);
document.addEventListener("click", () => {
  if (soundEnabled) syncBackgroundMusic();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopBackgroundMusic();
  } else if (soundEnabled) {
    syncBackgroundMusic();
  }
});
document.querySelector("#play-button").addEventListener("click", startGame);
document.querySelector("#levels-button").addEventListener("click", () => showLevelSelection("menu"));
instructionsButton.addEventListener("click", showInstructions);
document.querySelector("#guide-back-button").addEventListener("click", showMainMenu);
tutorialPreviousButton.addEventListener("click", () => renderTutorialStep(currentTutorialStep - 1));
tutorialNextButton.addEventListener("click", () => renderTutorialStep(currentTutorialStep + 1));
tutorialSkipButton.addEventListener("click", skipTutorial);
tutorialFinishButton.addEventListener("click", finishTutorial);
document.querySelector("#main-menu-button").addEventListener("click", showMainMenu);
gameLevelsButton.addEventListener("click", () => showLevelSelection("game"));
levelSelectBackButton.addEventListener("click", leaveLevelSelection);
nextLevelButton.addEventListener("click", startNextLevel);
replayLevelButton.addEventListener("click", replayCurrentLevel);
completionMenuButton.addEventListener("click", showMainMenu);
window.addEventListener("resize", () => positionCargo(isDispatching, cargoStepDuration));
syncSoundButtons();
syncTutorialMenuButton();
renderTutorialStep(0);
renderLevelSelection();
renderBoard();
pauseGameButton.addEventListener("click", pauseGame);
resumeGameButton.addEventListener("click", resumeGame);
restartPausedLevelButton.addEventListener("click", showRestartConfirmation);
confirmRestartButton.addEventListener("click", confirmRestartLevel);
cancelRestartButton.addEventListener("click", cancelRestartConfirmation);
document.querySelector("#pause-menu-button").addEventListener("click", showMainMenu);
document.querySelector("#retry-time-up-button").addEventListener("click", retryTimedOutLevel);
document.querySelector("#time-up-menu-button").addEventListener("click", showMainMenu);
window.setInterval(tickLevelTimer, 250);
const startupWarnings = [progressStorageWarning, scoreStorageWarning].filter(Boolean);
if (startupWarnings.length > 0) setStatus(startupWarnings.join(" "), "error");
// Railway connection validation helper
function validateRailwayRoute() {
  const tracks = document.querySelectorAll(".track-piece");
  return tracks.length > 0;
}
// Improve game accessibility
document.documentElement.setAttribute("lang", "en");
// Set default game theme
document.document
// Game version
document.documentElement.dataset.version = "1.0";