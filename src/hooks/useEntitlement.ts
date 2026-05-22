import { useEffect } from 'react';
import { useEntitlementStore } from '../stores/entitlementStore';

/**
 * Returns the current premium status and a forceRefresh helper.
 * Automatically triggers a cached entitlement check on mount.
 */
export function useEntitlement() {
  const { isPremium, isChecking, checkEntitlement, forceRefresh } = useEntitlementStore();

  useEffect(() => {
    checkEntitlement();
  }, []);

  return { isPremium, isChecking, forceRefresh };
}
