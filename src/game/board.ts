import type { Board, ActivePiece, CellValue } from './types';
import { BOARD_ROWS, BOARD_COLS } from './constants';
import { TETROMINOES } from './tetrominoes';

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_ROWS }, () =>
    Array<CellValue>(BOARD_COLS).fill(null),
  );
}

export function getPieceCells(piece: ActivePiece): { row: number; col: number }[] {
  const shape = TETROMINOES[piece.type].shapes[piece.rotation];
  const cells: { row: number; col: number }[] = [];
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c]) {
        cells.push({ row: piece.row + r, col: piece.col + c });
      }
    }
  }
  return cells;
}

export function isValidPosition(board: Board, piece: ActivePiece): boolean {
  const cells = getPieceCells(piece);
  return cells.every(
    ({ row, col }) =>
      row >= 0 &&
      row < BOARD_ROWS &&
      col >= 0 &&
      col < BOARD_COLS &&
      board[row][col] === null,
  );
}

export function lockPiece(board: Board, piece: ActivePiece): Board {
  const newBoard = board.map((row) => [...row]);
  const color = TETROMINOES[piece.type].color;
  for (const { row, col } of getPieceCells(piece)) {
    if (row >= 0 && row < BOARD_ROWS) {
      newBoard[row][col] = color;
    }
  }
  return newBoard;
}

export function clearLines(board: Board): { board: Board; linesCleared: number } {
  const remaining = board.filter((row) => row.some((cell) => cell === null));
  const linesCleared = BOARD_ROWS - remaining.length;
  const emptyRows: CellValue[][] = Array.from({ length: linesCleared }, () =>
    Array<CellValue>(BOARD_COLS).fill(null),
  );
  return {
    board: [...emptyRows, ...remaining],
    linesCleared,
  };
}

export function getGhostPosition(board: Board, piece: ActivePiece): ActivePiece {
  let ghost = { ...piece };
  while (isValidPosition(board, { ...ghost, row: ghost.row + 1 })) {
    ghost = { ...ghost, row: ghost.row + 1 };
  }
  return ghost;
}
