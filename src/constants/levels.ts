// XP required to reach each level (index = level number, value = cumulative XP needed).
// Level 1 starts at 0 XP. Uses an exponential curve: xp(n) = floor(100 * 1.25^(n-1))
// Levels 1–50 pre-computed.

export const LEVEL_XP_THRESHOLDS: number[] = [
  0,       // Level 1  — starting point
  100,     // Level 2
  225,     // Level 3
  381,     // Level 4
  576,     // Level 5
  820,     // Level 6
  1125,    // Level 7
  1506,    // Level 8
  1983,    // Level 9
  2578,    // Level 10
  3323,    // Level 11
  4254,    // Level 12
  5417,    // Level 13
  6872,    // Level 14
  8690,    // Level 15
  10962,   // Level 16
  13703,   // Level 17
  17128,   // Level 18
  21360,   // Level 19
  26700,   // Level 20
  33375,   // Level 21
  41719,   // Level 22
  52148,   // Level 23
  65186,   // Level 24
  81482,   // Level 25
  101852,  // Level 26
  127315,  // Level 27
  159144,  // Level 28
  198930,  // Level 29
  248662,  // Level 30
  310827,  // Level 31
  388534,  // Level 32
  485667,  // Level 33
  607084,  // Level 34
  758855,  // Level 35
  948568,  // Level 36
  1185710, // Level 37
  1482137, // Level 38
  1852671, // Level 39
  2315839, // Level 40
  2894799, // Level 41
  3618498, // Level 42
  4523122, // Level 43
  5653902, // Level 44
  7067377, // Level 45
  8834221, // Level 46
  11042776,// Level 47
  13803470,// Level 48
  17254337,// Level 49
  21567921,// Level 50
];

export const MAX_LEVEL = 50;

/** Return the level number (1-based) for a given total XP amount. */
export function getLevelForXp(totalXp: number): number {
  for (let i = LEVEL_XP_THRESHOLDS.length - 1; i >= 0; i--) {
    if (totalXp >= LEVEL_XP_THRESHOLDS[i]) return i + 1;
  }
  return 1;
}

/** Return XP needed to reach the next level from current total. */
export function xpToNextLevel(totalXp: number): number {
  const level = getLevelForXp(totalXp);
  if (level >= MAX_LEVEL) return 0;
  return LEVEL_XP_THRESHOLDS[level] - totalXp;
}

/** Return XP progress [0..1] within the current level band. */
export function levelProgress(totalXp: number): number {
  const level = getLevelForXp(totalXp);
  if (level >= MAX_LEVEL) return 1;
  const start = LEVEL_XP_THRESHOLDS[level - 1];
  const end = LEVEL_XP_THRESHOLDS[level];
  return (totalXp - start) / (end - start);
}
