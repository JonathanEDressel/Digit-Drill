import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useUserStore } from '../../src/stores/userStore';
import { useStreak } from '../../src/hooks/useStreak';
import { StatCard } from '../../src/components/StatCard';
import { StatsController, AccuracyDataPoint, StreakCalendarEntry } from '../../src/controllers/StatsController';
import { OPERATIONS } from '../../src/constants/operations';
import { formatAccuracy, formatResponseTime } from '../../src/utils/formatters';

export default function StatsScreen() {
  const user = useUserStore((s) => s.user);
  const { currentStreak, longestStreak } = useStreak();
  const [accuracy, setAccuracy] = useState<AccuracyDataPoint[]>([]);
  const [calendar, setCalendar] = useState<StreakCalendarEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const [acc, cal] = await Promise.all([
          StatsController.getAccuracyByOperation(user.user_id).catch(() => []),
          StatsController.getStreakCalendar(user.user_id).catch(() => []),
        ]);
        setAccuracy(acc);
        setCalendar(cal);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [user?.user_id]);

  if (!user) return null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Stats</Text>

        {/* Top-line metrics */}
        <View style={styles.statsRow}>
          <StatCard label="Streak" value={`${currentStreak}d`} accent={colors.streak} />
          <StatCard label="Best" value={`${longestStreak}d`} accent={colors.xp} />
          <StatCard label="Level" value={user.level} accent={colors.primary} />
        </View>

        {/* Streak Calendar */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>9-Week Calendar</Text>
          <View style={styles.calendarGrid}>
            {calendar.map((entry, i) => (
              <View
                key={i}
                style={[styles.calDay, entry.completed && styles.calDayActive]}
              />
            ))}
            {/* Fill empty state when data not loaded */}
            {calendar.length === 0 &&
              Array.from({ length: 63 }).map((_, i) => (
                <View key={i} style={styles.calDay} />
              ))}
          </View>
        </View>

        {/* Accuracy by operation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Accuracy by Operation</Text>
          {isLoading ? (
            <ActivityIndicator color={colors.primary} style={styles.loader} />
          ) : accuracy.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="bar-chart-outline" size={36} color={colors.textDisabled} />
              <Text style={styles.emptyText}>Complete a session to see stats</Text>
            </View>
          ) : (
            <View style={styles.barList}>
              {accuracy.map((item) => {
                const config = OPERATIONS[item.operationType];
                return (
                  <View key={item.operationType} style={styles.barRow}>
                    <Text style={styles.barLabel}>{config?.symbol} {config?.label}</Text>
                    <View style={styles.barTrack}>
                      <View
                        style={[
                          styles.barFill,
                          { width: `${item.accuracyPct}%` },
                          item.accuracyPct >= 80
                            ? styles.barGood
                            : item.accuracyPct >= 60
                            ? styles.barMid
                            : styles.barBad,
                        ]}
                      />
                    </View>
                    <Text style={styles.barPct}>{formatAccuracy(item.accuracyPct)}</Text>
                  </View>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingBottom: spacing.xxl, gap: spacing.xl },
  pageTitle: {
    ...typography.h1,
    color: colors.text,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  section: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  sectionTitle: {
    ...typography.captionSemiBold,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  calDay: {
    width: 14,
    height: 14,
    borderRadius: 3,
    backgroundColor: colors.card,
  },
  calDayActive: {
    backgroundColor: colors.primary,
  },
  loader: { marginVertical: spacing.xl },
  emptyState: {
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xl,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
  },
  emptyText: { ...typography.body, color: colors.textDisabled },
  barList: { gap: spacing.sm },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  barLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    width: 100,
  },
  barTrack: {
    flex: 1,
    height: 10,
    backgroundColor: colors.card,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: radius.full },
  barGood: { backgroundColor: colors.success },
  barMid: { backgroundColor: colors.xp },
  barBad: { backgroundColor: colors.error },
  barPct: { ...typography.caption, color: colors.textMuted, width: 40, textAlign: 'right' },
});
