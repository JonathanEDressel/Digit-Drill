import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class SqrtGenerator extends BaseGenerator {
  readonly operationType = 'SQRT';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // 1. For EASY: pick a perfect square n² where n is 1–12
    // 2. For MEDIUM/HARD: pick a non-perfect square; correct answer is Math.sqrt rounded to 2dp
    // 3. Return Question { text: `√${n * n}`, correctAnswer: String(n), ... }
    throw new Error('Not implemented');
  }

  /** Override: accept answers within ±1% of the correct float value. */
  validate(userAnswer: string, correctAnswer: string): boolean {
    // TODO:
    // 1. Parse both as floats
    // 2. Compute relative error: Math.abs(user - correct) / Math.max(Math.abs(correct), 1)
    // 3. Return true if relative error <= 0.01 (1%)
    throw new Error('Not implemented');
  }
}
