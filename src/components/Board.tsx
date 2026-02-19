import { useMemo, forwardRef } from 'react';
import type { Board as BoardType, ActivePiece, CellValue } from '../game/types';
import type { Particle } from '../hooks/useParticles';
import { BOARD_ROWS, BOARD_COLS } from '../game/constants';
import { getPieceCells, getGhostPosition } from '../game/board';
import { TETROMINOES } from '../game/tetrominoes';
import { Cell } from './Cell';
import { Particles } from './Particles';
import './Board.css';

interface BoardProps {
  board: BoardType;
  activePiece: ActivePiece | null;
  particles: Particle[];
  onParticleDone: (id: number) => void;
}

export const Board = forwardRef<HTMLDivElement, BoardProps>(function Board(
  { board, activePiece, particles, onParticleDone },
  ref,
) {
  const { displayBoard, ghostCells } = useMemo(() => {
    const display: CellValue[][] = board.map((row) => [...row]);
    const ghosts = new Set<string>();

    if (activePiece) {
      // Ghost piece
      const ghost = getGhostPosition(board, activePiece);
      if (ghost.row !== activePiece.row) {
        for (const { row, col } of getPieceCells(ghost)) {
          if (row >= 0 && row < BOARD_ROWS && col >= 0 && col < BOARD_COLS) {
            ghosts.add(`${row},${col}`);
          }
        }
      }

      // Active piece (overwrites ghost if overlapping)
      const color = TETROMINOES[activePiece.type].color;
      for (const { row, col } of getPieceCells(activePiece)) {
        if (row >= 0 && row < BOARD_ROWS && col >= 0 && col < BOARD_COLS) {
          display[row][col] = color;
          ghosts.delete(`${row},${col}`);
        }
      }
    }

    return { displayBoard: display, ghostCells: ghosts };
  }, [board, activePiece]);

  const ghostColor = activePiece ? TETROMINOES[activePiece.type].color : null;

  return (
    <div className="board-wrapper" ref={ref}>
      <div className="board">
        {displayBoard.flatMap((row, r) =>
          row.map((cell, c) => {
            const isGhost = ghostCells.has(`${r},${c}`);
            return (
              <Cell
                key={`${r}-${c}`}
                color={isGhost ? ghostColor : cell}
                ghost={isGhost}
              />
            );
          }),
        )}
      </div>
      <Particles particles={particles} onDone={onParticleDone} />
    </div>
  );
});
