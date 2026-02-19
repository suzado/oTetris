import { useRef, useCallback } from 'react';
import type { GameAction, GamePhase } from '../game/types';
import './TouchControls.css';

interface TouchControlsProps {
  phase: GamePhase;
  dispatch: React.Dispatch<GameAction>;
  togglePause: () => void;
}

export function TouchControls({ phase, dispatch, togglePause }: TouchControlsProps) {
  const repeatRef = useRef<number | null>(null);

  const stopRepeat = useCallback(() => {
    if (repeatRef.current !== null) {
      clearInterval(repeatRef.current);
      repeatRef.current = null;
    }
  }, []);

  const handleTouch = useCallback(
    (actionType: GameAction['type'], repeatable = false) =>
      (e: React.TouchEvent) => {
        e.preventDefault();
        if (phase !== 'playing') return;
        dispatch({ type: actionType } as GameAction);
        if (repeatable) {
          stopRepeat();
          repeatRef.current = window.setInterval(() => {
            dispatch({ type: actionType } as GameAction);
          }, 100);
        }
      },
    [phase, dispatch, stopRepeat],
  );

  return (
    <div className="touch-controls">
      <div className="touch-row">
        <button
          className="touch-btn"
          onTouchStart={handleTouch('ROTATE_CCW')}
          onTouchEnd={stopRepeat}
          onTouchCancel={stopRepeat}
        >
          &#8634;
        </button>
        <button
          className="touch-btn"
          onTouchStart={handleTouch('ROTATE_CW')}
          onTouchEnd={stopRepeat}
          onTouchCancel={stopRepeat}
        >
          &#8635;
        </button>
        <button className="touch-btn touch-btn-sm" onTouchStart={(e) => { e.preventDefault(); togglePause(); }}>
          | |
        </button>
      </div>
      <div className="touch-row">
        <button
          className="touch-btn"
          onTouchStart={handleTouch('MOVE_LEFT', true)}
          onTouchEnd={stopRepeat}
          onTouchCancel={stopRepeat}
        >
          &#9664;
        </button>
        <button
          className="touch-btn"
          onTouchStart={handleTouch('MOVE_DOWN', true)}
          onTouchEnd={stopRepeat}
          onTouchCancel={stopRepeat}
        >
          &#9660;
        </button>
        <button
          className="touch-btn"
          onTouchStart={handleTouch('MOVE_RIGHT', true)}
          onTouchEnd={stopRepeat}
          onTouchCancel={stopRepeat}
        >
          &#9654;
        </button>
      </div>
      <div className="touch-row">
        <button
          className="touch-btn touch-btn-wide"
          onTouchStart={handleTouch('HARD_DROP')}
          onTouchEnd={stopRepeat}
          onTouchCancel={stopRepeat}
        >
          &#10515; DROP
        </button>
      </div>
    </div>
  );
}
