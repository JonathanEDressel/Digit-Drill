import { Question } from '../models/Question';
import { DrillConfig } from '../models/DrillConfig';
import { OperationType, OPERATIONS } from '../constants/operations';
import { AddGenerator } from './generators/AddGenerator';
import { SubtractGenerator } from './generators/SubtractGenerator';
import { MultiplyGenerator } from './generators/MultiplyGenerator';
import { DivideGenerator } from './generators/DivideGenerator';
import { SquaresGenerator } from './generators/SquaresGenerator';
import { CubesGenerator } from './generators/CubesGenerator';
import { SqrtGenerator } from './generators/SqrtGenerator';
import { ExponentsGenerator } from './generators/ExponentsGenerator';
import { PemdasGenerator } from './generators/PemdasGenerator';
import { FractionsGenerator } from './generators/FractionsGenerator';
import { DecimalsGenerator } from './generators/DecimalsGenerator';
import { PercentagesGenerator } from './generators/PercentagesGenerator';
import { BaseGenerator } from './generators/BaseGenerator';

// Map operation type → generator instance (singleton per type)
const GENERATORS: Record<OperationType, BaseGenerator> = {
  ADD:    new AddGenerator(),
  SUB:    new SubtractGenerator(),
  MULT:   new MultiplyGenerator(),
  DIV:    new DivideGenerator(),
  SQ:     new SquaresGenerator(),
  CUBE:   new CubesGenerator(),
  SQRT:   new SqrtGenerator(),
  EXP:    new ExponentsGenerator(),
  PEMDAS: new PemdasGenerator(),
  FRAC:   new FractionsGenerator(),
  DEC:    new DecimalsGenerator(),
  PCT:    new PercentagesGenerator(),
};

export const QuestionGeneratorService = {
  /**
   * Generate a single question for the given operation type and difficulty.
   */
  generateOne(operationType: OperationType, difficulty: DrillConfig['difficulty']): Question {
    // TODO:
    // 1. Look up the generator: GENERATORS[operationType]
    // 2. Look up the difficulty config: OPERATIONS[operationType].difficulty[difficulty]
    // 3. Return generator.generate(difficulty, config)
    throw new Error('Not implemented');
  },

  /**
   * Generate the full question set for a drill session using weighted random sampling.
   * For mixed-mode drills (multiple operation types), distributes questions evenly.
   * For single-operation drills, all questions are the same type.
   */
  generateSession(config: DrillConfig): Question[] {
    // TODO:
    // 1. If config.operations.length === 1, call generateOne() config.questionCount times
    // 2. For mixed mode, shuffle the operation types list, then fill questions round-robin
    //    until config.questionCount is reached
    // 3. Return the final Question[] array
    throw new Error('Not implemented');
  },

  /**
   * Validate a user-supplied answer using the correct generator's validate() method.
   * Delegates to SqrtGenerator.validate() for SQRT type (tolerance-based),
   * FractionsGenerator.validate() for FRAC type, and BaseGenerator.validate() for all others.
   */
  validateAnswer(operationType: OperationType, userAnswer: string, correctAnswer: string): boolean {
    // TODO: return GENERATORS[operationType].validate(userAnswer, correctAnswer)
    throw new Error('Not implemented');
  },
};
