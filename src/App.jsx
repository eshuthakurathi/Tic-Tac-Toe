import { useMemo, useState } from 'react';
import './App.css';

const WINNING_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function getResult(squares) {
  for (const line of WINNING_LINES) {
    const [a,b,c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) return { winner: squares[a], line };
  }
  return { winner: null, line: null };
}

function Square({ value, onClick, highlighted, disabled, index }) {
  return <button type="button" className={"square " + (value ? "square-" + value.toLowerCase() : "") + (highlighted ? " highlighted" : "")} onClick={onClick} disabled={disabled} aria-label={"Cell " + (index + 1) + (value ? ", " + value : ", empty")}>{value}</button>;
}

function Board({ squares, onSquareClick, winningLine, disabled }) {
  return <div className="board" role="group" aria-label="Tic tac toe board">
    {squares.map((value, index) => <Square key={index} index={index} value={value} onClick={() => onSquareClick(index)} highlighted={Boolean(winningLine?.includes(index))} disabled={disabled || Boolean(value)} />)}
  </div>;
}

export default function App() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const squares = history[currentMove];
  const xIsNext = currentMove % 2 === 0;
  const { winner, line } = useMemo(() => getResult(squares), [squares]);
  const isDraw = !winner && squares.every(Boolean);
  const gameOver = Boolean(winner || isDraw);

  function handleSquareClick(index) {
    if (gameOver || squares[index]) return;
    const nextSquares = [...squares];
    nextSquares[index] = xIsNext ? 'X' : 'O';
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function restartGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
    setIsAscending(true);
  }

  const status = winner ? "Player " + winner + " wins!" : isDraw ? "It's a draw!" : "Player " + (xIsNext ? "X" : "O") + "'s turn";
  const moves = history.map((_, move) => ({ move, label: move === 0 ? "Game start" : "Move " + move }));
  const orderedMoves = isAscending ? moves : [...moves].reverse();

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="./" aria-label="Tic Tac Toe home">TIC<span>·</span>TAC<span>·</span>TOE</a>
      <span className="topbar-note">THE CLASSIC, REPLAYED</span>
    </header>
    <section className="intro">
      <p className="eyebrow">A LITTLE FRIENDLY COMPETITION</p>
      <h1>Three in a row.<br /><em>One winner.</em></h1>
      <p className="intro-copy">Take turns, make your move, and try to own the grid.</p>
    </section>
    <section className="game-layout" aria-label="Game area">
      <div className="game-panel">
        <div className="panel-topline"><span>THE BOARD</span><span>ROUND 01</span></div>
        <div className={"status-card" + (winner ? " status-winner" : "") + (isDraw ? " status-draw" : "")} aria-live="polite">
          <span className="turn-symbol">{winner || (isDraw ? "＝" : xIsNext ? "X" : "O")}</span>
          <div><p className="status-label">{gameOver ? "ROUND COMPLETE" : "CURRENT TURN"}</p><h2>{status}</h2></div>
        </div>
        <Board squares={squares} onSquareClick={handleSquareClick} winningLine={line} disabled={gameOver} />
        <div className="game-actions">
          <button className="button button-primary" type="button" onClick={restartGame}>New game <span aria-hidden="true">↻</span></button>
          <button className="button button-secondary" type="button" onClick={() => setCurrentMove(move => Math.max(0, move - 1))} disabled={currentMove === 0}>Undo move <span aria-hidden="true">↶</span></button>
        </div>
        <p className="game-hint">A winning line lights up when the round is over.</p>
      </div>
      <aside className="history-panel">
        <div className="history-heading"><div><p className="eyebrow">YOUR PLAY-BY-PLAY</p><h2>Move history</h2></div><span className="move-count">{currentMove}/9</span></div>
        <button className="sort-button" type="button" onClick={() => setIsAscending(value => !value)}>{isAscending ? "Oldest first ↑" : "Newest first ↓"}</button>
        <ol className="move-list">
          {orderedMoves.map(({ move, label }) => <li key={move}><button type="button" className={"move-item" + (move === currentMove ? " move-current" : "")} onClick={() => setCurrentMove(move)} aria-current={move === currentMove ? "step" : undefined}><span className="move-index">{String(move).padStart(2, "0")}</span><span>{label}</span>{move === currentMove && <span className="move-here">YOU ARE HERE</span>}</button></li>)}
        </ol>
        <div className="rules-note"><span className="rules-icon">i</span><p><strong>Quick rule</strong>Get three of your marks in a straight line — horizontal, vertical or diagonal — to win.</p></div>
      </aside>
    </section>
    <footer className="footer"><span>TIC·TAC·TOE</span><span>MADE FOR YOUR NEXT REMATCH</span></footer>
  </main>;
}
