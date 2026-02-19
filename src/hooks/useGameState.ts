import { useReducer, useCallback } from 'react';
import { gameReducer, createInitialState } from '../game/gameState';
import type { GameAction } from '../game/types';

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState);

  const start = useCallback(() => dispatch({ type: 'START' }), []);
  const pause = useCallback(() => dispatch({ type: 'PAUSE' }), []);
  const resume = useCallback(() => dispatch({ type: 'RESUME' }), []);
  const togglePause = useCallback(() => {
    if (state.phase === 'playing') dispatch({ type: 'PAUSE' });
    else if (state.phase === 'paused') dispatch({ type: 'RESUME' });
  }, [state.phase]);

  return { state, dispatch: dispatch as React.Dispatch<GameAction>, start, pause, resume, togglePause };
}
