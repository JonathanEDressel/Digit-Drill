import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class SubtractGenerator extends BaseGenerator {
  readonly operationType = 'SUB';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // 1. Pick two operands; ensure a >= b so result is non-negative by default
    // 2. If config.allowNegatives, may skip the a >= b constraint
    // 3. If config.requiresCarry, ensure ones digit of b > ones digit of a (requires borrowing)
    // 4. Return Question { id, text: `${a} − ${b}`, correctAnswer: String(a - b), ... }
    throw new Error('Not implemented');
  }
}
