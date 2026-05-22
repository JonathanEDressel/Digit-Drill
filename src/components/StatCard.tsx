import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from '../constants/theme';

interface StatCardProps {
  label: string;
  value: string | number;
  subLabel?: string;
  accent?: string;
}

export function StatCard({ label, value, subLabel, accent = colors.primary }: StatCardProps) {
  return (
    <View style={[styles.card, { borderTopColor: accent }]}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {subLabel ? <Text style={styles.subLabel}>{subLabel}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
    borderTopWidth: 3,
    flex: 1,
  },
  value: {
    ...typography.h2,
    color: colors.text,
  },
  label: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
  },
  subLabel: {
    ...typography.caption,
    color: colors.textDisabled,
    textAlign: 'center',
    fontSize: 11,
  },
});
