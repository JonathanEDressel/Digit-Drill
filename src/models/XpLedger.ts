export type XpReason =
  | 'SESSION_COMPLETE'
  | 'STREAK_BONUS'
  | 'SPEED_BONUS'
  | 'DAILY_CHALLENGE'
  | 'ACHIEVEMENT';

export interface XpLedger {
  ledger_id: string;
  user_id: string;
  session_id: string | null; // null for non-session XP (login bonus, achievement)
  xp_amount: number;         // Always positive — append-only
  reason: XpReason;
  earned_at: string;         // ISO8601; primary sort key for sync ordering
}
