import { getDatabase } from '../context';
import { XpLedger } from '../../models/XpLedger';

export const XpLedgerRepository = {
  async append(entry: XpLedger): Promise<void> {
    // TODO: INSERT INTO xp_ledger (ledger_id, user_id, session_id, xp_amount, reason, earned_at)
    //   VALUES (?, ?, ?, ?, ?, ?)
    // This table is append-only — never UPDATE or DELETE rows.
    throw new Error('Not implemented');
  },

  async totalXpByUser(userId: string): Promise<number> {
    // TODO: SELECT COALESCE(SUM(xp_amount), 0) FROM xp_ledger WHERE user_id = ?
    // Used to recompute total_xp if the users table is ever reset/synced.
    throw new Error('Not implemented');
  },

  async findByUser(userId: string, limit = 50): Promise<XpLedger[]> {
    // TODO: SELECT * FROM xp_ledger WHERE user_id = ? ORDER BY earned_at DESC LIMIT ?
    // Used on the XP history screen (future feature).
    throw new Error('Not implemented');
  },
};
