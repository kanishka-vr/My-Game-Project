const boardElement = document.querySelector("#game-board");
const railCountElement = document.querySelector("#rail-count");
const statusCard = document.querySelector(".status-card");
const statusIcon = document.querySelector("#status-icon");
const statusMessage = document.querySelector("#status-message");
const dispatchButton = document.querySelector("#dispatch-button");
const resetButton = document.querySelector("#reset-button");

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
const TILE_TYPES = ["horizontal", "vertical", "curveNE", "curveES", "curveSW", "curveWN"];
const TILE_CONNECTIONS = {
  horizontal: ["W", "E"],
  vertical: ["N", "S"],
  curveNE: ["N", "E"],
  curveES: ["E", "S"],
  curveSW: ["S", "W"],
  curveWN: ["W", "N"],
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
]);

let tracks = new Map(INITIAL_TRACKS);
let cargoIndex = indexOf(START.row, START.col);
let isDispatching = false;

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

      if (isStart || isDestination) {
        cell.classList.add("station-cell");
        cell.innerHTML = stationMarkup(isDestination);
        cell.setAttribute(
          "aria-label",
          isStart ? "Polar Station, cargo departure" : "Nova Station, cargo destination",
        );
        cell.disabled = true;
      } else {
        const tileName = type ? type.replace("curve", "curved ") : "empty";
        cell.setAttribute("aria-label", `Row ${row + 1}, column ${col + 1}: ${tileName} rail. Click to rotate.`);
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
}

function rotateTile(index) {
  if (isDispatching) return;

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
  const path = [startIndex];
  const visited = new Set([startIndex]);
  let current = START;
  let direction = "E";

  for (let step = 0; step < SIZE * SIZE; step += 1) {
    const offset = DIRECTIONS[direction];
    const row = current.row + offset.row;
    const col = current.col + offset.col;

    if (row < 0 || row >= SIZE || col < 0 || col >= SIZE) {
      return { path, errorIndex: indexOf(current.row, current.col), message: "The track ends before reaching Nova Station." };
    }

    const nextIndex = indexOf(row, col);
    if (nextIndex === destinationIndex) {
      if (OPPOSITE[direction] !== "W") {
        return { path, errorIndex: nextIndex, message: "Nova Station can only receive the cargo from the west." };
      }
      path.push(nextIndex);
      return { path, errorIndex: null, message: "" };
    }

    if (visited.has(nextIndex)) {
      return { path, errorIndex: nextIndex, message: "The route loops back on itself." };
    }

    const type = tracks.get(nextIndex);
    const connections = TILE_CONNECTIONS[type];
    const entrySide = OPPOSITE[direction];

    if (!connections || !connections.includes(entrySide)) {
      return {
        path,
        errorIndex: nextIndex,
        message: `Route breaks at row ${row + 1}, column ${col + 1}.`,
      };
    }

    visited.add(nextIndex);
    path.push(nextIndex);
    direction = connections.find((connection) => connection !== entrySide);
    current = { row, col };
  }

  return { path, errorIndex: null, message: "The cargo could not find a clear route." };
}

function wait(milliseconds) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

async function dispatchCargo() {
  if (isDispatching) return;

  const route = findRoute();
  if (route.errorIndex !== null) {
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
    renderBoard();
    await wait(230);
  }

  isDispatching = false;
  dispatchButton.disabled = false;
  resetButton.disabled = false;
  setStatus("Delivery complete! The prism reached Nova Station.", "success");
}

function resetTracks() {
  if (isDispatching) return;
  tracks = new Map(INITIAL_TRACKS);
  cargoIndex = indexOf(START.row, START.col);
  setStatus("Two gaps remain in the route.", "neutral");
  renderBoard();
}

dispatchButton.addEventListener("click", dispatchCargo);
resetButton.addEventListener("click", resetTracks);
renderBoard();