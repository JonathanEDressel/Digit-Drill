import { getDatabase } from '../context';
import { Settings } from '../../models/Settings';
import { toIso } from '../../utils/dateUtils';

export const SettingsRepository = {
  async create(settings: Settings): Promise<void> {
    // TODO: INSERT INTO settings with all fields using parameterized query.
    // Called once during user initialization in UserController.initializeUser().
    throw new Error('Not implemented');
  },

  async findByUser(userId: string): Promise<Settings | null> {
    // TODO: SELECT * FROM settings WHERE user_id = ?
    // Called on app launch to hydrate the settingsStore.
    throw new Error('Not implemented');
  },

  async update(userId: string, fields: Partial<Omit<Settings, 'settings_id' | 'user_id'>>): Promise<void> {
    // TODO: Build a dynamic UPDATE statement for only the provided fields.
    // Always set updated_at = current ISO timestamp.
    // Use parameterized values only — no string interpolation.
    throw new Error('Not implemented');
  },
};
