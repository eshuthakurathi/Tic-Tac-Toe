# Tic Tac Toe

A clean, responsive two-player Tic Tac Toe game built with React and Vite. The interface keeps the focus on the board and move history, with a compact layout designed to fit comfortably on screen.

## Features

- Local two-player gameplay for X and O
- Win detection across all rows, columns and diagonals
- Draw detection
- Highlighted winning combination
- Move history with the ability to revisit any previous move
- Switch between oldest-first and newest-first history
- Undo the previous move
- Start a new game at any time
- Responsive layout for desktop and mobile screens
- Accessible button labels and visible keyboard focus states

## Getting started

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
git clone https://github.com/eshuthakurathi/Tic-Tac-Toe.git
cd Tic-Tac-Toe
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## How to play

1. Player X makes the first move by selecting an empty square.
2. Player O takes the next turn.
3. Players continue alternating turns.
4. The first player to place three marks in a horizontal, vertical, or diagonal line wins.
5. If all nine squares are filled without a winner, the game ends in a draw.

Use **Undo move** to return to the previous move, select an item in **Move history** to revisit a board state, or choose **New game** to reset the round.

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

- React 19
- Vite 7
- JavaScript
- CSS

This is a frontend-only project. No backend, database, or account is required.
