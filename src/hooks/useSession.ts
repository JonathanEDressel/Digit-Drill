import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useSessionStore } from '../stores/sessionStore';
import { DrillConfig } from '../models/DrillConfig';

/**
 * Hook for drill session lifecycle.
 * Wires up the AppState timer tick so timeRemainingMs counts down correctly
 * when the app is in the foreground.
 */
export function useSession(config?: DrillConfig) {
  const store = useSessionStore();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (store.phase !== 'active' || !config?.timed) return;

    intervalRef.current = setInterval(() => {
      store.tickTimer(200);
    }, 200);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [store.phase, config?.timed]);

  // Pause timer when app goes to background
  useEffect(() => {
    const sub = AppState.addEventListener('change', (next: AppStateStatus) => {
      if (next !== 'active' && intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    });
    return () => sub.remove();
  }, []);

  return store;
}
