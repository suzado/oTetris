import { useCallback, useRef } from 'react';
import type { GameState, GameAction } from '../game/types';
import { sounds } from '../game/sounds';

export function useSounds(
  state: GameState,
  rawDispatch: React.Dispatch<GameAction>,
): React.Dispatch<GameAction> {
  const prevRef = useRef(state);

  const dispatch = useCallback(
    (action: GameAction) => {
      const prev = prevRef.current;
      rawDispatch(action);

      // Action-based sounds (fired immediately on input)
      switch (action.type) {
        case 'MOVE_LEFT':
        case 'MOVE_RIGHT':
          sounds.move();
          break;
        case 'ROTATE_CW':
        case 'ROTATE_CCW':
          sounds.rotate();
          break;
        case 'HARD_DROP':
          sounds.hardDrop();
          break;
        default:
          break;
      }

      // We can't read new state here synchronously (React batches updates),
      // so state-based sounds are handled in the effect below.
      void prev;
    },
    [rawDispatch],
  );

  // State-based sounds: compare previous and current state
  const prev = prevRef.current;
  if (prev !== state) {
    if (state.lines > prev.lines) {
      const cleared = state.lines - prev.lines;
      sounds.lineClear(cleared);
    } else if (
      state.activePiece !== null &&
      prev.activePiece !== null &&
      state.activePiece.type !== prev.activePiece.type
    ) {
      // New piece spawned after lock (type changed = piece locked and new one appeared)
      sounds.lock();
    }

    if (state.level > prev.level) {
      sounds.levelUp();
    }

    if (state.phase === 'gameOver' && prev.phase !== 'gameOver') {
      sounds.gameOver();
    }

    prevRef.current = state;
  }

  return dispatch;
}
