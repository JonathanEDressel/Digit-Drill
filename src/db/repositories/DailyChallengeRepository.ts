import { getDatabase } from '../context';
import { DailyChallenge } from '../../models/DailyChallenge';

export const DailyChallengeRepository = {
  async upsert(challenge: DailyChallenge): Promise<void> {
    // TODO: INSERT OR REPLACE INTO daily_challenges
    //   (challenge_id, challenge_date, seed, operations, difficulty,
    //    question_count, xp_reward, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    // Called by DailyChallengeController when generating today's challenge.
    throw new Error('Not implemented');
  },

  async findByDate(dateKey: string): Promise<DailyChallenge | null> {
    // TODO: SELECT * FROM daily_challenges WHERE challenge_date = ?
    // Returns today's challenge row (or null if not yet generated).
    throw new Error('Not implemented');
  },

  async findRecent(limit = 7): Promise<DailyChallenge[]> {
    // TODO: SELECT * FROM daily_challenges ORDER BY challenge_date DESC LIMIT ?
    // Used to display recent challenges on the daily challenge screen.
    throw new Error('Not implemented');
  },
};
