import { useState, useEffect, useCallback } from 'react';
import { DailyChallengeController } from '../controllers/DailyChallengeController';
import { DailyChallenge } from '../models/DailyChallenge';

interface DailyChallengeState {
  challenge: DailyChallenge | null;
  isCompleted: boolean;
  isLoading: boolean;
  error: string | null;
}

/**
 * Loads today's daily challenge and completion status.
 * Exposes a `refresh()` to re-fetch after completing a challenge.
 */
export function useDailyChallenge(userId: string | null) {
  const [state, setState] = useState<DailyChallengeState>({
    challenge: null,
    isCompleted: false,
    isLoading: true,
    error: null,
  });

  const load = useCallback(async () => {
    if (!userId) return;
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      const challenge = await DailyChallengeController.getTodayChallenge();
      const isCompleted = await DailyChallengeController.hasCompletedToday(userId);
      setState({ challenge, isCompleted, isLoading: false, error: null });
    } catch (e) {
      setState((s) => ({ ...s, isLoading: false, error: String(e) }));
    }
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, refresh: load };
}
