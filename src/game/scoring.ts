import { SCORE_TABLE, LINES_PER_LEVEL, HARD_DROP_SCORE, SOFT_DROP_SCORE } from './constants';

export function calculateLineScore(linesCleared: number, level: number): number {
  if (linesCleared === 0) return 0;
  return (SCORE_TABLE[linesCleared] ?? 0) * (level + 1);
}

export function calculateLevel(totalLines: number): number {
  return Math.floor(totalLines / LINES_PER_LEVEL);
}

export function calculateDropScore(rowsDropped: number, isHardDrop: boolean): number {
  return rowsDropped * (isHardDrop ? HARD_DROP_SCORE : SOFT_DROP_SCORE);
}
