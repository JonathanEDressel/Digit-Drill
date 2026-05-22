import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../src/constants/theme';
import { useUserStore } from '../src/stores/userStore';
import { useStreak } from '../src/hooks/useStreak';
import { XpBar } from '../src/components/XpBar';
import { StreakBadge } from '../src/components/StreakBadge';
import { formatXp } from '../src/utils/formatters';

export default function ProfileScreen() {
  const user = useUserStore((s) => s.user);
  const { level, totalXp: xp, xpToNext, xpProgress, currentStreak: streakDays } = useStreak();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(user?.display_name ?? '?')[0].toUpperCase()}
            </Text>
          </View>
          <Text style={styles.displayName}>{user?.display_name ?? 'Player'}</Text>
          <StreakBadge streak={streakDays} size="md" />
        </View>

        {/* XP Bar */}
        <View style={styles.xpSection}>
          <XpBar currentXp={xp} totalXp={xp} level={level} progress={xpProgress} xpToNext={xpToNext} />
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatCell label="Level" value={String(level)} />
          <View style={styles.statsDivider} />
          <StatCell label="Total XP" value={formatXp(xp)} />
          <View style={styles.statsDivider} />
          <StatCell label="Streak" value={`${streakDays}d`} />
        </View>

        {/* Recent achievements placeholder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Achievements</Text>
          <Text style={styles.emptyText}>
            Complete sessions to unlock achievements!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCell({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statCell}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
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
  headerTitle: { ...typography.h3, color: colors.text },
  scroll: { paddingBottom: 40, gap: spacing.xl },
  avatarSection: { alignItems: 'center', gap: spacing.md, paddingTop: spacing.lg },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.primary + '30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 40, color: colors.primary, fontWeight: '700' },
  displayName: { ...typography.h2, color: colors.text },
  xpSection: { paddingHorizontal: spacing.lg },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
  },
  statCell: { flex: 1, alignItems: 'center', gap: 4 },
  statValue: { ...typography.h3, color: colors.text },
  statLabel: { ...typography.caption, color: colors.textMuted },
  statsDivider: { width: 1, backgroundColor: colors.overlay16 },
  section: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  sectionTitle: {
    ...typography.captionSemiBold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  emptyText: { ...typography.body, color: colors.textDisabled },
});
