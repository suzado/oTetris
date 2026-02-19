import { useEffect } from 'react';
import type { GameAction, GamePhase } from '../game/types';

export function useTouch(
  boardRef: React.RefObject<HTMLDivElement | null>,
  phase: GamePhase,
  dispatch: React.Dispatch<GameAction>,
) {
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;

    let startX = 0;
    let startY = 0;

    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (phase !== 'playing') return;
      e.preventDefault();
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const dx = endX - startX;
      const dy = endY - startY;
      const SWIPE_THRESHOLD = 30;
      const TAP_THRESHOLD = 10;

      if (Math.abs(dx) < TAP_THRESHOLD && Math.abs(dy) < TAP_THRESHOLD) {
        dispatch({ type: 'ROTATE_CW' });
      } else if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_THRESHOLD) {
        dispatch({ type: dx > 0 ? 'MOVE_RIGHT' : 'MOVE_LEFT' });
      } else if (dy > SWIPE_THRESHOLD) {
        dispatch({ type: 'HARD_DROP' });
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: false });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [boardRef, phase, dispatch]);
}
