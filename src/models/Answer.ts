import { OperationType, Difficulty } from '../constants/operations';

export interface Answer {
  answer_id: string;
  session_id: string;
  question_text: string;       // Rendered string, e.g. "34 × 17"
  correct_answer: string;      // Expected answer as string (handles decimals/fractions)
  user_answer: string | null;  // What the user entered; null if skipped or timed out
  is_correct: 0 | 1;
  response_ms: number | null;  // ms from question display to submission
  operation_type: OperationType;
  difficulty: Difficulty;
  question_index: number;      // 0-based position in session
  answered_at: string;         // ISO8601
}
