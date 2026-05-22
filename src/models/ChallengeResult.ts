export interface ChallengeResult {
  result_id: string;
  user_id: string;
  challenge_id: string;
  session_id: string | null;  // Linked session attempt
  completed: 0 | 1;
  score: number;              // Correct answers out of question_count
  xp_awarded: number;         // Actual XP given (includes premium multiplier)
  completed_at: string | null; // ISO8601; null if not completed
}
