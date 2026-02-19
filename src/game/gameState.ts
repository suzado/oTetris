import type { GameState, GameAction, ActivePiece, RotationState, TetrominoType } from './types';
import { createEmptyBoard, isValidPosition, lockPiece, clearLines } from './board';
import { TETROMINOES, createBag } from './tetrominoes';
import { getKickOffsets } from './wallKick';
import { calculateLineScore, calculateLevel, calculateDropScore } from './scoring';
import { BOARD_COLS } from './constants';

export function createInitialState(): GameState {
  return {
    board: createEmptyBoard(),
    activePiece: null,
    nextPiece: 'T',
    score: 0,
    level: 0,
    lines: 0,
    phase: 'idle',
    bag: [],
  };
}

function spawnPiece(type: TetrominoType): ActivePiece {
  const shape = TETROMINOES[type].shapes[0];
  const pieceWidth = shape[0].length;
  return {
    type,
    rotation: 0,
    row: 0,
    col: Math.floor((BOARD_COLS - pieceWidth) / 2),
  };
}

function drawFromBag(bag: TetrominoType[]): { piece: TetrominoType; bag: TetrominoType[] } {
  let newBag = [...bag];
  if (newBag.length === 0) newBag = createBag();
  const piece = newBag.pop()!;
  return { piece, bag: newBag };
}

function lockAndSpawn(state: GameState): GameState {
  if (!state.activePiece) return state;

  let board = lockPiece(state.board, state.activePiece);
  const { board: clearedBoard, linesCleared } = clearLines(board);
  board = clearedBoard;

  const lineScore = calculateLineScore(linesCleared, state.level);
  const totalLines = state.lines + linesCleared;
  const newLevel = calculateLevel(totalLines);

  const { piece: nextNextType, bag: newBag } = drawFromBag(state.bag);
  const newActive = spawnPiece(state.nextPiece);

  if (!isValidPosition(board, newActive)) {
    return {
      ...state,
      board,
      activePiece: null,
      score: state.score + lineScore,
      lines: totalLines,
      level: newLevel,
      phase: 'gameOver',
      bag: newBag,
    };
  }

  return {
    ...state,
    board,
    activePiece: newActive,
    nextPiece: nextNextType,
    score: state.score + lineScore,
    lines: totalLines,
    level: newLevel,
    bag: newBag,
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START': {
      const bag1 = createBag();
      const { piece: firstType, bag: bag2 } = drawFromBag(bag1);
      const { piece: nextType, bag: bag3 } = drawFromBag(bag2);
      const activePiece = spawnPiece(firstType);
      return {
        ...createInitialState(),
        phase: 'playing',
        activePiece,
        nextPiece: nextType,
        bag: bag3,
      };
    }

    case 'PAUSE':
      if (state.phase !== 'playing') return state;
      return { ...state, phase: 'paused' };

    case 'RESUME':
      if (state.phase !== 'paused') return state;
      return { ...state, phase: 'playing' };

    case 'MOVE_LEFT':
    case 'MOVE_RIGHT': {
      if (state.phase !== 'playing' || !state.activePiece) return state;
      const dir = action.type === 'MOVE_LEFT' ? -1 : 1;
      const moved: ActivePiece = { ...state.activePiece, col: state.activePiece.col + dir };
      if (!isValidPosition(state.board, moved)) return state;
      return { ...state, activePiece: moved };
    }

    case 'MOVE_DOWN': {
      if (state.phase !== 'playing' || !state.activePiece) return state;
      const dropped: ActivePiece = { ...state.activePiece, row: state.activePiece.row + 1 };
      if (isValidPosition(state.board, dropped)) {
        return {
          ...state,
          activePiece: dropped,
          score: state.score + calculateDropScore(1, false),
        };
      }
      return lockAndSpawn(state);
    }

    case 'HARD_DROP': {
      if (state.phase !== 'playing' || !state.activePiece) return state;
      let piece = { ...state.activePiece };
      let rowsDropped = 0;
      while (isValidPosition(state.board, { ...piece, row: piece.row + 1 })) {
        piece = { ...piece, row: piece.row + 1 };
        rowsDropped++;
      }
      return lockAndSpawn({
        ...state,
        activePiece: piece,
        score: state.score + calculateDropScore(rowsDropped, true),
      });
    }

    case 'ROTATE_CW':
    case 'ROTATE_CCW': {
      if (state.phase !== 'playing' || !state.activePiece) return state;
      const piece = state.activePiece;
      const dir = action.type === 'ROTATE_CW' ? 1 : -1;
      const newRotation = (((piece.rotation + dir) % 4 + 4) % 4) as RotationState;
      const kicks = getKickOffsets(piece.type, piece.rotation, newRotation);
      for (const [dx, dy] of kicks) {
        const kicked: ActivePiece = {
          ...piece,
          rotation: newRotation,
          col: piece.col + dx,
          row: piece.row - dy,
        };
        if (isValidPosition(state.board, kicked)) {
          return { ...state, activePiece: kicked };
        }
      }
      return state;
    }

    case 'TICK': {
      if (state.phase !== 'playing' || !state.activePiece) return state;
      const dropped: ActivePiece = { ...state.activePiece, row: state.activePiece.row + 1 };
      if (isValidPosition(state.board, dropped)) {
        return { ...state, activePiece: dropped };
      }
      return lockAndSpawn(state);
    }

    default:
      return state;
  }
}
