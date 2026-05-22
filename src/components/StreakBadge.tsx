import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../constants/theme';

interface StreakBadgeProps {
  streak: number;
  size?: 'sm' | 'md' | 'lg';
}

export function StreakBadge({ streak, size = 'md' }: StreakBadgeProps) {
  const config = SIZE_CONFIG[size];
  const isActive = streak > 0;

  return (
    <View style={[styles.badge, config.badge, !isActive && styles.inactive]}>
      <Ionicons
        name="flame"
        size={config.iconSize}
        color={isActive ? colors.streak : colors.textDisabled}
      />
      <Text style={[styles.count, config.text, !isActive && styles.inactiveText]}>
        {streak}
      </Text>
    </View>
  );
}

const SIZE_CONFIG = {
  sm: {
    badge: { paddingHorizontal: spacing.xs, paddingVertical: 2, gap: 2 },
    iconSize: 14,
    text: { fontSize: 13 },
  },
  md: {
    badge: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, gap: spacing.xs },
    iconSize: 18,
    text: { fontSize: 16 },
  },
  lg: {
    badge: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, gap: spacing.sm },
    iconSize: 24,
    text: { fontSize: 22 },
  },
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.overlay16,
    borderRadius: radius.full,
  },
  inactive: {
    backgroundColor: 'transparent',
  },
  count: {
    ...typography.bodySemiBold,
    color: colors.streak,
  },
  inactiveText: {
    color: colors.textDisabled,
  },
});
