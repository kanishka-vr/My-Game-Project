# Refract Magnetic Railways

Guide a glowing cargo pod from Polar Station to Nova Station in this colorful, browser-based railway puzzle. Build a connected route, work with magnetic poles and refractor tracks, and deliver the pod before the level timer runs out.

## Objective

Complete each railway by connecting Polar Station to Nova Station. Place and rotate track pieces, check the route indicators, then dispatch the cargo. A delivery earns points; efficient edits and time remaining improve the score.

## Features

- Ten progressively challenging puzzle levels on a 7 × 7 grid.
- Straight, curved, junction and cross tracks with connection indicators.
- North (+) and South (−) magnetic rails: matching North poles repel the North cargo; opposite South poles attract it.
- Refractor tracks that direct cargo through a selected connected exit.
- Animated cargo movement, magnetic feedback, refraction effects and delivery celebrations.
- Per-level countdown, performance scoring, bonus points and star ratings.
- Pause, resume, confirmed restart, replay and level selection.
- Interactive tutorial, responsive layouts, and reduced-motion support.
- Procedural sound effects and music, with volume and sound preferences.
- Progress, best scores, tutorial completion and sound preferences saved in browser storage.

## How to Play

1. Choose **Play Game** or open **Choose a Level**.
2. Tap or click an empty grid cell to place a rail. The highlighted gaps are part of the solution.
3. Tap or click a placed rail to rotate it through the available track shapes.
4. Make each connection line up. Green markers indicate connected rail ends; red markers and the route status identify gaps or invalid exits.
5. To change a magnetic rail, choose **North** or **South**, enable **Pole Switch**, then select a magnetic rail.
6. To use a refractor, choose an exit direction, enable **Refractor**, then select a rail. The arrow must point to a connected exit.
7. When the route status confirms Polar to Nova is connected, choose **Dispatch Cargo**.
8. Use **Reset Tracks** to restore the current level. Pause to freeze the timer and cargo movement.

## Controls

| Action | Mouse | Touch |
| --- | --- | --- |
| Place a rail | Click an empty cell | Tap an empty cell |
| Rotate a rail | Click a placed cell | Tap a placed cell |
| Change polarity or set a refractor | Choose its mode, then click a rail | Choose its mode, then tap a rail |
| Dispatch cargo | Click **Dispatch Cargo** | Tap **Dispatch Cargo** |
| Reset the puzzle | Click **Reset Tracks** | Tap **Reset Tracks** |
| Pause or resume | Use the **Pause** / **Resume Route** buttons | Use the same buttons |

Keyboard activation is supported for buttons and grid cells through standard browser focus and Enter/Space behavior.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Web Audio API for generated audio
- `localStorage` for saved preferences and progress

No packages, build step, or external assets are required.

## Run Locally

1. Keep `index.html`, `style.css`, and `script.js` together in the same folder.
2. Open `index.html` in a current desktop or mobile browser.

Alternatively, run a simple local server from the project folder:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000` in your browser. If the Python launcher is unavailable, opening `index.html` directly also works.

## Browser Support

This game works on modern web browsers like Chrome, Firefox and Edge.
## Credits

Developed as a personal game development project.
## How to Play

Follow the on-screen instructions to play the game.