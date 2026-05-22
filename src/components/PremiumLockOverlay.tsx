import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, typography } from '../constants/theme';

interface PremiumLockOverlayProps {
  onUpgrade: () => void;
  featureLabel?: string;
}

export function PremiumLockOverlay({
  onUpgrade,
  featureLabel = 'Premium Feature',
}: PremiumLockOverlayProps) {
  return (
    <View style={styles.container} pointerEvents="box-none">
      <LinearGradient
        colors={['transparent', colors.bg + 'CC', colors.bg]}
        style={StyleSheet.absoluteFill}
        locations={[0, 0.4, 1]}
      />
      <View style={styles.content}>
        <View style={styles.lockIcon}>
          <Ionicons name="lock-closed" size={28} color={colors.xp} />
        </View>
        <Text style={styles.title}>{featureLabel}</Text>
        <Text style={styles.subtitle}>Unlock with Digit Drill Premium</Text>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={onUpgrade}
          accessibilityRole="button"
          accessibilityLabel="Upgrade to Premium"
        >
          <Ionicons name="star" size={16} color="#FFFFFF" />
          <Text style={styles.buttonText}>Upgrade to Premium</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: spacing.xl,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  content: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  lockIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.xp + '26',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.h3,
    color: colors.text,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  button: {
    flexDirection: 'row',
    gap: spacing.xs,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.full,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    ...typography.bodySemiBold,
    color: '#FFFFFF',
  },
});
