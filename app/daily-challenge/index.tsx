import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useDailyChallenge } from '../../src/hooks/useDailyChallenge';
import { useUserStore } from '../../src/stores/userStore';
import { useSessionStore } from '../../src/stores/sessionStore';
import { useEntitlement } from '../../src/hooks/useEntitlement';
import { OPERATIONS } from '../../src/constants/operations';

export default function DailyChallengeIndexScreen() {
  const user = useUserStore((s) => s.user);
  const startSession = useSessionStore((s) => s.startSession);
  const { isPremium } = useEntitlement();
  const { challenge, isCompleted, isLoading } = useDailyChallenge(user?.user_id ?? null);

  const handleStart = async () => {
    if (!challenge || !user) return;
    await startSession(user.user_id, {
      operations: challenge.operation_types as any,
      difficulty: challenge.difficulty as any,
      timed: true,
      timeLimitSecs: 300,
      questionCount: challenge.question_count,
      xpMultiplier: isPremium ? 2 : 1,
      isDailyChallenge: true,
      challengeId: challenge.challenge_id,
    });
    router.push('/daily-challenge/session');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.back} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </Pressable>

      <View style={styles.content}>
        {isLoading ? (
          <ActivityIndicator size="large" color={colors.primary} />
        ) : isCompleted ? (
          <View style={styles.completedState}>
            <View style={styles.completedIcon}>
              <Ionicons name="checkmark-circle" size={64} color={colors.success} />
            </View>
            <Text style={styles.completedTitle}>Challenge Complete!</Text>
            <Text style={styles.completedSub}>Come back tomorrow for a new challenge.</Text>
          </View>
        ) : challenge ? (
          <>
            <LinearGradient
              colors={[colors.primary + '40', 'transparent']}
              style={styles.heroBg}
            />
            <View style={styles.calendarIcon}>
              <Ionicons name="calendar" size={36} color={colors.primary} />
            </View>
            <Text style={styles.title}>Daily Challenge</Text>
            <Text style={styles.date}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </Text>

            <View style={styles.detailsCard}>
              <DetailRow icon="list" label="Questions" value={String(challenge.question_count)} />
              <View style={styles.cardDivider} />
              <DetailRow icon="timer-outline" label="Time limit" value="5 minutes" />
              <View style={styles.cardDivider} />
              <DetailRow
                icon="flash"
                label="XP Reward"
                value={isPremium ? `${challenge.xp_reward * 2} XP (2×)` : `${challenge.xp_reward} XP`}
              />
              <View style={styles.cardDivider} />
              <View style={styles.detailRow}>
                <Ionicons name="calculator-outline" size={18} color={colors.textMuted} />
                <Text style={styles.detailLabel}>Operations</Text>
                <Text style={styles.detailValue}>
                  {(challenge.operation_types as string[])
                    .map((op) => OPERATIONS[op as keyof typeof OPERATIONS]?.symbol ?? op)
                    .join('  ')}
                </Text>
              </View>
            </View>

            {isPremium && (
              <View style={styles.premiumBadge}>
                <Ionicons name="star" size={14} color={colors.xp} />
                <Text style={styles.premiumBadgeText}>2× XP active</Text>
              </View>
            )}
          </>
        ) : (
          <Text style={styles.errorText}>Could not load today's challenge.</Text>
        )}
      </View>

      {!isLoading && !isCompleted && challenge && (
        <View style={styles.footer}>
          <Pressable
            style={({ pressed }) => [styles.startBtn, pressed && styles.btnPressed]}
            onPress={handleStart}
          >
            <Ionicons name="play" size={20} color="#FFFFFF" />
            <Text style={styles.startBtnText}>Start Challenge</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.detailRow}>
      <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={18} color={colors.textMuted} />
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  back: { padding: spacing.md },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    gap: spacing.lg,
    paddingTop: spacing.md,
  },
  heroBg: { ...StyleSheet.absoluteFillObject, borderRadius: radius.xl },
  calendarIcon: {
    width: 80,
    height: 80,
    borderRadius: radius.xl,
    backgroundColor: colors.primary + '1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { ...typography.h1, color: colors.text, textAlign: 'center' },
  date: { ...typography.body, color: colors.textMuted, textAlign: 'center' },
  detailsCard: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  detailLabel: { ...typography.body, color: colors.textSecondary, flex: 1 },
  detailValue: { ...typography.bodySemiBold, color: colors.text },
  cardDivider: { height: 1, backgroundColor: colors.overlay16 },
  premiumBadge: {
    flexDirection: 'row',
    gap: spacing.xs,
    alignItems: 'center',
    backgroundColor: colors.xp + '1A',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  premiumBadgeText: { ...typography.captionSemiBold, color: colors.xp },
  completedState: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg },
  completedIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.success + '1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedTitle: { ...typography.h2, color: colors.text },
  completedSub: { ...typography.body, color: colors.textMuted, textAlign: 'center' },
  errorText: { ...typography.body, color: colors.error },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
  },
  startBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  btnPressed: { opacity: 0.85 },
  startBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
});
