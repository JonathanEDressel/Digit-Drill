/**
 * Wrapper around react-native-purchases (RevenueCat SDK) for subscription
 * management, entitlement checking, and paywall presentation.
 */
export const RevenueCatService = {
  /**
   * Configure the RevenueCat SDK with the API key.
   * Must be called once at app startup (in app/_layout.tsx) before any other RC calls.
   */
  async configure(apiKey: string): Promise<void> {
    // TODO:
    // 1. Import Purchases from 'react-native-purchases'
    // 2. Call Purchases.configure({ apiKey })
    // 3. Set the user ID if a logged-in user exists: Purchases.logIn(userId)
    throw new Error('Not implemented');
  },

  /**
   * Check if the current user has the 'premium' entitlement.
   * Falls back to a locally cached value if RevenueCat is unreachable.
   * Returns true if premium, false otherwise.
   */
  async isPremium(): Promise<boolean> {
    // TODO:
    // 1. Call Purchases.getCustomerInfo()
    // 2. Check customerInfo.entitlements.active['premium'] !== undefined
    // 3. Cache the result in entitlementStore with a timestamp
    // 4. If the SDK throws (network error), return the cached value from entitlementStore
    //    for up to APP_CONFIG.ENTITLEMENT_CACHE_HOURS hours (grace period)
    throw new Error('Not implemented');
  },

  /**
   * Fetch available subscription packages (monthly, annual, lifetime).
   * Returns an array of Package objects from RevenueCat.
   */
  async getOfferings(): Promise<unknown[]> {
    // TODO:
    // 1. Call Purchases.getOfferings()
    // 2. Return offerings.current?.availablePackages ?? []
    throw new Error('Not implemented');
  },

  /**
   * Purchase a subscription package.
   * Returns true if the purchase was successful and the user is now premium.
   */
  async purchasePackage(pkg: unknown): Promise<boolean> {
    // TODO:
    // 1. Call Purchases.purchasePackage(pkg)
    // 2. Check customerInfo.entitlements.active['premium']
    // 3. Update entitlementStore.setPremium(true)
    // 4. Handle PurchasesErrorCode.purchaseCancelledError gracefully (user cancelled — not an error)
    throw new Error('Not implemented');
  },

  /**
   * Restore previous purchases (required by App Store guidelines).
   */
  async restorePurchases(): Promise<boolean> {
    // TODO:
    // 1. Call Purchases.restorePurchases()
    // 2. Return whether the 'premium' entitlement is now active
    throw new Error('Not implemented');
  },
};
