import type { GamePhase } from '../game/types';
import './GameOverlay.css';

interface GameOverlayProps {
  phase: GamePhase;
  score: number;
  onStart: () => void;
  onResume: () => void;
}

export function GameOverlay({ phase, score, onStart, onResume }: GameOverlayProps) {
  if (phase === 'playing') return null;

  return (
    <div className="overlay">
      <div className="overlay-content">
        {phase === 'idle' && (
          <>
            <h1 className="overlay-title">TETRIS</h1>
            <p className="overlay-hint">
              Arrow keys to move, Up to rotate, Space to drop
            </p>
            <button className="overlay-btn" onClick={onStart}>
              Start Game
            </button>
          </>
        )}
        {phase === 'paused' && (
          <>
            <h2 className="overlay-title">PAUSED</h2>
            <button className="overlay-btn" onClick={onResume}>
              Resume
            </button>
          </>
        )}
        {phase === 'gameOver' && (
          <>
            <h2 className="overlay-title">GAME OVER</h2>
            <p className="overlay-score">Score: {score.toLocaleString()}</p>
            <button className="overlay-btn" onClick={onStart}>
              Play Again
            </button>
          </>
        )}
      </div>
    </div>
  );
}
