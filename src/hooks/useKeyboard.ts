import { useEffect } from 'react';
import type { GameAction, GamePhase } from '../game/types';

const KEY_MAP: Record<string, GameAction['type']> = {
  ArrowLeft: 'MOVE_LEFT',
  ArrowRight: 'MOVE_RIGHT',
  ArrowDown: 'MOVE_DOWN',
  ArrowUp: 'ROTATE_CW',
  ' ': 'HARD_DROP',
  z: 'ROTATE_CCW',
  Z: 'ROTATE_CCW',
};

export function useKeyboard(
  phase: GamePhase,
  dispatch: React.Dispatch<GameAction>,
  togglePause: () => void,
) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        togglePause();
        return;
      }
      if (phase !== 'playing') return;
      const actionType = KEY_MAP[e.key];
      if (actionType) {
        e.preventDefault();
        dispatch({ type: actionType } as GameAction);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [phase, dispatch, togglePause]);
}
