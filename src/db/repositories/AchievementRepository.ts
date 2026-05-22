import { getDatabase } from '../context';
import { Achievement } from '../../models/Achievement';
import { AchievementDefinition } from '../../constants/achievementSeed';

export const AchievementRepository = {
  async seedAll(defs: AchievementDefinition[]): Promise<void> {
    // TODO: For each achievement definition, INSERT OR IGNORE into achievements.
    // Use a transaction wrapping multiple db.runAsync() INSERT OR IGNORE calls.
    // This is called once at first launch from UserController.initializeUser().
    throw new Error('Not implemented');
  },

  async findAll(): Promise<Achievement[]> {
    // TODO: SELECT * FROM achievements ORDER BY title ASC
    // Returns the full master list for the achievement gallery screen.
    throw new Error('Not implemented');
  },

  async findById(achievementId: string): Promise<Achievement | null> {
    // TODO: SELECT * FROM achievements WHERE achievement_id = ?
    throw new Error('Not implemented');
  },

  async findBySlug(slug: string): Promise<Achievement | null> {
    // TODO: SELECT * FROM achievements WHERE slug = ?
    // Used by AchievementController to look up achievements by their stable slug.
    throw new Error('Not implemented');
  },
};
