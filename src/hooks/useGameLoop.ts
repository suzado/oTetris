import { useEffect, useRef } from 'react';
import { LEVEL_SPEEDS } from '../game/constants';
import type { GameAction, GamePhase } from '../game/types';

export function useGameLoop(
  level: number,
  phase: GamePhase,
  dispatch: React.Dispatch<GameAction>,
) {
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (phase !== 'playing') {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const speed = LEVEL_SPEEDS[Math.min(level, LEVEL_SPEEDS.length - 1)];
    intervalRef.current = window.setInterval(() => {
      dispatch({ type: 'TICK' });
    }, speed);

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [level, phase, dispatch]);
}
