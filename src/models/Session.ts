import { OperationType, Difficulty } from '../constants/operations';

export interface Session {
  session_id: string;
  user_id: string;
  operations: string;         // JSON array of OperationType[], e.g. '["ADD","MULT"]'
  difficulty: Difficulty;
  timed: 0 | 1;
  time_limit_secs: number | null;
  total_questions: number;
  correct: number;
  incorrect: number;
  accuracy_pct: number;
  avg_response_ms: number;
  xp_earned: number;
  completed_at: string;       // ISO8601
}
