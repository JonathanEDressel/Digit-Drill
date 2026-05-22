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
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useSessionStore } from '../../src/stores/sessionStore';
import { useUserStore } from '../../src/stores/userStore';
import { useStreak } from '../../src/hooks/useStreak';
import { StatCard } from '../../src/components/StatCard';
import { formatAccuracy, formatResponseTime } from '../../src/utils/formatters';

export default function DrillSummaryScreen() {
  const answers = useSessionStore((s) => s.answers);
  const xpEarned = useSessionStore((s) => s.xpEarned);
  const leveledUp = useSessionStore((s) => s.leveledUp);
  const newLevel = useSessionStore((s) => s.newLevel);
  const reset = useSessionStore((s) => s.reset);
  const { level } = useStreak();

  const correct = answers.filter((a) => a.is_correct === 1).length;
  const total = answers.length;
  const accuracy = total > 0 ? (correct / total) * 100 : 0;
  const avgMs =
    total > 0 ? answers.reduce((sum, a) => sum + a.response_ms, 0) / total : 0;

  const handleDone = () => {
    reset();
    router.replace('/(tabs)/home');
  };

  const handleDrillAgain = () => {
    reset();
    router.replace('/(tabs)/practice');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <LinearGradient
          colors={[colors.primary + '30', 'transparent']}
          style={styles.hero}
        >
          <View style={styles.resultIcon}>
            <Ionicons
              name={accuracy >= 80 ? 'trophy' : accuracy >= 60 ? 'thumbs-up' : 'refresh-circle'}
              size={48}
              color={accuracy >= 80 ? colors.xp : accuracy >= 60 ? colors.success : colors.textMuted}
            />
          </View>
          <Text style={styles.heroTitle}>
            {accuracy >= 90
              ? 'Perfect!'
              : accuracy >= 70
              ? 'Great work!'
              : accuracy >= 50
              ? 'Keep going!'
              : 'Keep practicing!'}
          </Text>

          {/* XP earned */}
          <View style={styles.xpBadge}>
            <Ionicons name="flash" size={16} color={colors.xp} />
            <Text style={styles.xpText}>+{xpEarned} XP</Text>
          </View>

          {/* Level up */}
          {leveledUp && (
            <View style={styles.levelUpBadge}>
              <Ionicons name="arrow-up-circle" size={16} color={colors.primary} />
              <Text style={styles.levelUpText}>Level Up → {newLevel}</Text>
            </View>
          )}
        </LinearGradient>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          <StatCard
            label="Accuracy"
            value={formatAccuracy(accuracy)}
            accent={accuracy >= 80 ? colors.success : accuracy >= 60 ? colors.xp : colors.error}
          />
          <StatCard
            label="Avg Speed"
            value={formatResponseTime(avgMs)}
            accent={colors.primary}
          />
        </View>
        <View style={styles.statsGrid}>
          <StatCard label="Correct" value={correct} accent={colors.success} />
          <StatCard label="Incorrect" value={total - correct} accent={colors.error} />
        </View>

        {/* Answer breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Answer Review</Text>
          <View style={styles.answerList}>
            {answers.map((a, i) => (
              <View key={i} style={[styles.answerRow, a.is_correct ? styles.answerCorrect : styles.answerWrong]}>
                <Ionicons
                  name={a.is_correct ? 'checkmark-circle' : 'close-circle'}
                  size={18}
                  color={a.is_correct ? colors.success : colors.error}
                />
                <Text style={styles.answerQuestion} numberOfLines={1}>{a.question_text}</Text>
                <Text style={styles.answerValue}>
                  {a.is_correct ? a.correct_answer : `${a.user_answer} (${a.correct_answer})`}
                </Text>
                <Text style={styles.answerTime}>{formatResponseTime(a.response_ms)}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Footer actions */}
      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.btnPressed]}
          onPress={handleDrillAgain}
        >
          <Ionicons name="refresh" size={18} color="#FFFFFF" />
          <Text style={styles.primaryBtnText}>Drill Again</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.secondaryBtn, pressed && styles.btnPressed]}
          onPress={handleDone}
        >
          <Text style={styles.secondaryBtnText}>Done</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingBottom: 120, gap: spacing.lg },
  hero: {
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  resultIcon: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: { ...typography.h1, color: colors.text, textAlign: 'center' },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.xp + '26',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  xpText: { ...typography.bodySemiBold, color: colors.xp },
  levelUpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.primary + '26',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  levelUpText: { ...typography.bodySemiBold, color: colors.primary },
  statsGrid: {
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
  answerList: { gap: 2 },
  answerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.card,
  },
  answerCorrect: { borderLeftWidth: 3, borderLeftColor: colors.success },
  answerWrong: { borderLeftWidth: 3, borderLeftColor: colors.error },
  answerQuestion: { ...typography.caption, color: colors.textSecondary, flex: 1 },
  answerValue: { ...typography.captionSemiBold, color: colors.text },
  answerTime: { ...typography.caption, color: colors.textDisabled, width: 44, textAlign: 'right' },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: colors.bg,
    borderTopWidth: 1,
    borderTopColor: colors.overlay16,
    gap: spacing.sm,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  secondaryBtn: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  btnPressed: { opacity: 0.85 },
  primaryBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
  secondaryBtnText: { ...typography.body, color: colors.textMuted },
});
