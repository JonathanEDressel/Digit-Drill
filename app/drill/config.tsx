import React from 'react';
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
import { useSessionStore } from '../../src/stores/sessionStore';
import { useUserStore } from '../../src/stores/userStore';
import { OperationPicker } from '../../src/components/OperationPicker';
import { DifficultySelector } from '../../src/components/DifficultySelector';
import { useEntitlement } from '../../src/hooks/useEntitlement';
import type { OperationType, Difficulty } from '../../src/constants/operations';

const QUESTION_COUNTS = [10, 20, 30, 50];

export default function DrillConfigScreen() {
  const { operation } = useLocalSearchParams<{ operation?: string }>();
  const user = useUserStore((s) => s.user);
  const startSession = useSessionStore((s) => s.startSession);
  const { isPremium } = useEntitlement();

  const [selectedOps, setSelectedOps] = React.useState<OperationType[]>(
    operation ? [operation as OperationType] : ['ADD']
  );
  const [difficulty, setDifficulty] = React.useState<Difficulty>('MEDIUM');
  const [questionCount, setQuestionCount] = React.useState(20);
  const [timed, setTimed] = React.useState(false);

  const canStart = selectedOps.length > 0;

  const handleStart = async () => {
    if (!user) return;
    await startSession(user.user_id, {
      operations: selectedOps,
      difficulty,
      timed,
      timeLimitSecs: timed ? 120 : undefined,
      questionCount,
      xpMultiplier: 1,
    });
    router.push('/drill/session');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Configure Drill</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Section title="Operations">
          <OperationPicker
            selected={selectedOps}
            onToggle={(op) => {
              setSelectedOps((prev) =>
                prev.includes(op) ? prev.filter((o) => o !== op) : [...prev, op]
              );
            }}
            isPremium={isPremium}
          />
        </Section>

        <Section title="Difficulty">
          <DifficultySelector value={difficulty} onChange={setDifficulty} />
        </Section>

        <Section title="Questions">
          <View style={styles.countRow}>
            {QUESTION_COUNTS.map((n) => (
              <Pressable
                key={n}
                style={({ pressed }) => [
                  styles.countPill,
                  questionCount === n && styles.countPillActive,
                  pressed && styles.btnPressed,
                ]}
                onPress={() => setQuestionCount(n)}
              >
                <Text
                  style={[
                    styles.countPillText,
                    questionCount === n && styles.countPillTextActive,
                  ]}
                >
                  {n}
                </Text>
              </Pressable>
            ))}
          </View>
        </Section>

        <Section title="Mode">
          <Pressable
            style={({ pressed }) => [
              styles.timedRow,
              timed && styles.timedRowActive,
              pressed && styles.btnPressed,
            ]}
            onPress={() => setTimed((t) => !t)}
          >
            <View style={styles.timedLeft}>
              <Ionicons name="timer-outline" size={20} color={timed ? colors.primary : colors.textMuted} />
              <View>
                <Text style={[styles.timedTitle, timed && styles.timedTitleActive]}>Timed Mode</Text>
                <Text style={styles.timedSub}>2 minutes to answer all questions</Text>
              </View>
            </View>
            <View style={[styles.toggle, timed && styles.toggleActive]}>
              <View style={[styles.toggleThumb, timed && styles.toggleThumbActive]} />
            </View>
          </Pressable>
        </Section>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.startBtn,
            !canStart && styles.startBtnDisabled,
            pressed && canStart && styles.btnPressed,
          ]}
          onPress={handleStart}
          disabled={!canStart}
        >
          <Ionicons name="play" size={20} color="#FFFFFF" />
          <Text style={styles.startBtnText}>Start ({questionCount} questions)</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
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
  scroll: { paddingBottom: 120, gap: spacing.xl, paddingTop: spacing.md },
  section: { gap: spacing.sm, paddingHorizontal: spacing.lg },
  sectionTitle: {
    ...typography.captionSemiBold,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  countRow: { flexDirection: 'row', gap: spacing.sm },
  countPill: {
    flex: 1,
    height: 44,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  countPillActive: { borderColor: colors.primary, backgroundColor: colors.primary + '1A' },
  countPillText: { ...typography.bodySemiBold, color: colors.textSecondary },
  countPillTextActive: { color: colors.primary },
  timedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  timedRowActive: { borderColor: colors.primary },
  timedLeft: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  timedTitle: { ...typography.bodySemiBold, color: colors.textSecondary },
  timedTitleActive: { color: colors.text },
  timedSub: { ...typography.caption, color: colors.textDisabled },
  toggle: {
    width: 44,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.overlay16,
    padding: 3,
    justifyContent: 'center',
  },
  toggleActive: { backgroundColor: colors.primary },
  toggleThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#FFFFFF' },
  toggleThumbActive: { transform: [{ translateX: 18 }] },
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
