/**
 * Wrapper around Mixpanel for event-based analytics.
 * All tracking is gated on the user's GDPR/ATT consent stored in settings.gdpr_consent.
 */
export const AnalyticsService = {
  async identify(userId: string): Promise<void> {
    // TODO: Mixpanel.identify(userId) — call once after user init or sign-in
    throw new Error('Not implemented');
  },

  async track(event: string, properties?: Record<string, unknown>): Promise<void> {
    // TODO:
    // 1. Check settingsStore.gdpr_consent === 1 before tracking
    // 2. Call Mixpanel.track(event, properties ?? {})
    throw new Error('Not implemented');
  },

  async optOut(): Promise<void> {
    // TODO: Mixpanel.optOutTracking() + delete all data from Mixpanel servers
    throw new Error('Not implemented');
  },
};
