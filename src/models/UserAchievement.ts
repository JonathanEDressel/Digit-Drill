export interface UserAchievement {
  ua_id: string;
  user_id: string;
  achievement_id: string;
  unlocked_at: string;  // ISO8601
  notified: 0 | 1;     // 1 = user has seen the toast; 0 = pending display
}
