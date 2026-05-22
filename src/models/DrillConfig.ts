import { OperationType, Difficulty } from '../constants/operations';

/** Configuration chosen by the user on the drill config screen. */
export interface DrillConfig {
  operations: OperationType[];
  difficulty: Difficulty;
  timed: boolean;
  timeLimitSecs: number | null; // null when timed = false
  questionCount: number;
  xpMultiplier: number;         // 1.0 normally; 2.0 after watching rewarded ad
  isDailyChallenge: boolean;
  challengeId: string | null;   // non-null when isDailyChallenge = true
}
