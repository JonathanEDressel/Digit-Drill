import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class ExponentsGenerator extends BaseGenerator {
  readonly operationType = 'EXP';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // 1. Pick base b (2–9) and exponent e (2–4 for EASY, up to 5 for HARD)
    // 2. Guard against answers > 1,000,000 for readability
    // 3. Return Question { text: `${b}^${e}`, correctAnswer: String(b ** e), ... }
    throw new Error('Not implemented');
  }
}
