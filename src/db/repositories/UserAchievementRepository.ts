import { getDatabase } from '../context';
import { UserAchievement } from '../../models/UserAchievement';

export const UserAchievementRepository = {
  async unlock(ua: Omit<UserAchievement, 'notified'>): Promise<void> {
    // TODO: INSERT OR IGNORE INTO user_achievements
    //   (ua_id, user_id, achievement_id, unlocked_at, notified) VALUES (?, ?, ?, ?, 0)
    // The UNIQUE(user_id, achievement_id) constraint prevents duplicate unlocks.
    throw new Error('Not implemented');
  },

  async markNotified(uaId: string): Promise<void> {
    // TODO: UPDATE user_achievements SET notified = 1 WHERE ua_id = ?
    // Called after the achievement toast is shown to the user.
    throw new Error('Not implemented');
  },

  async findPending(userId: string): Promise<UserAchievement[]> {
    // TODO: SELECT * FROM user_achievements WHERE user_id = ? AND notified = 0
    // Polled by usePendingAchievements hook to trigger toast display.
    throw new Error('Not implemented');
  },

  async findByUser(userId: string): Promise<UserAchievement[]> {
    // TODO: SELECT * FROM user_achievements WHERE user_id = ? ORDER BY unlocked_at DESC
    // Returns all unlocked achievements for the achievement gallery screen.
    throw new Error('Not implemented');
  },

  async hasUnlocked(userId: string, achievementId: string): Promise<boolean> {
    // TODO: SELECT COUNT(*) FROM user_achievements WHERE user_id = ? AND achievement_id = ?
    // Returns true if the user already has this achievement (prevents duplicate checks).
    throw new Error('Not implemented');
  },
};
