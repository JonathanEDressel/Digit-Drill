/**
 * A simple mulberry32 seeded pseudo-random number generator.
 * Returns a function that produces floats in [0, 1) deterministically from a seed.
 * Used by DailyChallengeController so all users on the same date get the same questions.
 */
export function createSeededRng(seed: number): () => number {
  let s = seed >>> 0;
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Derive a numeric seed from a YYYY-MM-DD date string.
 * Same date always produces the same seed across all devices.
 */
export function seedFromDate(dateKey: string): number {
  // Simple djb2-style hash over the date string characters
  let hash = 5381;
  for (let i = 0; i < dateKey.length; i++) {
    hash = ((hash << 5) + hash + dateKey.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Pick `count` random integers in [min, max] using a seeded RNG.
 */
export function seededRandomInts(
  rng: () => number,
  min: number,
  max: number,
  count: number,
): number[] {
  return Array.from({ length: count }, () => Math.floor(rng() * (max - min + 1)) + min);
}
