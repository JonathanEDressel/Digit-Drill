import { getDatabase } from '../context';
import { OperationStats } from '../../models/OperationStats';
import { OperationType } from '../../constants/operations';

export const OperationStatsRepository = {
  async upsert(stats: OperationStats): Promise<void> {
    // TODO: INSERT OR REPLACE into operation_stats using parameterized query.
    // The UNIQUE(user_id, operation_type) constraint means this upserts correctly.
    // Update: total_attempted, total_correct, accuracy_pct, avg_response_ms,
    // best_response_ms, sessions_count, last_practiced_at.
    throw new Error('Not implemented');
  },

  async findByUser(userId: string): Promise<OperationStats[]> {
    // TODO: SELECT * FROM operation_stats WHERE user_id = ?
    // Returns all operation rows for the stats dashboard.
    throw new Error('Not implemented');
  },

  async findByOperation(userId: string, operationType: OperationType): Promise<OperationStats | null> {
    // TODO: SELECT * FROM operation_stats WHERE user_id = ? AND operation_type = ?
    throw new Error('Not implemented');
  },

  async getWeakestOperations(userId: string, limit = 3): Promise<OperationStats[]> {
    // TODO: SELECT * FROM operation_stats
    //   WHERE user_id = ? AND total_attempted >= 10
    //   ORDER BY accuracy_pct ASC LIMIT ?
    // Returns the operations with the lowest rolling accuracy.
    throw new Error('Not implemented');
  },

  async getStrongestOperations(userId: string, limit = 3): Promise<OperationStats[]> {
    // TODO: SELECT * FROM operation_stats
    //   WHERE user_id = ? AND total_attempted >= 10
    //   ORDER BY accuracy_pct DESC LIMIT ?
    throw new Error('Not implemented');
  },
};
