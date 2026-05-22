import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../constants/theme';
import {
  OperationType,
  OPERATIONS,
  FREE_OPERATIONS,
  Difficulty,
} from '../constants/operations';

interface OperationPickerProps {
  selected: OperationType[];
  isPremium: boolean;
  onToggle: (op: OperationType) => void;
  onPressPremiumLock?: (op: OperationType) => void;
}

const ALL_OPS = Object.keys(OPERATIONS) as OperationType[];

export function OperationPicker({
  selected,
  isPremium,
  onToggle,
  onPressPremiumLock,
}: OperationPickerProps) {
  return (
    <View style={styles.grid}>
      {ALL_OPS.map((op) => {
        const config = OPERATIONS[op];
        const isLocked = config.isPremium && !isPremium;
        const isSelected = selected.includes(op);
        const accentKey = `op${op.charAt(0)}${op.slice(1).toLowerCase()}` as keyof typeof colors;
        const accent = (colors[accentKey] as string) ?? colors.primary;

        return (
          <Pressable
            key={op}
            style={({ pressed }) => [
              styles.tile,
              isSelected && { borderColor: accent, borderWidth: 2, backgroundColor: accent + '1A' },
              pressed && styles.tilePressed,
            ]}
            onPress={() => {
              if (isLocked) {
                onPressPremiumLock?.(op);
              } else {
                onToggle(op);
              }
            }}
            accessibilityLabel={`${config.label}${isLocked ? ' (Premium)' : ''}`}
            accessibilityState={{ selected: isSelected }}
            accessibilityRole="checkbox"
          >
            <Text style={styles.symbol}>{config.symbol}</Text>
            <Text style={[styles.label, isSelected && { color: accent }]}>
              {config.label}
            </Text>
            {isLocked && (
              <View style={styles.lock}>
                <Ionicons name="lock-closed" size={10} color={colors.xp} />
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  tile: {
    width: '30%',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  tilePressed: {
    opacity: 0.75,
  },
  symbol: {
    fontSize: 24,
    color: colors.text,
  },
  label: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
  },
  lock: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: colors.xp + '33',
    borderRadius: radius.full,
    padding: 3,
  },
});
