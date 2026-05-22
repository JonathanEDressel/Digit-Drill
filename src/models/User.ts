export interface User {
  user_id: string;
  email: string | null;           // AES-256 encrypted at rest; null in offline mode
  display_name: string | null;    // AES-256 encrypted at rest
  level: number;
  total_xp: number;
  current_streak: number;
  longest_streak: number;
  last_active_date: string | null; // ISO date string YYYY-MM-DD
  premium: 0 | 1;                 // 1 = premium subscriber; truth gated by RevenueCat
  created_at: string;             // ISO8601
  updated_at: string;             // ISO8601; used for cloud sync conflict resolution
}
