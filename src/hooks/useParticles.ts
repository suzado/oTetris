import { useRef, useState, useCallback, useEffect } from 'react';
import type { GameState } from '../game/types';

export interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
}

let nextId = 0;

export function useParticles(state: GameState) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const prevRef = useRef(state);

  // Detect lock: activePiece changed type (new piece spawned) or became null (game over after lock)
  const prev = prevRef.current;
  if (prev !== state) {
    const pieceLocked =
      prev.phase === 'playing' &&
      prev.activePiece !== null &&
      (
        (state.activePiece !== null && state.activePiece.type !== prev.activePiece.type) ||
        (state.activePiece === null && state.phase === 'gameOver')
      );

    if (pieceLocked && prev.activePiece) {
      const newParticles: Particle[] = [];
      const BOARD_COLS = 10;
      const BOARD_ROWS = state.board.length;

      // Find newly locked cells
      const lockedCells = new Set<string>();
      for (let r = 0; r < BOARD_ROWS; r++) {
        for (let c = 0; c < BOARD_COLS; c++) {
          if (state.board[r][c] !== null && prev.board[r][c] === null) {
            lockedCells.add(`${r},${c}`);
          }
        }
      }

      // Only emit particles from contact cells:
      // cells that sit on the floor or on top of a non-piece cell below
      for (const key of lockedCells) {
        const [r, c] = key.split(',').map(Number);
        const isFloor = r === BOARD_ROWS - 1;
        const cellBelow = r < BOARD_ROWS - 1 ? `${r + 1},${c}` : null;
        const restingOnLocked = cellBelow !== null
          && state.board[r + 1][c] !== null
          && !lockedCells.has(cellBelow);

        if (isFloor || restingOnLocked) {
          const color = state.board[r][c]!;
          const count = 4 + Math.floor(Math.random() * 4);
          for (let i = 0; i < count; i++) {
            newParticles.push({
              id: nextId++,
              x: c,
              y: r + 0.9, // bottom edge of cell
              color,
            });
          }
        }
      }

      // Extra particles for line clears
      if (state.lines > prev.lines) {
        const cleared = state.lines - prev.lines;
        for (let i = 0; i < cleared * 8; i++) {
          newParticles.push({
            id: nextId++,
            x: Math.random() * BOARD_COLS,
            y: BOARD_ROWS - 1 - Math.floor(Math.random() * 4),
            color: '#fff',
          });
        }
      }

      if (newParticles.length > 0) {
        setParticles((p) => [...p, ...newParticles]);
      }
    }
    prevRef.current = state;
  }

  const removeParticle = useCallback((id: number) => {
    setParticles((p) => p.filter((particle) => particle.id !== id));
  }, []);

  // Safety cleanup: remove all particles if too many accumulate
  useEffect(() => {
    if (particles.length > 200) {
      setParticles((p) => p.slice(-60));
    }
  }, [particles.length]);

  return { particles, removeParticle };
}
