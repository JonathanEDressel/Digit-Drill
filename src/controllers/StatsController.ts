import { OperationType } from '../constants/operations';

export interface AccuracyDataPoint {
  operationType: OperationType;
  accuracyPct: number;
  totalAttempted: number;
}

export interface SolveTimeTrend {
  date: string;       // YYYY-MM-DD
  avgResponseMs: number;
}

export interface StreakCalendarEntry {
  date: string;       // YYYY-MM-DD
  completed: boolean;
}

export const StatsController = {
  /**
   * Return accuracy % for each operation type the user has practiced.
   * Used for the bar chart on the stats dashboard.
   */
  async getAccuracyByOperation(userId: string): Promise<AccuracyDataPoint[]> {
    // TODO:
    // 1. OperationStatsRepository.findByUser(userId)
    // 2. Map to AccuracyDataPoint[] — include only ops with total_attempted > 0
    // 3. Sort by accuracy_pct ascending (worst first) for impactful chart ordering
    throw new Error('Not implemented');
  },

  /**
   * Return the average solve time per session over the past N days.
   * Used for the solve-time trend line chart.
   */
  async getSolveTimeTrend(userId: string, days = 30): Promise<SolveTimeTrend[]> {
    // TODO:
    // 1. SELECT date(completed_at) as date, AVG(avg_response_ms) as avgMs
    //    FROM sessions WHERE user_id = ? AND completed_at >= date('now', '-{days} days')
    //    GROUP BY date ORDER BY date ASC
    // 2. Map to SolveTimeTrend[]
    throw new Error('Not implemented');
  },

  /**
   * Return a calendar of the past 63 days (9 weeks) with a flag for days the user practiced.
   * Used for the streak calendar heatmap on the stats screen.
   */
  async getStreakCalendar(userId: string): Promise<StreakCalendarEntry[]> {
    // TODO:
    // 1. Generate the 63 day keys (YYYY-MM-DD) ending today
    // 2. SELECT DISTINCT date(completed_at) as date FROM sessions WHERE user_id = ?
    //    AND completed_at >= (63 days ago)
    // 3. Build StreakCalendarEntry[] with completed = true for practiced days
    throw new Error('Not implemented');
  },

  /**
   * Return the 3 weakest and 3 strongest operations for the insight cards on the stats screen.
   */
  async getInsights(userId: string): Promise<{
    weakest: AccuracyDataPoint[];
    strongest: AccuracyDataPoint[];
  }> {
    // TODO:
    // 1. OperationStatsRepository.getWeakestOperations(userId, 3)
    // 2. OperationStatsRepository.getStrongestOperations(userId, 3)
    // 3. Map both to AccuracyDataPoint[]
    throw new Error('Not implemented');
  },
};
