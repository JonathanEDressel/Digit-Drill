/** Today's date as an ISO date string YYYY-MM-DD in local time. */
export function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Convert a Date to an ISO8601 timestamp string. */
export function toIso(date: Date = new Date()): string {
  return date.toISOString();
}

/**
 * Return true if dateKey (YYYY-MM-DD) is today.
 */
export function isToday(dateKey: string): boolean {
  return dateKey === todayKey();
}

/**
 * Return true if dateKey is yesterday.
 */
export function isYesterday(dateKey: string): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
  return dateKey === yKey;
}

/**
 * Compute days between two YYYY-MM-DD date strings (positive = d2 is after d1).
 */
export function daysBetween(d1: string, d2: string): number {
  const msPerDay = 86_400_000;
  return Math.round((new Date(d2).getTime() - new Date(d1).getTime()) / msPerDay);
}

/**
 * Determine whether a streak should be incremented, kept, or reset based on
 * the last active date and today's date.
 * Returns: 'increment' | 'keep' | 'reset'
 */
export function streakStatus(
  lastActiveDateKey: string | null,
): 'increment' | 'keep' | 'reset' {
  if (!lastActiveDateKey) return 'increment';
  if (isToday(lastActiveDateKey)) return 'keep';
  if (isYesterday(lastActiveDateKey)) return 'increment';
  return 'reset';
}
