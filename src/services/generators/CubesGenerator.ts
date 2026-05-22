import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class CubesGenerator extends BaseGenerator {
  readonly operationType = 'CUBE';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // 1. Pick n respecting config.maxValue (default 5/10/15 for EASY/MEDIUM/HARD)
    // 2. Return Question { text: `${n}³`, correctAnswer: String(n ** 3), ... }
    throw new Error('Not implemented');
  }
}
