import { Question } from '../../models/Question';
import { DifficultyConfig, Difficulty } from '../../constants/operations';

/** Shared interface all 12 operation generators must implement. */
export abstract class BaseGenerator {
  abstract readonly operationType: string;

  /**
   * Generate a single question for the given difficulty configuration.
   * Must return a Question with a unique ephemeral id (use generateUUID).
   */
  abstract generate(difficulty: Difficulty, config: DifficultyConfig): Question;

  /**
   * Validate a user-supplied answer against the correct answer.
   * Default implementation delegates to the shared validators.validateAnswer utility.
   * SqrtGenerator overrides this with tolerance-based comparison.
   */
  validate(userAnswer: string, correctAnswer: string): boolean {
    // TODO: Import and call validators.validateAnswer(userAnswer, correctAnswer, this.operationType)
    // The base implementation handles exact string and numeric equality.
    // SqrtGenerator overrides this to use tolerance-based float comparison.
    throw new Error('Not implemented');
  }

  /** Helper: random integer in [min, max] inclusive. */
  protected rand(min: number, max: number): number {
    // TODO: return Math.floor(Math.random() * (max - min + 1)) + min
    throw new Error('Not implemented');
  }

  /** Helper: random integer with N digits. */
  protected randDigits(n: number): number {
    // TODO: return this.rand(10 ** (n - 1), 10 ** n - 1) for n > 1, else this.rand(1, 9)
    throw new Error('Not implemented');
  }
}
