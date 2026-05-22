import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class DivideGenerator extends BaseGenerator {
  readonly operationType = 'DIV';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // 1. Pick a divisor b (1–12 for EASY, larger for MEDIUM/HARD)
    // 2. Pick a quotient q, compute a = b * q so the answer is always a whole number
    // 3. Return Question { text: `${a} ÷ ${b}`, correctAnswer: String(q), ... }
    throw new Error('Not implemented');
  }
}
