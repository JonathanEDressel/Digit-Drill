import { OperationType, Difficulty } from '../constants/operations';

export interface DailyChallenge {
  challenge_id: string;
  challenge_date: string;    // ISO date YYYY-MM-DD — UNIQUE
  seed: number;              // RNG seed derived from date hash
  operations: string;        // JSON array of OperationType[]
  difficulty: Difficulty;
  question_count: number;
  xp_reward: number;         // Base XP (2× for premium users)
  created_at: string;        // ISO8601
}
