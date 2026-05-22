import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useSessionStore } from '../../src/stores/sessionStore';
import { StatCard } from '../../src/components/StatCard';
import { formatAccuracy } from '../../src/utils/formatters';

export default function DailyChallengeResultScreen() {
  const answers = useSessionStore((s) => s.answers);
  const xpEarned = useSessionStore((s) => s.xpEarned);
  const leveledUp = useSessionStore((s) => s.leveledUp);
  const newLevel = useSessionStore((s) => s.newLevel);
  const reset = useSessionStore((s) => s.reset);

  const correct = answers.filter((a) => a.is_correct === 1).length;
  const total = answers.length;
  const accuracy = total > 0 ? (correct / total) * 100 : 0;

  const handleDone = () => {
    reset();
    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.primary + '40', 'transparent']}
        style={styles.bg}
        locations={[0, 0.5]}
      />

      <View style={styles.content}>
        <View style={styles.trophyWrap}>
          <Ionicons
            name={accuracy === 100 ? 'trophy' : 'star'}
            size={64}
            color={accuracy === 100 ? colors.xp : colors.primary}
          />
        </View>

        <Text style={styles.title}>
          {accuracy === 100 ? 'Perfect Score!' : accuracy >= 80 ? 'Challenge Complete!' : 'Not bad!'}
        </Text>

        <View style={styles.xpRow}>
          <Ionicons name="flash" size={20} color={colors.xp} />
          <Text style={styles.xpText}>+{xpEarned} XP earned</Text>
        </View>

        {leveledUp && (
          <View style={styles.levelUpRow}>
            <Ionicons name="arrow-up-circle" size={18} color={colors.primary} />
            <Text style={styles.levelUpText}>Level Up → {newLevel}</Text>
          </View>
        )}

        <View style={styles.statsRow}>
          <StatCard label="Accuracy" value={formatAccuracy(accuracy)} accent={accuracy >= 80 ? colors.success : colors.xp} />
          <StatCard label="Correct" value={`${correct}/${total}`} accent={colors.primary} />
        </View>

        <Text style={styles.congrats}>
          {accuracy === 100
            ? 'You nailed every question — come back tomorrow!'
            : `You got ${correct} of ${total} right. Keep practising to improve!`}
        </Text>
      </View>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.doneBtn, pressed && styles.btnPressed]}
          onPress={handleDone}
        >
          <Text style={styles.doneBtnText}>Back to Home</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  bg: { ...StyleSheet.absoluteFillObject },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  trophyWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { ...typography.h1, color: colors.text, textAlign: 'center' },
  xpRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
    backgroundColor: colors.xp + '26',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  xpText: { ...typography.bodySemiBold, color: colors.xp },
  levelUpRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    alignItems: 'center',
    backgroundColor: colors.primary + '26',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  levelUpText: { ...typography.bodySemiBold, color: colors.primary },
  statsRow: { flexDirection: 'row', gap: spacing.sm, width: '100%' },
  congrats: { ...typography.body, color: colors.textMuted, textAlign: 'center', lineHeight: 22 },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  doneBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPressed: { opacity: 0.85 },
  doneBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
});
