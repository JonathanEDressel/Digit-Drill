import { UserRepository } from '../db/repositories/UserRepository';
import { SettingsRepository } from '../db/repositories/SettingsRepository';
import { AchievementRepository } from '../db/repositories/AchievementRepository';
import { ACHIEVEMENT_SEED } from '../constants/achievementSeed';
import { User } from '../models/User';
import { Settings } from '../models/Settings';
import { generateUUID } from '../utils/crypto';
import { toIso, todayKey, streakStatus } from '../utils/dateUtils';

export const UserController = {
  /**
   * Called once at app startup (from the root _layout.tsx useEffect).
   * Checks whether a local user already exists in SQLite.
   * Returns the existing user if found, null if this is a first launch.
   */
  async getExistingUser(): Promise<User | null> {
    return UserRepository.findFirst();
  },

  /**
   * Create a new local user identity during the onboarding flow.
   * This is the "registration" for Phase 1-3 offline mode:
   *  1. Generates a stable UUID for the device identity.
   *  2. Writes the user row to SQLite (display_name from onboarding input).
   *  3. Writes default settings row linked to the new user.
   *  4. Seeds the achievements master table from the bundled definitions.
   * Returns the newly created User.
   */
  async initializeUser(displayName: string, birthYear: number): Promise<User> {
    const userId = generateUUID();
    const now = toIso();

    // 1. Create the user row
    await UserRepository.create({
      user_id: userId,
      email: null,
      display_name: displayName,
      last_active_date: todayKey(),
      premium: 0,
      created_at: now,
      updated_at: now,
    });

    // 2. Create default settings row
    const settings: Settings = {
      settings_id: generateUUID(),
      user_id: userId,
      notifications_on: 1,
      push_token: null,
      sound_on: 1,
      haptics_on: 1,
      theme: 'default',
      default_difficulty: 'EASY',
      show_explanations: 1,
      gdpr_consent: 0,
      updated_at: now,
    };
    await SettingsRepository.create(settings);

    // 3. Seed the achievements table (INSERT OR IGNORE so reruns are safe)
    await AchievementRepository.seedAll(ACHIEVEMENT_SEED);

    const user = await UserRepository.findById(userId);
    if (!user) throw new Error('User creation failed');
    return user;
  },

  /**
   * Record that the user was active today and update their daily streak accordingly.
   * Called every time the app comes to the foreground.
   *
   * Rules (see dateUtils.streakStatus):
   *  - 'keep'      → already active today, no change
   *  - 'increment' → active yesterday, increment streak by 1
   *  - 'reset'     → missed a day or more, streak resets to 1
   */
  async refreshStreak(userId: string): Promise<User> {
    const user = await UserRepository.findById(userId);
    if (!user) throw new Error(`User ${userId} not found`);

    const status = streakStatus(user.last_active_date);
    if (status === 'keep') return user;

    const newStreak = status === 'increment' ? user.current_streak + 1 : 1;
    const longestStreak = Math.max(user.longest_streak, newStreak);

    await UserRepository.update(userId, {
      current_streak: newStreak,
      longest_streak: longestStreak,
      last_active_date: todayKey(),
    });

    return (await UserRepository.findById(userId))!;
  },

  /**
   * Update the user's XP and level in the users table.
   * Called by XpController after appending to the xp_ledger.
   * Returns the updated User row and a boolean indicating whether the user levelled up.
   */
  async applyXpGain(
    userId: string,
    xpToAdd: number,
  ): Promise<{ user: User; leveledUp: boolean }> {
    const { getLevelForXp } = await import('../constants/levels');
    const user = await UserRepository.findById(userId);
    if (!user) throw new Error(`User ${userId} not found`);

    const previousLevel = user.level;
    const newTotalXp = user.total_xp + xpToAdd;
    const newLevel = getLevelForXp(newTotalXp);

    await UserRepository.update(userId, {
      total_xp: newTotalXp,
      level: newLevel,
    });

    const updatedUser = (await UserRepository.findById(userId))!;
    return { user: updatedUser, leveledUp: newLevel > previousLevel };
  },

  /**
   * Update the premium flag on the local user row after a RevenueCat entitlement change.
   */
  async setPremium(userId: string, isPremium: boolean): Promise<void> {
    await UserRepository.update(userId, { premium: isPremium ? 1 : 0 });
  },

  /**
   * Update the user's display name (used from profile/settings screens).
   * display_name is AES-256 encrypted before storage via EncryptionService.
   */
  async updateDisplayName(userId: string, displayName: string): Promise<void> {
    // TODO: Encrypt displayName via EncryptionService.encrypt() before writing to DB
    await UserRepository.update(userId, { display_name: displayName });
  },

  /**
   * Hard-delete all user data from local SQLite (GDPR account deletion).
   * Cascades to all related tables via ON DELETE CASCADE.
   * Also wipes the encryption key from Keychain.
   */
  async deleteAccount(userId: string): Promise<void> {
    // TODO:
    // 1. UserRepository.delete(userId) — CASCADE removes sessions, answers, xp_ledger, etc.
    // 2. SecureStore.deleteItemAsync('dd_db_key') — wipe encryption key from Keychain
    // 3. closeDatabase() from db/context.ts
    // 4. Delete the SQLite file itself (expo-file-system)
    throw new Error('Not implemented');
  },
};
