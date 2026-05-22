import { Settings } from '../models/Settings';

export const SettingsController = {
  /**
   * Load settings for the given user from SQLite.
   * Called once at app start to hydrate settingsStore.
   */
  async getSettings(userId: string): Promise<Settings | null> {
    // TODO: SettingsRepository.findByUser(userId)
    throw new Error('Not implemented');
  },

  /**
   * Persist a partial settings update to SQLite.
   * Called whenever the user toggles a switch or changes a preference.
   */
  async updateSettings(userId: string, patch: Partial<Omit<Settings, 'settings_id' | 'user_id'>>): Promise<void> {
    // TODO: SettingsRepository.update(userId, { ...patch, updated_at: toIso() })
    throw new Error('Not implemented');
  },

  /**
   * Update the push token after permissions are granted via NotificationService.
   */
  async savePushToken(userId: string, token: string): Promise<void> {
    // TODO: SettingsRepository.update(userId, { push_token: token, updated_at: toIso() })
    throw new Error('Not implemented');
  },

  /**
   * Record the user's GDPR consent decision (1 = accepted, 0 = declined).
   * If declined, calls AnalyticsService.optOut() to stop Mixpanel collection.
   */
  async setGdprConsent(userId: string, consented: boolean): Promise<void> {
    // TODO:
    // 1. SettingsRepository.update(userId, { gdpr_consent: consented ? 1 : 0, updated_at: toIso() })
    // 2. If !consented: AnalyticsService.optOut()
    throw new Error('Not implemented');
  },
};
