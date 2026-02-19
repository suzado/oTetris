# oTetris

A free, open-source Tetris clone built with React and TypeScript.

**[Play now](https://suzado.github.io/oTetris/)**

## About

This project was created as a hands-on exercise to learn **GitHub Actions** for CI/CD and **GitHub Pages** for static site hosting. Every push to `main` automatically lints, builds, and deploys the game — no manual steps required.

## Features

- **SRS rotation system** with wall kicks for authentic piece behavior
- **7-bag randomizer** ensuring fair piece distribution
- **Ghost piece** showing where the active piece will land
- **Classic scoring** with increasing difficulty across 20 speed levels
- **Touch controls** for mobile play (swipe and tap gestures)
- **Sound effects** and **particle animations** on line clears
- **Pause/resume** support

## Controls

| Action         | Keyboard     |
|----------------|--------------|
| Move left      | Arrow Left   |
| Move right     | Arrow Right  |
| Soft drop      | Arrow Down   |
| Hard drop      | Space        |
| Rotate CW      | Arrow Up     |
| Rotate CCW     | Z            |
| Pause          | Escape / P   |

On mobile, use the on-screen buttons or swipe gestures on the board.

## Tech Stack

- **React 19** with functional components and hooks
- **TypeScript** in strict mode
- **Vite 7** for dev server and production builds
- **GitHub Actions** for CI/CD (lint + build + deploy)
- **GitHub Pages** for hosting

## Architecture

The codebase follows a three-layer architecture with strict separation of concerns:

1. **Game Logic** (`src/game/`) — Pure TypeScript, zero React imports. A central `gameReducer` handles all state transitions.
2. **Hooks** (`src/hooks/`) — Bridge between game logic and React. Each hook has a single responsibility (game loop, keyboard input, touch input, sounds, particles).
3. **Components** (`src/components/`) — Presentational React components with co-located CSS.

## Development

```bash
npm install
npm run dev       # Start dev server with HMR
npm run build     # Production build
npm run lint      # Run ESLint
```

## License

[MIT](LICENSE)
