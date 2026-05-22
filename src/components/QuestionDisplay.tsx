import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from '../constants/theme';
import { OperationType, OPERATIONS } from '../constants/operations';

interface QuestionDisplayProps {
  questionText: string;
  operationType: OperationType;
  currentAnswer: string;
  questionNumber: number;
  totalQuestions: number;
}

export function QuestionDisplay({
  questionText,
  operationType,
  currentAnswer,
  questionNumber,
  totalQuestions,
}: QuestionDisplayProps) {
  const opConfig = OPERATIONS[operationType];
  const accentColor = colors[`op${operationType.charAt(0)}${operationType.slice(1).toLowerCase()}` as keyof typeof colors] ?? colors.primary;

  return (
    <View style={styles.container}>
      {/* Progress indicator */}
      <Text style={styles.progress}>
        {questionNumber} / {totalQuestions}
      </Text>

      {/* Operation badge */}
      <View style={[styles.badge, { backgroundColor: accentColor + '26' }]}>
        <Text style={[styles.badgeText, { color: accentColor }]}>
          {opConfig?.symbol ?? operationType}  {opConfig?.label ?? operationType}
        </Text>
      </View>

      {/* Question text */}
      <View style={styles.questionBox}>
        <Text style={styles.questionText} numberOfLines={2} adjustsFontSizeToFit>
          {questionText}
        </Text>
        <Text style={styles.equals}>=</Text>
      </View>

      {/* Live answer input display */}
      <View style={styles.answerBox}>
        <Text style={[styles.answerText, !currentAnswer && styles.answerPlaceholder]}>
          {currentAnswer || '?'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  progress: {
    ...typography.caption,
    color: colors.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  badgeText: {
    ...typography.captionSemiBold,
    fontSize: 13,
  },
  questionBox: {
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  questionText: {
    ...typography.display,
    color: colors.text,
    textAlign: 'center',
    fontSize: 48,
    lineHeight: 56,
  },
  equals: {
    ...typography.h2,
    color: colors.textMuted,
  },
  answerBox: {
    minWidth: 160,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
  },
  answerText: {
    ...typography.h1,
    color: colors.text,
    fontSize: 36,
  },
  answerPlaceholder: {
    color: colors.textDisabled,
  },
});
