// App-wide configuration constants.

export const APP_CONFIG = {
  // Free tier
  FREE_OP_COUNT: 5,           // How many of the 12 operation types are free
  FREE_STATS_DAYS: 7,         // Days of stats history available on free tier
  PREMIUM_STATS_DAYS: 365,    // Days of stats history on premium tier

  // XP multipliers
  XP_BASE_CORRECT: 10,        // Base XP per correct answer
  XP_SPEED_MULTIPLIER: 1.5,   // Applied when answer time < SPEED_THRESHOLD_MS
  XP_STREAK_BONUS_PER_LEVEL: 0.1, // +10% per active session-streak level (up to 2×)
  SPEED_THRESHOLD_MS: 3000,   // Answers under 3 s qualify for speed bonus

  // Ads
  INTERSTITIAL_EVERY_N_SESSIONS: 3, // Show interstitial after every Nth session (free users)
  REWARDED_AD_DAILY_CAP: 1,         // Max rewarded ads per session

  // Streaks
  STREAK_RESET_HOUR: 0,       // Hour (0–23 local time) at which the daily streak resets

  // RevenueCat
  ENTITLEMENT_CACHE_HOURS: 24,  // Grace period before re-checking entitlement with RevenueCat

  // Daily challenge
  CHALLENGE_XP_PREMIUM_MULTIPLIER: 2, // Premium users earn 2× XP on daily challenges
} as const;
