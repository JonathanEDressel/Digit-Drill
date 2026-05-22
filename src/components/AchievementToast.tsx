import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, shadows } from '../constants/theme';
import { PendingAchievement } from '../hooks/usePendingAchievements';

interface AchievementToastProps {
  achievement: PendingAchievement;
  onDismiss: (achievementId: string) => void;
  autoDismissMs?: number;
}

export function AchievementToast({
  achievement,
  onDismiss,
  autoDismissMs = 3500,
}: AchievementToastProps) {
  const translateY = useRef(new Animated.Value(-120)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Slide in
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 80,
        friction: 12,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto-dismiss
    const timer = setTimeout(() => dismiss(), autoDismissMs);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -120,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => onDismiss(achievement.achievementId));
  };

  return (
    <Animated.View
      style={[styles.container, { transform: [{ translateY }], opacity }]}
    >
      <Pressable style={styles.inner} onPress={dismiss} accessibilityRole="button">
        <View style={styles.iconWrap}>
          <Ionicons
            name={(achievement.iconName as keyof typeof Ionicons.glyphMap) ?? 'trophy'}
            size={28}
            color={colors.xp}
          />
        </View>
        <View style={styles.textWrap}>
          <Text style={styles.label}>Achievement Unlocked!</Text>
          <Text style={styles.title} numberOfLines={1}>{achievement.title}</Text>
          <Text style={styles.desc} numberOfLines={2}>{achievement.description}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 56,
    left: spacing.md,
    right: spacing.md,
    zIndex: 999,
    ...shadows.lg,
  },
  inner: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.md,
    gap: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.xp,
    alignItems: 'center',
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.xp + '26',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  label: {
    ...typography.caption,
    color: colors.xp,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    ...typography.bodySemiBold,
    color: colors.text,
  },
  desc: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
