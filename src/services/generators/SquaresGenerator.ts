import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class SquaresGenerator extends BaseGenerator {
  readonly operationType = 'SQ';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // 1. Pick n in [config.minDigits-digit number .. config.maxValue]
    // 2. Return Question { text: `${n}²`, correctAnswer: String(n * n), ... }
    throw new Error('Not implemented');
  }
}
