import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class MultiplyGenerator extends BaseGenerator {
  readonly operationType = 'MULT';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // 1. Pick two operands respecting config.minDigits/maxDigits and config.maxValue
    // 2. Return Question { text: `${a} × ${b}`, correctAnswer: String(a * b), ... }
    throw new Error('Not implemented');
  }
}
