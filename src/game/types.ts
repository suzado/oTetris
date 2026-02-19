export type RotationState = 0 | 1 | 2 | 3;

export type TetrominoType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';

export interface TetrominoDef {
  type: TetrominoType;
  color: string;
  shapes: boolean[][][];
}

export interface ActivePiece {
  type: TetrominoType;
  rotation: RotationState;
  row: number;
  col: number;
}

export type CellValue = string | null;

export type Board = CellValue[][];

export type GamePhase = 'idle' | 'playing' | 'paused' | 'gameOver';

export interface GameState {
  board: Board;
  activePiece: ActivePiece | null;
  nextPiece: TetrominoType;
  score: number;
  level: number;
  lines: number;
  phase: GamePhase;
  bag: TetrominoType[];
}

export type GameAction =
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'MOVE_LEFT' }
  | { type: 'MOVE_RIGHT' }
  | { type: 'MOVE_DOWN' }
  | { type: 'HARD_DROP' }
  | { type: 'ROTATE_CW' }
  | { type: 'ROTATE_CCW' }
  | { type: 'TICK' };
