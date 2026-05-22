/** Format a milliseconds value to a human-readable time string, e.g. 1234 → "1.2s" */
export function formatResponseTime(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

/** Format a number with thousands separators, e.g. 12345 → "12,345" */
export function formatNumber(n: number): string {
  return n.toLocaleString();
}

/** Format an XP amount with a + prefix, e.g. 120 → "+120 XP" */
export function formatXp(xp: number): string {
  return `+${xp.toLocaleString()} XP`;
}

/** Format an accuracy percentage to one decimal place, e.g. 95.3333 → "95.3%" */
export function formatAccuracy(pct: number): string {
  return `${pct.toFixed(1)}%`;
}

/** Truncate a display name to a maximum length with ellipsis. */
export function truncateName(name: string, maxLen = 16): string {
  if (name.length <= maxLen) return name;
  return `${name.slice(0, maxLen - 1)}…`;
}
