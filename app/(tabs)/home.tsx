import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  SafeAreaView,
  AppState,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useUserStore } from '../../src/stores/userStore';
import { useStreak } from '../../src/hooks/useStreak';
import { useDailyChallenge } from '../../src/hooks/useDailyChallenge';
import { usePendingAchievements } from '../../src/hooks/usePendingAchievements';
import { XpBar } from '../../src/components/XpBar';
import { StreakBadge } from '../../src/components/StreakBadge';
import { AchievementToast } from '../../src/components/AchievementToast';
import { StatCard } from '../../src/components/StatCard';
import { formatAccuracy } from '../../src/utils/formatters';

export default function HomeScreen() {
  const user = useUserStore((s) => s.user);
  const refreshStreak = useUserStore((s) => s.refreshStreak);
  const { currentStreak, level, totalXp, xpProgress, xpToNext } = useStreak();
  const { challenge, isCompleted, isLoading: challengeLoading } = useDailyChallenge(user?.user_id ?? null);
  const { pending, markShown } = usePendingAchievements(user?.user_id ?? null);

  // Refresh streak whenever the app comes to the foreground
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') refreshStreak();
    });
    return () => sub.remove();
  }, []);

  if (!user) return null;

  return (
    <SafeAreaView style={styles.container}>
      {/* Achievement toast overlay */}
      {pending[0] && (
        <AchievementToast
          achievement={pending[0]}
          onDismiss={markShown}
        />
      )}

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good{getTimeOfDay()},</Text>
            <Text style={styles.name}>{user.display_name ?? 'Driller'} 👋</Text>
          </View>
          <StreakBadge streak={currentStreak} size="md" />
        </View>

        {/* XP Progress */}
        <View style={styles.xpSection}>
          <XpBar
            currentXp={totalXp}
            totalXp={totalXp}
            level={level}
            progress={xpProgress}
            xpToNext={xpToNext}
          />
        </View>

        {/* Daily Challenge Card */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Challenge</Text>
          <Pressable
            style={({ pressed }) => [
              styles.challengeCard,
              pressed && styles.cardPressed,
              isCompleted && styles.challengeCardCompleted,
            ]}
            onPress={() => router.push('/daily-challenge/index')}
            disabled={isCompleted || challengeLoading}
            accessibilityRole="button"
          >
            <View style={styles.challengeLeft}>
              <View style={[styles.challengeIcon, isCompleted && styles.challengeIconDone]}>
                <Ionicons
                  name={isCompleted ? 'checkmark-circle' : 'calendar'}
                  size={24}
                  color={isCompleted ? colors.success : colors.primary}
                />
              </View>
              <View>
                <Text style={styles.challengeTitle}>
                  {isCompleted ? 'Completed!' : "Today's Challenge"}
                </Text>
                <Text style={styles.challengeSub}>
                  {isCompleted
                    ? 'Come back tomorrow'
                    : challenge
                    ? `${challenge.question_count} questions · ${challenge.xp_reward} XP`
                    : 'Loading…'}
                </Text>
              </View>
            </View>
            {!isCompleted && (
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            )}
          </Pressable>
        </View>

        {/* Quick Practice */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Practice</Text>
          <View style={styles.quickGrid}>
            {QUICK_MODES.map(({ label, icon, params, accent }) => (
              <Pressable
                key={label}
                style={({ pressed }) => [
                  styles.quickCard,
                  { borderTopColor: accent },
                  pressed && styles.cardPressed,
                ]}
                onPress={() => router.push({ pathname: '/drill/config', params })}
                accessibilityRole="button"
              >
                <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={24} color={accent} />
                <Text style={styles.quickLabel}>{label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.section}>
          <View style={styles.statsRow}>
            <StatCard
              label="Current Streak"
              value={`${currentStreak}d`}
              accent={colors.streak}
            />
            <StatCard
              label="Level"
              value={level}
              accent={colors.primary}
            />
            <StatCard
              label="Total XP"
              value={totalXp >= 1000 ? `${(totalXp / 1000).toFixed(1)}k` : totalXp}
              accent={colors.xp}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function getTimeOfDay(): string {
  const h = new Date().getHours();
  if (h < 12) return ' morning';
  if (h < 17) return ' afternoon';
  return ' evening';
}

const QUICK_MODES = [
  { label: '2 min Blitz', icon: 'flash', accent: colors.opAdd ?? colors.primary, params: { timed: '1', timeLimitSecs: '120', difficulty: 'MEDIUM' } },
  { label: 'Untimed Flow', icon: 'infinite', accent: colors.success, params: { timed: '0', difficulty: 'EASY' } },
  { label: 'Hard Mode', icon: 'skull', accent: colors.error, params: { timed: '1', timeLimitSecs: '60', difficulty: 'HARD' } },
  { label: 'Custom', icon: 'options', accent: colors.textMuted, params: { custom: '1' } },
];

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingBottom: spacing.xxl, gap: spacing.lg },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  greeting: { ...typography.caption, color: colors.textMuted, textTransform: 'capitalize' },
  name: { ...typography.h2, color: colors.text, marginTop: 2 },
  xpSection: { paddingTop: spacing.xs },
  section: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  sectionTitle: { ...typography.captionSemiBold, color: colors.textMuted, letterSpacing: 1, textTransform: 'uppercase' },
  challengeCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: colors.primary + '40',
  },
  challengeCardCompleted: { borderColor: colors.success + '40' },
  cardPressed: { opacity: 0.8 },
  challengeLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  challengeIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primary + '1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  challengeIconDone: { backgroundColor: colors.success + '1A' },
  challengeTitle: { ...typography.bodySemiBold, color: colors.text },
  challengeSub: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  quickCard: {
    width: '47%',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
    borderTopWidth: 3,
  },
  quickLabel: { ...typography.bodySemiBold, color: colors.text, fontSize: 14 },
  statsRow: { flexDirection: 'row', gap: spacing.sm },
});
