import { Answer } from '../models/Answer';
import { DrillConfig } from '../models/DrillConfig';
import { APP_CONFIG } from '../constants/config';

export const XpController = {
  /**
   * Calculate the total XP earned for a completed session.
   *
   * Formula:
   *  base = correct * APP_CONFIG.XP_BASE_CORRECT
   *  speedBonus = for each correct answer with response_ms < SPEED_THRESHOLD_MS:
   *               add (XP_BASE_CORRECT * (XP_SPEED_MULTIPLIER - 1))
   *  sessionStreakBonus = floor(consecutiveCorrect / 5) * XP_BASE_CORRECT * XP_STREAK_BONUS_PER_LEVEL
   *  total = (base + speedBonus + sessionStreakBonus) * config.xpMultiplier
   *
   * Returns the final integer XP amount.
   */
  calculateXp(answers: Omit<Answer, 'session_id'>[], config: DrillConfig): number {
    // TODO:
    // 1. Count correct answers
    // 2. Compute base XP: correct * XP_BASE_CORRECT
    // 3. Add speed bonus for answers below SPEED_THRESHOLD_MS
    // 4. Add session streak bonus based on max consecutive correct run in answers[]
    // 5. Apply config.xpMultiplier (rewarded ad double XP)
    // 6. Return Math.round(total)
    throw new Error('Not implemented');
  },

  /**
   * Build an xp_ledger entry for a completed session and append it.
   * Called by SessionController.completeSession() after XP is calculated.
   */
  async appendLedgerEntry(
    userId: string,
    sessionId: string,
    xpAmount: number,
    reason: 'SESSION_COMPLETE' | 'DAILY_CHALLENGE',
  ): Promise<void> {
    // TODO:
    // 1. Build an XpLedger row: ledger_id, user_id, session_id, xp_amount, reason, earned_at
    // 2. Call XpLedgerRepository.append(entry)
    throw new Error('Not implemented');
  },
};
