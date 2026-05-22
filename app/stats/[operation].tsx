import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { OPERATIONS, OperationType } from '../../src/constants/operations';
import { StatCard } from '../../src/components/StatCard';

// Placeholder stats until StatsController is wired
const EMPTY_STATS = {
  totalAttempted: 0,
  totalCorrect: 0,
  accuracy: 0,
  avgResponseMs: 0,
  fastestMs: 0,
};

export default function OperationStatsScreen() {
  const { operation } = useLocalSearchParams<{ operation: string }>();
  const op = operation as OperationType;
  const opInfo = OPERATIONS[op];
  const [stats] = useState(EMPTY_STATS);

  const accuracy = stats.totalAttempted > 0
    ? (stats.totalCorrect / stats.totalAttempted) * 100
    : 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={[styles.opSymbol, { color: opInfo?.color ?? colors.primary }]}>
            {opInfo?.symbol ?? op}
          </Text>
          <Text style={styles.headerTitle}>{opInfo?.label ?? op}</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.statsGrid}>
          <StatCard label="Total Attempted" value={stats.totalAttempted} accent={colors.primary} />
          <StatCard
            label="Accuracy"
            value={`${accuracy.toFixed(1)}%`}
            accent={accuracy >= 80 ? colors.success : accuracy >= 60 ? colors.xp : colors.error}
          />
        </View>
        <View style={styles.statsGrid}>
          <StatCard
            label="Avg Response"
            value={stats.avgResponseMs > 0 ? `${(stats.avgResponseMs / 1000).toFixed(1)}s` : '—'}
            accent={colors.primary}
          />
          <StatCard
            label="Fastest"
            value={stats.fastestMs > 0 ? `${(stats.fastestMs / 1000).toFixed(1)}s` : '—'}
            accent={colors.success}
          />
        </View>

        {/* Accuracy bar */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Accuracy</Text>
          <View style={styles.bigBar}>
            <View
              style={[
                styles.bigBarFill,
                {
                  width: `${accuracy}%` as `${number}%`,
                  backgroundColor:
                    accuracy >= 80 ? colors.success : accuracy >= 60 ? colors.xp : colors.error,
                },
              ]}
            />
          </View>
          <Text style={styles.bigBarLabel}>{accuracy.toFixed(1)}% correct</Text>
        </View>

        <View style={styles.emptyNote}>
          <Ionicons name="information-circle-outline" size={20} color={colors.textMuted} />
          <Text style={styles.emptyNoteText}>
            Complete sessions with {opInfo?.label ?? op} to see your trend data here.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  opSymbol: { ...typography.h2 },
  headerTitle: { ...typography.h3, color: colors.text },
  scroll: { paddingBottom: 40, gap: spacing.lg, paddingTop: spacing.md },
  statsGrid: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg },
  card: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  cardTitle: { ...typography.captionSemiBold, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1 },
  bigBar: {
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.overlay16,
    overflow: 'hidden',
  },
  bigBarFill: { height: '100%', borderRadius: 6 },
  bigBarLabel: { ...typography.caption, color: colors.textMuted },
  emptyNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  emptyNoteText: { ...typography.caption, color: colors.textMuted, flex: 1, lineHeight: 18 },
});
