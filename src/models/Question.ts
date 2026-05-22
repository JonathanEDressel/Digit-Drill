import { OperationType, Difficulty } from '../constants/operations';

/** A single generated math question. Not persisted directly — written to answers table on submit. */
export interface Question {
  id: string;                  // Ephemeral UUID for keying in UI
  text: string;                // Rendered question string, e.g. "34 × 17 = ?"
  correctAnswer: string;       // Expected answer as string
  operationType: OperationType;
  difficulty: Difficulty;
  generatedAt: number;         // Date.now() — used to compute response_ms
}
