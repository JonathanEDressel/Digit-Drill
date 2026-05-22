/**
 * Sentry crash reporting configuration.
 * PII fields are scrubbed from all reports before transmission.
 */
export const SentryService = {
  initialize(): void {
    // TODO:
    // 1. Import * as Sentry from '@sentry/react-native'
    // 2. Call Sentry.init({
    //      dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
    //      tracesSampleRate: 0.2,
    //      beforeSend(event) {
    //        // Strip PII fields from the event before it leaves the device
    //        delete event.user?.email;
    //        delete event.user?.username;
    //        return event;
    //      }
    //    })
    throw new Error('Not implemented');
  },

  captureException(error: unknown, context?: Record<string, unknown>): void {
    // TODO: Sentry.captureException(error, { extra: context })
    throw new Error('Not implemented');
  },
};
