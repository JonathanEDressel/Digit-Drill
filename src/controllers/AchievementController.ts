import { User } from '../models/User';
import { Session } from '../models/Session';

export const AchievementController = {
  /**
   * Entry point called by SessionController.completeSession() after every session.
   * Runs all achievement condition checks in sequence and unlocks any newly met ones.
   * Returns the list of achievement_ids that were newly unlocked (for toast display).
   */
  async checkAll(userId: string, session: Session, user: User): Promise<string[]> {
    // TODO: Call each individual check below and collect newly unlocked achievement IDs.
    // 1. checkStreakMilestones(userId, user.current_streak)
    // 2. checkSessionStreakMilestones(userId, session)
    // 3. checkAccuracyMilestones(userId, session)
    // 4. checkVolumeMilestones(userId)
    // 5. checkLevelMilestones(userId, user.level)
    // 6. checkOperationSpecific(userId, session)
    // Collect all returned achievement_ids and return them
    throw new Error('Not implemented');
  },

  /** Check if the user's daily streak crosses a milestone (3, 7, 30, 100 days). */
  async checkStreakMilestones(userId: string, currentStreak: number): Promise<string[]> {
    // TODO: For each milestone in [3, 7, 30, 100]:
    //   if currentStreak >= milestone AND not already unlocked:
    //     unlock via UserAchievementRepository.unlock()
    //     return the achievement_id
    throw new Error('Not implemented');
  },

  /** Check for consecutive correct answers in the session (10, 25, 50, 100 streak). */
  async checkSessionStreakMilestones(userId: string, session: Session): Promise<string[]> {
    // TODO:
    // 1. Fetch session answers from AnswerRepository.findBySession(session.session_id)
    // 2. Compute the max consecutive correct run
    // 3. Check milestones: 10, 25, 50, 100
    throw new Error('Not implemented');
  },

  /** Check for perfect sessions (100% accuracy on timed sessions). */
  async checkAccuracyMilestones(userId: string, session: Session): Promise<string[]> {
    // TODO:
    // 1. If session.timed === 1 and session.accuracy_pct === 100, check 'perfect_session'
    // 2. Count total perfect sessions via a stats query; check 'five_perfect'
    throw new Error('Not implemented');
  },

  /** Check lifetime correct answer count milestones (100, 1000, 10000). */
  async checkVolumeMilestones(userId: string): Promise<string[]> {
    // TODO: AnswerRepository.totalCorrectByUser(userId) and check 100, 1000, 10000 thresholds
    throw new Error('Not implemented');
  },

  /** Check level milestones (5, 10, 25, 50). */
  async checkLevelMilestones(userId: string, currentLevel: number): Promise<string[]> {
    // TODO: For each level milestone [5, 10, 25, 50], unlock if currentLevel >= milestone
    throw new Error('Not implemented');
  },

  /** Check operation-specific achievements (e.g. 50 squares, 100 multiplication). */
  async checkOperationSpecific(userId: string, session: Session): Promise<string[]> {
    // TODO:
    // 1. Extract distinct operation types from the session
    // 2. For each, query correct answer count from AnswerRepository.countCorrectByOperation()
    // 3. Check relevant thresholds per operation
    throw new Error('Not implemented');
  },
};
