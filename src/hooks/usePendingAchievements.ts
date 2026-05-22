import { useState, useEffect, useCallback } from 'react';
import { UserAchievementRepository } from '../db/repositories/UserAchievementRepository';
import { AchievementRepository } from '../db/repositories/AchievementRepository';
import { Achievement } from '../models/Achievement';

export interface PendingAchievement {
  achievementId: string;
  slug: string;
  title: string;
  description: string;
  iconName: string;
}

/**
 * Polls for newly unlocked achievements that have not yet been shown to the user.
 * Call `markShown()` after displaying the toast to clear the notification flag.
 */
export function usePendingAchievements(userId: string | null) {
  const [pending, setPending] = useState<PendingAchievement[]>([]);

  const fetchPending = useCallback(async () => {
    if (!userId) return;
    try {
      const userAchievements = await UserAchievementRepository.findPending(userId);
      if (userAchievements.length === 0) {
        setPending([]);
        return;
      }
      const defs = await Promise.all(
        userAchievements.map((ua) => AchievementRepository.findById(ua.achievement_id)),
      );
      const result: PendingAchievement[] = userAchievements
        .map((ua, i) => {
          const def = defs[i];
          if (!def) return null;
          return {
            achievementId: ua.achievement_id,
            slug: def.slug,
            title: def.title,
            description: def.description,
            iconName: def.icon_name,
          };
        })
        .filter(Boolean) as PendingAchievement[];
      setPending(result);
    } catch {
      // Silently fail — achievement toasts are non-critical
    }
  }, [userId]);

  const markShown = useCallback(
    async (achievementId: string) => {
      await UserAchievementRepository.markNotified(achievementId);
      setPending((prev) => prev.filter((a) => a.achievementId !== achievementId));
    },
    [],
  );

  useEffect(() => {
    fetchPending();
  }, [fetchPending]);

  return { pending, fetchPending, markShown };
}
