/**
 * Wrapper around expo-notifications for scheduling and cancelling
 * the daily challenge reminder push notification.
 */
export const NotificationService = {
  /**
   * Request push notification permissions from the user (iOS only).
   * Returns true if permission was granted.
   */
  async requestPermissions(): Promise<boolean> {
    // TODO:
    // 1. import { requestPermissionsAsync } from 'expo-notifications'
    // 2. Call requestPermissionsAsync({ ios: { allowAlert: true, allowBadge: true, allowSound: true }})
    // 3. Return status.granted
    throw new Error('Not implemented');
  },

  /**
   * Register for push notifications and return the Expo push token string.
   * Stores the token in the settings table via SettingsRepository (encrypted).
   */
  async registerForPushNotifications(): Promise<string | null> {
    // TODO:
    // 1. Check if running on a physical device (expo-device)
    // 2. Request permissions if not already granted
    // 3. Call Notifications.getExpoPushTokenAsync()
    // 4. Return the token data.data string
    throw new Error('Not implemented');
  },

  /**
   * Schedule a daily repeating notification for the daily challenge.
   * Cancels any existing daily challenge notification before scheduling the new one.
   * @param hour - Local hour (0–23) at which to fire the notification
   */
  async scheduleDailyReminder(hour: number): Promise<void> {
    // TODO:
    // 1. Cancel existing notifications with identifier 'daily-challenge-reminder'
    // 2. Call Notifications.scheduleNotificationAsync({
    //      identifier: 'daily-challenge-reminder',
    //      content: { title: "🎯 Daily Challenge Ready!", body: "Beat today's math challenge and earn XP!" },
    //      trigger: { hour, minute: 0, repeats: true }
    //    })
    throw new Error('Not implemented');
  },

  /**
   * Cancel the daily challenge reminder notification.
   */
  async cancelDailyReminder(): Promise<void> {
    // TODO: Notifications.cancelScheduledNotificationAsync('daily-challenge-reminder')
    throw new Error('Not implemented');
  },
};
