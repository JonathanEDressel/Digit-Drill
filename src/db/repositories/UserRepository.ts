import { getDatabase } from '../context';
import { User } from '../../models/User';
import { toIso } from '../../utils/dateUtils';

export const UserRepository = {
  /**
   * Find a user by their user_id.
   * Returns the User row or null if not found.
   */
  async findById(userId: string): Promise<User | null> {
    const db = await getDatabase();
    return db.getFirstAsync<User>(
      'SELECT * FROM users WHERE user_id = ?;',
      [userId],
    );
  },

  /**
   * Return the first (and only) local user row.
   * In offline mode (Phase 1-3) there is exactly one user per device.
   */
  async findFirst(): Promise<User | null> {
    const db = await getDatabase();
    return db.getFirstAsync<User>('SELECT * FROM users LIMIT 1;');
  },

  /**
   * Insert a new user row with default values.
   * Called once on first app launch during the onboarding flow.
   */
  async create(user: Omit<User, 'level' | 'total_xp' | 'current_streak' | 'longest_streak'>): Promise<void> {
    const db = await getDatabase();
    const now = toIso();
    await db.runAsync(
      `INSERT INTO users
         (user_id, email, display_name, level, total_xp, current_streak,
          longest_streak, last_active_date, premium, created_at, updated_at)
       VALUES (?, ?, ?, 1, 0, 0, 0, ?, 0, ?, ?);`,
      [user.user_id, user.email ?? null, user.display_name ?? null,
       user.last_active_date ?? null, now, now],
    );
  },

  /**
   * Update mutable user fields (XP, level, streak, premium flag, etc.).
   * Always bumps updated_at for cloud sync conflict resolution.
   */
  async update(userId: string, fields: Partial<Omit<User, 'user_id' | 'created_at'>>): Promise<void> {
    const db = await getDatabase();
    const allowed: (keyof User)[] = [
      'email', 'display_name', 'level', 'total_xp',
      'current_streak', 'longest_streak', 'last_active_date',
      'premium', 'updated_at',
    ];
    const entries = Object.entries(fields).filter(([k]) => allowed.includes(k as keyof User));
    if (entries.length === 0) return;

    entries.push(['updated_at', toIso()]);
    const setClauses = entries.map(([k]) => `${k} = ?`).join(', ');
    const values = entries.map(([, v]) => v);
    await db.runAsync(
      `UPDATE users SET ${setClauses} WHERE user_id = ?;`,
      [...values, userId],
    );
  },

  /**
   * Delete all user data for the given user_id.
   * Called on GDPR account deletion — cascades to sessions, answers, etc.
   */
  async delete(userId: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM users WHERE user_id = ?;', [userId]);
  },
};
