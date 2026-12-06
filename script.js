const boardElement = document.querySelector("#game-board");
const railCountElement = document.querySelector("#rail-count");
const selectionHintElement = document.querySelector("#selection-hint");
const statusCard = document.querySelector(".status-card");
const statusIcon = document.querySelector("#status-icon");
const statusMessage = document.querySelector("#status-message");
const dispatchButton = document.querySelector("#dispatch-button");
const resetButton = document.querySelector("#reset-button");
const mainMenu = document.querySelector("#main-menu");
const instructionsScreen = document.querySelector("#instructions-screen");
const gameShell = document.querySelector("#game-shell");
const soundButtons = [
  document.querySelector("#menu-sound-button"),
  document.querySelector("#game-sound-button"),
  document.querySelector("#guide-sound-button"),
].filter(Boolean);

const SIZE = 7;
const START = { row: 3, col: 0 };
const DESTINATION = { row: 3, col: 6 };
const DIRECTIONS = {
  N: { row: -1, col: 0 },
  E: { row: 0, col: 1 },
  S: { row: 1, col: 0 },
  W: { row: 0, col: -1 },
};
const OPPOSITE = { N: "S", E: "W", S: "N", W: "E" };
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

const ROUTE_GAPS = new Map([
  [indexOf(3, 2), "curveWN"],
  [indexOf(2, 2), "vertical"],
]);

const INITIAL_TRACKS = new Map([
  [indexOf(3, 1), "horizontal"],
  [indexOf(1, 2), "curveES"],
  [indexOf(1, 3), "horizontal"],
  [indexOf(1, 4), "curveSW"],
  [indexOf(2, 4), "vertical"],
  [indexOf(3, 4), "curveNE"],
  [indexOf(3, 5), "horizontal"],
  [indexOf(5, 3), "junctionNEW"],
]);

let tracks = new Map(INITIAL_TRACKS);
let cargoIndex = indexOf(START.row, START.col);
let selectedIndex = null;
let isDispatching = false;
let soundEnabled = false;
let soundContext;

function playTone(frequency, duration = 0.12, waveform = "sine") {
  if (!soundEnabled) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  soundContext ||= new AudioContextClass();
  if (soundContext.state === "suspended") void soundContext.resume();

  const oscillator = soundContext.createOscillator();
  const volume = soundContext.createGain();
  const start = soundContext.currentTime;

  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency, start);
  volume.gain.setValueAtTime(0.0001, start);
  volume.gain.exponentialRampToValueAtTime(0.045, start + 0.015);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(volume);
  volume.connect(soundContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
}

function syncSoundButtons() {
  soundButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(soundEnabled));
    button.setAttribute("aria-label", soundEnabled ? "Turn sound off" : "Turn sound on");
    button.querySelector(".sound-state").textContent = soundEnabled ? "ON" : "OFF";
  });
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  syncSoundButtons();
  if (soundEnabled) playTone(660, 0.18);
}

function startGame() {
  mainMenu.hidden = true;
  instructionsScreen.hidden = true;
  gameShell.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector("#game-title").focus({ preventScroll: true });
}

function showMainMenu() {
  gameShell.hidden = true;
  instructionsScreen.hidden = true;
  mainMenu.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector("#play-button").focus({ preventScroll: true });
}

function showInstructions() {
  mainMenu.hidden = true;
  gameShell.hidden = true;
  instructionsScreen.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.querySelector("#guide-title").focus({ preventScroll: true });
}

function indexOf(row, col) {
  return row * SIZE + col;
}

function svgFor(type) {
  const points = {
    N: "35 0",
    E: "70 35",
    S: "35 70",
    W: "0 35",
  };
  const paths = TILE_CONNECTIONS[type]
    .map((direction) => `M 35 35 L ${points[direction]}`)
    .join(" ");

  return `<svg class="rail-svg" viewBox="0 0 70 70" aria-hidden="true">
    <path class="rail-shadow" d="${paths}"></path>
    <path class="rail-metal" d="${paths}"></path>
    <path class="rail-glint" d="${paths}"></path>
  </svg><span class="magnet-core" aria-hidden="true"></span>`;
}

function stationMarkup(isDestination) {
  if (isDestination) {
    return '<span class="station destination"><span class="station-symbol" aria-hidden="true">⌖</span><span class="station-tag">NOVA</span></span>';
  }
  return '<span class="station start"><span class="station-symbol" aria-hidden="true">⌂</span><span class="station-tag">POLAR</span></span>';
}

function renderBoard() {
  const cells = document.createDocumentFragment();

  for (let row = 0; row < SIZE; row += 1) {
    for (let col = 0; col < SIZE; col += 1) {
      const index = indexOf(row, col);
      const isStart = row === START.row && col === START.col;
      const isDestination = row === DESTINATION.row && col === DESTINATION.col;
      const type = tracks.get(index);
      const cell = document.createElement("button");

      cell.type = "button";
      cell.className = "cell";
      cell.setAttribute("role", "gridcell");
      cell.dataset.index = String(index);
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
        cell.setAttribute(
          "aria-label",
          `Row ${row + 1}, column ${col + 1}: ${tileName} rail. Click or tap to ${type ? "rotate" : "place"} it.`,
        );
        cell.classList.toggle("empty", !type);
        cell.classList.toggle("route-gap", ROUTE_GAPS.has(index) && !type);
        cell.disabled = isDispatching;
        if (type) {
          cell.dataset.type = type;
          cell.innerHTML = svgFor(type);
        }
        cell.addEventListener("click", () => rotateTile(index));
      }

      if (index === cargoIndex) {
        cell.classList.add("cargo-here");
        const cargo = document.createElement("span");
        cargo.className = "cargo-pod";
        cargo.setAttribute("aria-label", "Magnetic cargo pod");
        cargo.setAttribute("role", "img");
        cargo.textContent = "✦";
        cell.append(cargo);
      }

      cells.append(cell);
    }
  }

  boardElement.replaceChildren(cells);
  railCountElement.textContent = `${String(tracks.size).padStart(2, "0")} RAIL SECTIONS`;
  selectionHintElement.lastChild.textContent = selectedIndex === null
    ? " TAP A TILE TO SELECT"
    : " TILE SELECTED · TAP AGAIN TO ROTATE";
}

function rotateTile(index) {
  if (isDispatching) return;

  selectedIndex = index;
  if (cargoIndex === indexOf(DESTINATION.row, DESTINATION.col)) {
    cargoIndex = indexOf(START.row, START.col);
  }

  const currentType = tracks.get(index);
  if (!currentType) {
    tracks.set(index, ROUTE_GAPS.get(index) || TILE_TYPES[0]);
  } else {
    const currentPosition = TILE_TYPES.indexOf(currentType);
    const nextType = TILE_TYPES[(currentPosition + 1) % TILE_TYPES.length];
    tracks.set(index, nextType);
  }

  playTone(350 + (index % 5) * 55, 0.09, "triangle");
  clearStatus();
  renderBoard();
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
    if (explored.has(entryKey)) continue;
    explored.add(entryKey);

    const exits = connections.filter((connection) => connection !== entrySide);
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
    errorIndex: null,
    message: "The cargo could not find a clear route.",
  };
}

function wait(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

async function dispatchCargo() {
  if (isDispatching) return;

  const route = findRoute();
  if (route.errorIndex !== null) {
    playTone(180, 0.2, "sawtooth");
    setStatus(route.message, "error");
    const brokenCell = boardElement.querySelector(`[data-index="${route.errorIndex}"]`);
    brokenCell?.classList.add("route-broken");
    return;
  }

  isDispatching = true;
  dispatchButton.disabled = true;
  resetButton.disabled = true;
  boardElement.querySelectorAll(".cell").forEach((cell) => {
    cell.disabled = true;
  });
  setStatus("Cargo pod is moving through the magnetic field…", "neutral");

  for (const index of route.path) {
    cargoIndex = index;
    playTone(450 + (index % SIZE) * 60, 0.12, "sine");
    renderBoard();
    await wait(230);
  }

  isDispatching = false;
  dispatchButton.disabled = false;
  resetButton.disabled = false;
  playTone(880, 0.3, "triangle");
  setStatus("Delivery complete! The prism reached Nova Station.", "success");
}

function resetTracks() {
  if (isDispatching) return;
  tracks = new Map(INITIAL_TRACKS);
  cargoIndex = indexOf(START.row, START.col);
  selectedIndex = null;
  setStatus("Two gaps remain in the route.", "neutral");
  renderBoard();
}

dispatchButton.addEventListener("click", dispatchCargo);
resetButton.addEventListener("click", resetTracks);
soundButtons.forEach((button) => button.addEventListener("click", toggleSound));
document.querySelector("#play-button").addEventListener("click", startGame);
document.querySelector("#instructions-button").addEventListener("click", showInstructions);
document.querySelector("#guide-back-button").addEventListener("click", showMainMenu);
document.querySelector("#guide-play-button").addEventListener("click", startGame);
document.querySelector("#main-menu-button").addEventListener("click", showMainMenu);
syncSoundButtons();
renderBoard();