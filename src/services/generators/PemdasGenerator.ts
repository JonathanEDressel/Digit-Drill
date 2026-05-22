import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class PemdasGenerator extends BaseGenerator {
  readonly operationType = 'PEMDAS';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // EASY: two-step expressions, e.g. "2 + 3 × 4" (no parentheses)
    // MEDIUM: three-step with parentheses, e.g. "(2 + 3) × 4"
    // HARD: four-step with nested operations, e.g. "3 × (2 + 4²) − 5"
    //
    // Steps:
    // 1. Pick operands and operators based on difficulty
    // 2. Build the expression string
    // 3. Evaluate it safely (use a custom eval, NOT eval()) to produce the correct answer
    // 4. Return Question { text: expressionString, correctAnswer: String(result), ... }
    //
    // IMPORTANT: Never use JavaScript's eval() — implement a proper expression parser
    // to prevent code injection.
    throw new Error('Not implemented');
  }
}
