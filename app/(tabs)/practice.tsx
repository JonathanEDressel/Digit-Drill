import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  Switch,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { OperationPicker } from '../../src/components/OperationPicker';
import { DifficultySelector } from '../../src/components/DifficultySelector';
import { PremiumLockOverlay } from '../../src/components/PremiumLockOverlay';
import { useEntitlement } from '../../src/hooks/useEntitlement';
import { useUserStore } from '../../src/stores/userStore';
import { useSessionStore } from '../../src/stores/sessionStore';
import { OperationType, FREE_OPERATIONS, Difficulty } from '../../src/constants/operations';
import { DrillConfig } from '../../src/models/DrillConfig';

export default function PracticeScreen() {
  const user = useUserStore((s) => s.user);
  const startSession = useSessionStore((s) => s.startSession);
  const { isPremium } = useEntitlement();

  const [selectedOps, setSelectedOps] = useState<OperationType[]>(['ADD', 'SUB']);
  const [difficulty, setDifficulty] = useState<Difficulty>('MEDIUM');
  const [timed, setTimed] = useState(false);
  const [questionCount, setQuestionCount] = useState(20);

  const toggleOp = (op: OperationType) => {
    setSelectedOps((prev) =>
      prev.includes(op) ? prev.filter((o) => o !== op) : [...prev, op],
    );
  };

  const handleStart = async () => {
    if (!user || selectedOps.length === 0) return;
    const config: DrillConfig = {
      operations: selectedOps,
      difficulty,
      timed,
      timeLimitSecs: timed ? 120 : undefined,
      questionCount,
      xpMultiplier: 1,
      isDailyChallenge: false,
    };
    await startSession(user.user_id, config);
    router.push('/drill/session');
  };

  const canStart = selectedOps.length > 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Practice</Text>

        {/* Operation picker */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Operations</Text>
          <OperationPicker
            selected={selectedOps}
            isPremium={isPremium}
            onToggle={toggleOp}
            onPressPremiumLock={() => router.push('/(modals)/paywall')}
          />
        </View>

        {/* Difficulty */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Difficulty</Text>
          <DifficultySelector selected={difficulty} onChange={setDifficulty} />
        </View>

        {/* Question count */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Questions</Text>
          <View style={styles.countRow}>
            {[10, 20, 30, 50].map((n) => (
              <Pressable
                key={n}
                style={({ pressed }) => [
                  styles.countPill,
                  questionCount === n && styles.countPillSelected,
                  pressed && styles.countPillPressed,
                ]}
                onPress={() => setQuestionCount(n)}
              >
                <Text style={[styles.countText, questionCount === n && styles.countTextSelected]}>
                  {n}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Timed toggle */}
        <View style={styles.section}>
          <View style={styles.toggleRow}>
            <View>
              <Text style={styles.toggleLabel}>Timed Session</Text>
              <Text style={styles.toggleSub}>2 minute countdown per session</Text>
            </View>
            <Switch
              value={timed}
              onValueChange={setTimed}
              trackColor={{ false: colors.overlay16, true: colors.primary + '80' }}
              thumbColor={timed ? colors.primary : colors.textMuted}
            />
          </View>
        </View>

        {/* Selected summary */}
        <View style={styles.summary}>
          <Text style={styles.summaryText}>
            {selectedOps.length} operation{selectedOps.length !== 1 ? 's' : ''} · {difficulty.toLowerCase()} · {questionCount} Qs
            {timed ? ' · 2 min' : ' · untimed'}
          </Text>
        </View>
      </ScrollView>

      {/* Start button */}
      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.startBtn,
            !canStart && styles.startBtnDisabled,
            pressed && canStart && styles.btnPressed,
          ]}
          onPress={handleStart}
          disabled={!canStart}
          accessibilityRole="button"
        >
          <Ionicons name="play" size={20} color="#FFFFFF" />
          <Text style={styles.startBtnText}>Start Drill</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingBottom: spacing.xxl + 80, gap: spacing.xl },
  pageTitle: {
    ...typography.h1,
    color: colors.text,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  section: { gap: spacing.sm },
  sectionTitle: {
    ...typography.captionSemiBold,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.lg,
  },
  countRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  countPill: {
    flex: 1,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  countPillSelected: { borderColor: colors.primary, backgroundColor: colors.primary + '1A' },
  countPillPressed: { opacity: 0.7 },
  countText: { ...typography.bodySemiBold, color: colors.textMuted },
  countTextSelected: { color: colors.primary },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.card,
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
  },
  toggleLabel: { ...typography.bodySemiBold, color: colors.text },
  toggleSub: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  summary: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  summaryText: { ...typography.caption, color: colors.textSecondary },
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
  startBtnDisabled: { backgroundColor: colors.overlay16 },
  btnPressed: { opacity: 0.85 },
  startBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
});
