import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Vibration,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, spacing, radius, typography } from '../constants/theme';

interface NumericKeypadProps {
  onPress: (value: string) => void;
  onDelete: () => void;
  onSubmit: () => void;
  disabled?: boolean;
  showDecimal?: boolean;
}

const ROWS = [
  ['7', '8', '9'],
  ['4', '5', '6'],
  ['1', '2', '3'],
  ['.', '0', '⌫'],
];

export function NumericKeypad({
  onPress,
  onDelete,
  onSubmit,
  disabled = false,
  showDecimal = true,
}: NumericKeypadProps) {
  const handleKey = async (key: string) => {
    if (disabled) return;
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (key === '⌫') {
      onDelete();
    } else {
      onPress(key);
    }
  };

  return (
    <View style={styles.container}>
      {ROWS.map((row, ri) => (
        <View key={ri} style={styles.row}>
          {row.map((key) => {
            const isDecimal = key === '.';
            const isDelete = key === '⌫';
            if (isDecimal && !showDecimal) {
              return <View key={key} style={styles.tile} />;
            }
            return (
              <Pressable
                key={key}
                style={({ pressed }) => [
                  styles.tile,
                  isDelete && styles.deleteTile,
                  pressed && styles.tilePressed,
                  disabled && styles.tileDisabled,
                ]}
                onPress={() => handleKey(key)}
                accessibilityLabel={isDelete ? 'Delete' : key}
                accessibilityRole="button"
              >
                <Text style={[styles.tileText, isDelete && styles.deleteText]}>
                  {key}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}
      <Pressable
        style={({ pressed }) => [
          styles.submitButton,
          pressed && styles.submitPressed,
          disabled && styles.tileDisabled,
        ]}
        onPress={onSubmit}
        disabled={disabled}
        accessibilityLabel="Submit answer"
        accessibilityRole="button"
      >
        <Text style={styles.submitText}>Submit</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tile: {
    flex: 1,
    height: 64,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tilePressed: {
    backgroundColor: colors.surface,
    transform: [{ scale: 0.96 }],
  },
  tileDisabled: {
    opacity: 0.4,
  },
  deleteTile: {
    backgroundColor: colors.overlay16,
  },
  tileText: {
    ...typography.h3,
    color: colors.text,
  },
  deleteText: {
    color: colors.textMuted,
    fontSize: 22,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  submitPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  submitText: {
    ...typography.bodySemiBold,
    color: '#FFFFFF',
    fontSize: 18,
  },
});
