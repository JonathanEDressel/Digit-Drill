import { colors } from './theme';

// ─── Operation type enum ───────────────────────────────────────────────────────
export type OperationType =
  | 'ADD'
  | 'SUB'
  | 'MULT'
  | 'DIV'
  | 'SQ'
  | 'CUBE'
  | 'SQRT'
  | 'EXP'
  | 'PEMDAS'
  | 'FRAC'
  | 'DEC'
  | 'PCT';

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

// ─── Difficulty configuration per operation ────────────────────────────────────
export interface DifficultyConfig {
  minDigits: number;
  maxDigits: number;
  allowNegatives: boolean;
  requiresCarry: boolean;
  minValue?: number;
  maxValue?: number;
}

export interface OperationConfig {
  type: OperationType;
  label: string;
  symbol: string;
  description: string;
  color: string;
  isPremium: boolean; // false = available on free tier
  difficulty: Record<Difficulty, DifficultyConfig>;
}

export const OPERATIONS: Record<OperationType, OperationConfig> = {
  ADD: {
    type: 'ADD',
    label: 'Addition',
    symbol: '+',
    description: 'Add two numbers together',
    color: colors.opAdd,
    isPremium: false,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 2, allowNegatives: false, requiresCarry: false },
      MEDIUM: { minDigits: 2, maxDigits: 3, allowNegatives: false, requiresCarry: true },
      HARD:   { minDigits: 3, maxDigits: 4, allowNegatives: true,  requiresCarry: true },
    },
  },
  SUB: {
    type: 'SUB',
    label: 'Subtraction',
    symbol: '−',
    description: 'Subtract one number from another',
    color: colors.opSub,
    isPremium: false,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 2, allowNegatives: false, requiresCarry: false },
      MEDIUM: { minDigits: 2, maxDigits: 3, allowNegatives: false, requiresCarry: true },
      HARD:   { minDigits: 3, maxDigits: 4, allowNegatives: true,  requiresCarry: true },
    },
  },
  MULT: {
    type: 'MULT',
    label: 'Multiplication',
    symbol: '×',
    description: 'Multiply two numbers',
    color: colors.opMult,
    isPremium: false,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false, maxValue: 10 },
      MEDIUM: { minDigits: 1, maxDigits: 2, allowNegatives: false, requiresCarry: true,  maxValue: 50 },
      HARD:   { minDigits: 2, maxDigits: 2, allowNegatives: false, requiresCarry: true },
    },
  },
  DIV: {
    type: 'DIV',
    label: 'Division',
    symbol: '÷',
    description: 'Divide one number by another',
    color: colors.opDiv,
    isPremium: false,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false },
      MEDIUM: { minDigits: 1, maxDigits: 2, allowNegatives: false, requiresCarry: false },
      HARD:   { minDigits: 2, maxDigits: 3, allowNegatives: false, requiresCarry: false },
    },
  },
  SQ: {
    type: 'SQ',
    label: 'Squares',
    symbol: 'n²',
    description: 'Calculate the square of a number',
    color: colors.opSq,
    isPremium: false,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false, maxValue: 10 },
      MEDIUM: { minDigits: 1, maxDigits: 2, allowNegatives: false, requiresCarry: false, maxValue: 20 },
      HARD:   { minDigits: 2, maxDigits: 2, allowNegatives: false, requiresCarry: false, maxValue: 50 },
    },
  },
  CUBE: {
    type: 'CUBE',
    label: 'Cubes',
    symbol: 'n³',
    description: 'Calculate the cube of a number',
    color: colors.opCube,
    isPremium: true,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false, maxValue: 5 },
      MEDIUM: { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false, maxValue: 10 },
      HARD:   { minDigits: 1, maxDigits: 2, allowNegatives: false, requiresCarry: false, maxValue: 15 },
    },
  },
  SQRT: {
    type: 'SQRT',
    label: 'Square Root',
    symbol: '√',
    description: 'Find the square root of a number',
    color: colors.opSqrt,
    isPremium: true,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false },
      MEDIUM: { minDigits: 2, maxDigits: 3, allowNegatives: false, requiresCarry: false },
      HARD:   { minDigits: 3, maxDigits: 4, allowNegatives: false, requiresCarry: false },
    },
  },
  EXP: {
    type: 'EXP',
    label: 'Exponents',
    symbol: 'aⁿ',
    description: 'Raise a number to a given power',
    color: colors.opExp,
    isPremium: true,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false, maxValue: 8 },
      MEDIUM: { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false, maxValue: 10 },
      HARD:   { minDigits: 1, maxDigits: 2, allowNegatives: false, requiresCarry: false },
    },
  },
  PEMDAS: {
    type: 'PEMDAS',
    label: 'Order of Ops',
    symbol: '( )',
    description: 'Multi-step expressions with mixed operations',
    color: colors.opPemdas,
    isPremium: true,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false },
      MEDIUM: { minDigits: 1, maxDigits: 2, allowNegatives: false, requiresCarry: false },
      HARD:   { minDigits: 2, maxDigits: 2, allowNegatives: true,  requiresCarry: true },
    },
  },
  FRAC: {
    type: 'FRAC',
    label: 'Fractions',
    symbol: 'a/b',
    description: 'Add, subtract and simplify fractions',
    color: colors.opFrac,
    isPremium: true,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false, maxValue: 10 },
      MEDIUM: { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false, maxValue: 20 },
      HARD:   { minDigits: 1, maxDigits: 2, allowNegatives: true,  requiresCarry: false },
    },
  },
  DEC: {
    type: 'DEC',
    label: 'Decimals',
    symbol: '0.x',
    description: 'Operations involving decimal numbers',
    color: colors.opDec,
    isPremium: true,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 1, allowNegatives: false, requiresCarry: false },
      MEDIUM: { minDigits: 2, maxDigits: 2, allowNegatives: false, requiresCarry: true },
      HARD:   { minDigits: 2, maxDigits: 3, allowNegatives: true,  requiresCarry: true },
    },
  },
  PCT: {
    type: 'PCT',
    label: 'Percentages',
    symbol: '%',
    description: 'Calculate percentages and percentage change',
    color: colors.opPct,
    isPremium: true,
    difficulty: {
      EASY:   { minDigits: 1, maxDigits: 2, allowNegatives: false, requiresCarry: false, maxValue: 100 },
      MEDIUM: { minDigits: 2, maxDigits: 3, allowNegatives: false, requiresCarry: false },
      HARD:   { minDigits: 3, maxDigits: 4, allowNegatives: false, requiresCarry: false },
    },
  },
};

// Free-tier operations (5 of 12)
export const FREE_OPERATIONS: OperationType[] = ['ADD', 'SUB', 'MULT', 'DIV', 'SQ'];
export const ALL_OPERATIONS = Object.keys(OPERATIONS) as OperationType[];
