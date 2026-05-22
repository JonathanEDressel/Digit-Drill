import { getDatabase } from '../context';
import { Session } from '../../models/Session';

export const SessionRepository = {
  async create(session: Session): Promise<void> {
    // TODO: Insert a new session row using parameterized query.
    // Fields: session_id, user_id, operations (JSON), difficulty, timed,
    // time_limit_secs, total_questions, correct, incorrect, accuracy_pct,
    // avg_response_ms, xp_earned, completed_at.
    throw new Error('Not implemented');
  },

  async findByUser(userId: string, limit = 20): Promise<Session[]> {
    // TODO: SELECT * FROM sessions WHERE user_id = ? ORDER BY completed_at DESC LIMIT ?
    // Returns the most recent sessions for the home/practice hub list.
    throw new Error('Not implemented');
  },

  async findById(sessionId: string): Promise<Session | null> {
    // TODO: SELECT * FROM sessions WHERE session_id = ?
    throw new Error('Not implemented');
  },

  async countByUser(userId: string): Promise<number> {
    // TODO: SELECT COUNT(*) FROM sessions WHERE user_id = ?
    // Used by the stats dashboard for total sessions metric.
    throw new Error('Not implemented');
  },
};
