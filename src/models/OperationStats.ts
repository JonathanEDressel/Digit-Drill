import { OperationType } from '../constants/operations';

export interface OperationStats {
  stat_id: string;
  user_id: string;
  operation_type: OperationType;
  total_attempted: number;
  total_correct: number;
  accuracy_pct: number;
  avg_response_ms: number;
  best_response_ms: number | null; // Personal best (fastest correct answer)
  sessions_count: number;
  last_practiced_at: string | null; // ISO8601
}
