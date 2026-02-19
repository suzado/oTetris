import { useMemo } from 'react';
import type { TetrominoType } from '../game/types';
import { TETROMINOES } from '../game/tetrominoes';
import { Cell } from './Cell';
import './NextPiece.css';

interface NextPieceProps {
  type: TetrominoType;
}

export function NextPiece({ type }: NextPieceProps) {
  const { grid, cols } = useMemo(() => {
    const shape = TETROMINOES[type].shapes[0];
    const color = TETROMINOES[type].color;
    const rows = shape.length;
    const c = shape[0].length;
    const grid: (string | null)[][] = [];
    for (let r = 0; r < rows; r++) {
      const row: (string | null)[] = [];
      for (let col = 0; col < c; col++) {
        row.push(shape[r][col] ? color : null);
      }
      grid.push(row);
    }
    return { grid, cols: c };
  }, [type]);

  return (
    <div className="next-piece">
      <div className="next-piece-label">NEXT</div>
      <div
        className="next-piece-grid"
        style={{ gridTemplateColumns: `repeat(${cols}, var(--cell-size-sm))` }}
      >
        {grid.flat().map((cell, i) => (
          <Cell key={i} color={cell} />
        ))}
      </div>
    </div>
  );
}
