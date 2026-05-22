export interface Achievement {
  achievement_id: string;
  slug: string;               // e.g. "streak_7_days" — used for seeding and lookups
  title: string;
  description: string;
  icon_name: string;          // Ionicons asset name
  xp_reward: number;
  is_premium: 0 | 1;          // 1 = unlockable by premium subscribers only
}
