import type { TetrominoDef, TetrominoType } from './types';

const I_SHAPES: boolean[][][] = [
  [
    [false, false, false, false],
    [true,  true,  true,  true],
    [false, false, false, false],
    [false, false, false, false],
  ],
  [
    [false, false, true,  false],
    [false, false, true,  false],
    [false, false, true,  false],
    [false, false, true,  false],
  ],
  [
    [false, false, false, false],
    [false, false, false, false],
    [true,  true,  true,  true],
    [false, false, false, false],
  ],
  [
    [false, true,  false, false],
    [false, true,  false, false],
    [false, true,  false, false],
    [false, true,  false, false],
  ],
];

const O_SHAPES: boolean[][][] = [
  [
    [false, true, true],
    [false, true, true],
    [false, false, false],
  ],
  [
    [false, true, true],
    [false, true, true],
    [false, false, false],
  ],
  [
    [false, true, true],
    [false, true, true],
    [false, false, false],
  ],
  [
    [false, true, true],
    [false, true, true],
    [false, false, false],
  ],
];

const T_SHAPES: boolean[][][] = [
  [
    [false, true, false],
    [true,  true, true],
    [false, false, false],
  ],
  [
    [false, true, false],
    [false, true, true],
    [false, true, false],
  ],
  [
    [false, false, false],
    [true,  true, true],
    [false, true, false],
  ],
  [
    [false, true, false],
    [true,  true, false],
    [false, true, false],
  ],
];

const S_SHAPES: boolean[][][] = [
  [
    [false, true, true],
    [true,  true, false],
    [false, false, false],
  ],
  [
    [false, true, false],
    [false, true, true],
    [false, false, true],
  ],
  [
    [false, false, false],
    [false, true, true],
    [true,  true, false],
  ],
  [
    [true,  false, false],
    [true,  true,  false],
    [false, true,  false],
  ],
];

const Z_SHAPES: boolean[][][] = [
  [
    [true,  true, false],
    [false, true, true],
    [false, false, false],
  ],
  [
    [false, false, true],
    [false, true, true],
    [false, true, false],
  ],
  [
    [false, false, false],
    [true,  true, false],
    [false, true, true],
  ],
  [
    [false, true, false],
    [true,  true, false],
    [true,  false, false],
  ],
];

const J_SHAPES: boolean[][][] = [
  [
    [true,  false, false],
    [true,  true,  true],
    [false, false, false],
  ],
  [
    [false, true, true],
    [false, true, false],
    [false, true, false],
  ],
  [
    [false, false, false],
    [true,  true,  true],
    [false, false, true],
  ],
  [
    [false, true, false],
    [false, true, false],
    [true,  true, false],
  ],
];

const L_SHAPES: boolean[][][] = [
  [
    [false, false, true],
    [true,  true,  true],
    [false, false, false],
  ],
  [
    [false, true, false],
    [false, true, false],
    [false, true, true],
  ],
  [
    [false, false, false],
    [true,  true,  true],
    [true,  false, false],
  ],
  [
    [true,  true, false],
    [false, true, false],
    [false, true, false],
  ],
];

export const TETROMINOES: Record<TetrominoType, TetrominoDef> = {
  I: { type: 'I', color: '#00f0f0', shapes: I_SHAPES },
  O: { type: 'O', color: '#f0f000', shapes: O_SHAPES },
  T: { type: 'T', color: '#a000f0', shapes: T_SHAPES },
  S: { type: 'S', color: '#00f000', shapes: S_SHAPES },
  Z: { type: 'Z', color: '#f00000', shapes: Z_SHAPES },
  J: { type: 'J', color: '#0000f0', shapes: J_SHAPES },
  L: { type: 'L', color: '#f0a000', shapes: L_SHAPES },
};

export function createBag(): TetrominoType[] {
  const bag: TetrominoType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag;
}
