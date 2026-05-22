import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class PercentagesGenerator extends BaseGenerator {
  readonly operationType = 'PCT';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // EASY: "What is 25% of 80?" — use nice round numbers and common percentages (10, 25, 50)
    // MEDIUM: "What is 15% of 240?" — less obvious percentages
    // HARD: "What is 37% of 450?" or "120 is what % of 600?"
    //
    // Steps:
    // 1. Pick the percentage and base value based on difficulty
    // 2. Compute answer = (percentage / 100) * base, rounded to 2dp where needed
    // 3. Format the question string (e.g. "What is 25% of 80?")
    // 4. Return Question with correctAnswer as String(result)
    throw new Error('Not implemented');
  }
}
