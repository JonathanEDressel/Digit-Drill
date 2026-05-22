import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class DecimalsGenerator extends BaseGenerator {
  readonly operationType = 'DEC';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // EASY: Add/subtract decimals to one decimal place, e.g. "3.5 + 2.1"
    // MEDIUM: Two decimal places with carrying, e.g. "12.75 + 8.46"
    // HARD: Multiply or divide decimals, e.g. "3.14 × 2.5"
    //
    // Steps:
    // 1. Pick operands as floats scaled by 10 or 100 (use integers internally to avoid float errors)
    // 2. Compute the result with correct decimal precision
    // 3. Format both operands and result to the appropriate decimal places
    // 4. Return Question with formatted strings
    throw new Error('Not implemented');
  }
}
