import type { RotationState, TetrominoType } from './types';

type KickKey =
  | '0->1' | '1->0' | '1->2' | '2->1'
  | '2->3' | '3->2' | '3->0' | '0->3';
type KickTable = Record<KickKey, [number, number][]>;

// JLSTZ wall kick offsets: [col_offset, row_offset] (positive row = up in SRS)
const JLSTZ_KICKS: KickTable = {
  '0->1': [[ 0, 0], [-1, 0], [-1, 1], [ 0,-2], [-1,-2]],
  '1->0': [[ 0, 0], [ 1, 0], [ 1,-1], [ 0, 2], [ 1, 2]],
  '1->2': [[ 0, 0], [ 1, 0], [ 1,-1], [ 0, 2], [ 1, 2]],
  '2->1': [[ 0, 0], [-1, 0], [-1, 1], [ 0,-2], [-1,-2]],
  '2->3': [[ 0, 0], [ 1, 0], [ 1, 1], [ 0,-2], [ 1,-2]],
  '3->2': [[ 0, 0], [-1, 0], [-1,-1], [ 0, 2], [-1, 2]],
  '3->0': [[ 0, 0], [-1, 0], [-1,-1], [ 0, 2], [-1, 2]],
  '0->3': [[ 0, 0], [ 1, 0], [ 1, 1], [ 0,-2], [ 1,-2]],
};

// I-piece wall kick offsets
const I_KICKS: KickTable = {
  '0->1': [[ 0, 0], [-2, 0], [ 1, 0], [-2,-1], [ 1, 2]],
  '1->0': [[ 0, 0], [ 2, 0], [-1, 0], [ 2, 1], [-1,-2]],
  '1->2': [[ 0, 0], [-1, 0], [ 2, 0], [-1, 2], [ 2,-1]],
  '2->1': [[ 0, 0], [ 1, 0], [-2, 0], [ 1,-2], [-2, 1]],
  '2->3': [[ 0, 0], [ 2, 0], [-1, 0], [ 2, 1], [-1,-2]],
  '3->2': [[ 0, 0], [-2, 0], [ 1, 0], [-2,-1], [ 1, 2]],
  '3->0': [[ 0, 0], [ 1, 0], [-2, 0], [ 1,-2], [-2, 1]],
  '0->3': [[ 0, 0], [-1, 0], [ 2, 0], [-1, 2], [ 2,-1]],
};

export function getKickOffsets(
  pieceType: TetrominoType,
  fromRotation: RotationState,
  toRotation: RotationState,
): [number, number][] {
  if (pieceType === 'O') return [[0, 0]];
  const key = `${fromRotation}->${toRotation}` as KickKey;
  return pieceType === 'I' ? I_KICKS[key] : JLSTZ_KICKS[key];
}
