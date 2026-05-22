import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from '../constants/theme';
import { Difficulty } from '../constants/operations';

interface DifficultySelectorProps {
  selected: Difficulty;
  onChange: (difficulty: Difficulty) => void;
}

const OPTIONS: { value: Difficulty; label: string; color: string }[] = [
  { value: 'EASY', label: 'Easy', color: colors.success },
  { value: 'MEDIUM', label: 'Medium', color: colors.xp },
  { value: 'HARD', label: 'Hard', color: colors.error },
];

export function DifficultySelector({ selected, onChange }: DifficultySelectorProps) {
  return (
    <View style={styles.container}>
      {OPTIONS.map(({ value, label, color }) => {
        const isSelected = selected === value;
        return (
          <Pressable
            key={value}
            style={({ pressed }) => [
              styles.pill,
              isSelected && { backgroundColor: color + '26', borderColor: color },
              pressed && styles.pillPressed,
            ]}
            onPress={() => onChange(value)}
            accessibilityLabel={label}
            accessibilityState={{ selected: isSelected }}
            accessibilityRole="radio"
          >
            <Text style={[styles.pillText, isSelected && { color }]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  pill: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  pillPressed: {
    opacity: 0.75,
  },
  pillText: {
    ...typography.bodySemiBold,
    color: colors.textMuted,
    fontSize: 14,
  },
});
