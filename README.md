# Tic Tac Toe

A responsive, two-player Tic Tac Toe game built with React and Vite. Play locally, review previous moves, jump back to an earlier board state, or start a new round.

## Features
- Two-player local gameplay (X and O)
- Winner detection across rows, columns and diagonals
- Draw detection and highlighted winning combination
- Move history with jump-to-move support
- Toggle move history order
- Undo the most recent move and start a new game
- Responsive layout and keyboard-accessible controls

## Getting started

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
git clone https://github.com/eshuthakurathi/Tic-Tac-Toe.git
cd Tic-Tac-Toe
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Rules

Players take turns placing their mark in an empty cell. The first player to make a continuous line of three marks horizontally, vertically, or diagonally wins. If all nine cells are filled without a winner, the round is a draw.

## Project structure

```text
Tic-Tac-Toe/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── main.jsx
```

## Tech stack
React 19, Vite 7, JavaScript and CSS. No backend or account is required.
