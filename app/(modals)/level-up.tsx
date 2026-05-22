import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useSessionStore } from '../../src/stores/sessionStore';

export default function LevelUpModal() {
  const newLevel = useSessionStore((s) => s.newLevel);
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 7 }).start();
    Animated.timing(opacityAnim, { toValue: 1, duration: 200, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={[styles.overlay, { opacity: opacityAnim }]}>
      <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.iconWrap}>
          <Ionicons name="arrow-up-circle" size={64} color={colors.primary} />
        </View>

        <Text style={styles.levelLabel}>LEVEL UP</Text>
        <Text style={styles.levelNumber}>{newLevel}</Text>
        <Text style={styles.subtitle}>You've reached a new level! Keep drilling to unlock more.</Text>

        <Pressable
          style={({ pressed }) => [styles.continueBtn, pressed && styles.btnPressed]}
          onPress={() => router.back()}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xxl,
    alignItems: 'center',
    gap: spacing.md,
    width: '100%',
    borderWidth: 1,
    borderColor: colors.primary + '40',
  },
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primary + '1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelLabel: {
    ...typography.captionSemiBold,
    color: colors.primary,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  levelNumber: {
    fontSize: 72,
    fontWeight: '800',
    color: colors.text,
    lineHeight: 80,
  },
  subtitle: { ...typography.body, color: colors.textMuted, textAlign: 'center', lineHeight: 22 },
  continueBtn: {
    marginTop: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    height: 52,
    paddingHorizontal: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPressed: { opacity: 0.85 },
  continueBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
});
