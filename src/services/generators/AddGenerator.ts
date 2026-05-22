import { BaseGenerator } from './BaseGenerator';
import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

export class AddGenerator extends BaseGenerator {
  readonly operationType = 'ADD';

  generate(difficulty: Difficulty, config: DifficultyConfig): Question {
    // TODO:
    // 1. Pick two random operands using randDigits(config.minDigits..config.maxDigits)
    // 2. If config.allowNegatives, randomly negate one operand
    // 3. If config.requiresCarry, ensure the ones digits sum >= 10 (retry if not)
    // 4. Return Question { id: generateUUID(), text: `${a} + ${b}`, correctAnswer: String(a + b),
    //    operationType: 'ADD', difficulty, generatedAt: Date.now() }
    throw new Error('Not implemented');
  }
}
