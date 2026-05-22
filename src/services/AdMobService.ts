/**
 * Wrapper around react-native-google-mobile-ads for banner, interstitial,
 * and rewarded ad formats. All ad calls are gated to free-tier users only.
 */
export const AdMobService = {
  /**
   * Initialize the AdMob SDK. Must be called once at app startup.
   * Handles ATT consent check — only initializes if ATT was accepted on iOS 14.5+.
   */
  async initialize(): Promise<void> {
    // TODO:
    // 1. Import MobileAds from 'react-native-google-mobile-ads'
    // 2. Call MobileAds().initialize()
    throw new Error('Not implemented');
  },

  /**
   * Preload an interstitial ad unit.
   * Should be called after each session completes so the next one is ready.
   */
  async preloadInterstitial(): Promise<void> {
    // TODO:
    // 1. Import InterstitialAd, AdEventType from 'react-native-google-mobile-ads'
    // 2. Create the ad with the interstitial unit ID from app config
    // 3. Add a listener for AdEventType.LOADED, then call ad.load()
    // 4. Store the loaded ad in module-level state for showInterstitial() to consume
    throw new Error('Not implemented');
  },

  /**
   * Show a preloaded interstitial ad.
   * Should only be called every APP_CONFIG.INTERSTITIAL_EVERY_N_SESSIONS sessions.
   */
  async showInterstitial(): Promise<void> {
    // TODO:
    // 1. Check if a preloaded ad is available
    // 2. Call loadedAd.show()
    // 3. Clear the stored ad reference (one-time use)
    // 4. Call preloadInterstitial() to prepare the next one
    throw new Error('Not implemented');
  },

  /**
   * Show a rewarded ad and resolve with true if the user watched it to completion.
   * Returns false if the ad was not available or the user dismissed early.
   */
  async showRewardedAd(): Promise<boolean> {
    // TODO:
    // 1. Import RewardedAd, RewardedAdEventType from 'react-native-google-mobile-ads'
    // 2. Load and show the rewarded ad unit
    // 3. Resolve true on RewardedAdEventType.EARNED_REWARD
    // 4. Resolve false on close without reward
    throw new Error('Not implemented');
  },
};
