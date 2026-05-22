import { create } from 'zustand';
import { RevenueCatService } from '../services/RevenueCatService';

interface EntitlementState {
  isPremium: boolean;
  isChecking: boolean;
  lastCheckedAt: number | null;

  /** Check or refresh entitlement. Caches for APP_CONFIG.ENTITLEMENT_CACHE_HOURS. */
  checkEntitlement: () => Promise<void>;
  /** Force a fresh check (e.g. after a successful purchase). */
  forceRefresh: () => Promise<void>;
}

const CACHE_MS = 2 * 60 * 60 * 1000; // 2 hours

export const useEntitlementStore = create<EntitlementState>((set, get) => ({
  isPremium: false,
  isChecking: false,
  lastCheckedAt: null,

  checkEntitlement: async () => {
    const { isChecking, lastCheckedAt } = get();
    if (isChecking) return;
    const isFresh = lastCheckedAt && Date.now() - lastCheckedAt < CACHE_MS;
    if (isFresh) return;

    set({ isChecking: true });
    try {
      const isPremium = await RevenueCatService.isPremium();
      set({ isPremium, lastCheckedAt: Date.now() });
    } catch {
      // Keep cached value on network error
    } finally {
      set({ isChecking: false });
    }
  },

  forceRefresh: async () => {
    set({ isChecking: true, lastCheckedAt: null });
    try {
      const isPremium = await RevenueCatService.isPremium();
      set({ isPremium, lastCheckedAt: Date.now() });
    } finally {
      set({ isChecking: false });
    }
  },
}));
