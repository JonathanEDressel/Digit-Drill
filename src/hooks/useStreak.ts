import { useMemo } from 'react';
import { useUserStore } from '../stores/userStore';
import { levelProgress, xpToNextLevel } from '../constants/levels';

/**
 * Derived streak and level-progress values from the userStore.
 * Re-derives on every store update — no extra state needed.
 */
export function useStreak() {
  const user = useUserStore((s) => s.user);

  const streakData = useMemo(() => {
    if (!user) {
      return {
        currentStreak: 0,
        longestStreak: 0,
        level: 1,
        totalXp: 0,
        xpProgress: 0,      // 0–1 progress to next level
        xpToNext: 50,
      };
    }
    return {
      currentStreak: user.current_streak,
      longestStreak: user.longest_streak,
      level: user.level,
      totalXp: user.total_xp,
      xpProgress: levelProgress(user.total_xp),
      xpToNext: xpToNextLevel(user.total_xp),
    };
  }, [user]);

  return streakData;
}
