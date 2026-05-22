import { DrillConfig } from '../models/DrillConfig';
import { Answer } from '../models/Answer';
import { Session } from '../models/Session';

export const SessionController = {
  /**
   * Create and persist a new session row at the moment the user taps "Start".
   * Returns a session_id that is passed to the question screen and used for
   * all subsequent recordAnswer() calls.
   */
  async startSession(userId: string, config: DrillConfig): Promise<string> {
    // TODO:
    // 1. Generate a new session_id via generateUUID()
    // 2. Insert a minimal session row into SessionRepository (correct/incorrect = 0,
    //    accuracy_pct = 0, avg_response_ms = 0, xp_earned = 0, completed_at = now)
    // 3. Return the session_id
    throw new Error('Not implemented');
  },

  /**
   * Persist all answers for a completed session, then compute and save final metrics.
   * Triggers XpController and AchievementController as side-effects.
   * Returns the completed Session row and any level-up information.
   */
  async completeSession(
    sessionId: string,
    userId: string,
    answers: Omit<Answer, 'session_id'>[],
    config: DrillConfig,
  ): Promise<{ session: Session; leveledUp: boolean; newLevel: number }> {
    // TODO:
    // 1. Bulk-insert all answer rows via AnswerRepository.bulkCreate()
    // 2. Compute session metrics: correct, incorrect, accuracy_pct, avg_response_ms
    // 3. Calculate XP via XpController.calculateXp(answers, config)
    // 4. Update the session row with final metrics and xp_earned
    // 5. Upsert operation_stats for each operation type that appeared in this session
    //    via OperationStatsRepository.upsert()
    // 6. Append XP event to xp_ledger via XpLedgerRepository.append()
    // 7. Apply XP gain to user via UserController.applyXpGain() — get leveledUp flag
    // 8. Trigger achievement checks via AchievementController.checkAll()
    // 9. Refresh streak via UserController.refreshStreak()
    // 10. Return { session, leveledUp, newLevel }
    throw new Error('Not implemented');
  },
};
