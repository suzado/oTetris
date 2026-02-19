import { useRef } from 'react';
import { useGameState } from './hooks/useGameState';
import { useGameLoop } from './hooks/useGameLoop';
import { useKeyboard } from './hooks/useKeyboard';
import { useTouch } from './hooks/useTouch';
import { useSounds } from './hooks/useSounds';
import { useParticles } from './hooks/useParticles';
import { Board } from './components/Board';
import { NextPiece } from './components/NextPiece';
import { ScorePanel } from './components/ScorePanel';
import { TouchControls } from './components/TouchControls';
import { GameOverlay } from './components/GameOverlay';
import './App.css';

function App() {
  const { state, dispatch: rawDispatch, start, resume, togglePause } = useGameState();
  const { board, activePiece, nextPiece, score, level, lines, phase } = state;
  const dispatch = useSounds(state, rawDispatch);
  const { particles, removeParticle } = useParticles(state);
  const boardRef = useRef<HTMLDivElement>(null);

  useGameLoop(level, phase, dispatch);
  useKeyboard(phase, dispatch, togglePause);
  useTouch(boardRef, phase, dispatch);

  return (
    <div className="app">
      <div className="game-container">
        <Board ref={boardRef} board={board} activePiece={activePiece} particles={particles} onParticleDone={removeParticle} />
        <div className="side-panel">
          <NextPiece type={nextPiece} />
          <ScorePanel score={score} level={level} lines={lines} />
        </div>
      </div>
      <TouchControls phase={phase} dispatch={dispatch} togglePause={togglePause} />
      <GameOverlay phase={phase} score={score} onStart={start} onResume={resume} />
    </div>
  );
}

export default App;
