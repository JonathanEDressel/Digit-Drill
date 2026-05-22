import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class FractionsGenerator extends BaseGenerator {
  readonly operationType = 'FRAC';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // EASY: Add/subtract fractions with the same denominator, e.g. "1/4 + 2/4"
    // MEDIUM: Different denominators requiring LCD, e.g. "1/3 + 1/4"
    // HARD: Mixed numbers, e.g. "2 1/3 + 1 3/4"
    //
    // Steps:
    // 1. Pick numerators/denominators based on difficulty
    // 2. Compute the result and reduce it to lowest terms using GCD
    // 3. Format the answer as "numerator/denominator" (or whole number if denominator = 1)
    // 4. Return Question { text: `${a} + ${b}`, correctAnswer: reducedFraction, ... }
    throw new Error('Not implemented');
  }

  /** Override: use fractionEquals() from validators for fraction equivalence check. */
  validate(userAnswer: string, correctAnswer: string): boolean {
    // TODO: Import and call validators.fractionEquals(userAnswer, correctAnswer)
    throw new Error('Not implemented');
  }
}
