import { getDatabase } from '../context';
import { ChallengeResult } from '../../models/ChallengeResult';

export const ChallengeResultRepository = {
  async create(result: ChallengeResult): Promise<void> {
    // TODO: INSERT OR IGNORE INTO challenge_results
    //   (result_id, user_id, challenge_id, session_id, completed, score,
    //    xp_awarded, completed_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    // The UNIQUE(user_id, challenge_id) constraint enforces one attempt per day.
    throw new Error('Not implemented');
  },

  async findByUserAndChallenge(userId: string, challengeId: string): Promise<ChallengeResult | null> {
    // TODO: SELECT * FROM challenge_results WHERE user_id = ? AND challenge_id = ?
    // Returns the user's result for a specific challenge (checks if already completed).
    throw new Error('Not implemented');
  },

  async countCompletedByUser(userId: string): Promise<number> {
    // TODO: SELECT COUNT(*) FROM challenge_results WHERE user_id = ? AND completed = 1
    // Used by AchievementController for daily challenge milestones (7, 30 completions).
    throw new Error('Not implemented');
  },
};
