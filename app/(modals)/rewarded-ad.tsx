import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useSessionStore } from '../../src/stores/sessionStore';

type AdState = 'prompt' | 'loading' | 'done';

export default function RewardedAdModal() {
  const [adState, setAdState] = useState<AdState>('prompt');
  const setXpMultiplier = useSessionStore((s) => s.setXpMultiplier);

  const handleWatchAd = async () => {
    setAdState('loading');
    try {
      // TODO: AdMobService.showRewardedAd()
      // On reward callback, set multiplier and navigate back
      await new Promise((res) => setTimeout(res, 2000)); // stub
      setXpMultiplier(2);
      setAdState('done');
    } catch {
      Alert.alert('Ad not available', 'Please try again later.');
      setAdState('prompt');
    }
  };

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.dismiss} onPress={() => router.back()} />
      <View style={styles.sheet}>
        {adState === 'done' ? (
          <View style={styles.successWrap}>
            <View style={styles.iconWrap}>
              <Ionicons name="flash" size={40} color={colors.xp} />
            </View>
            <Text style={styles.successTitle}>2× XP Activated!</Text>
            <Text style={styles.successSub}>
              Your next drill session will earn double XP. Good luck!
            </Text>
            <Pressable
              style={({ pressed }) => [styles.doneBtn, pressed && styles.btnPressed]}
              onPress={() => router.back()}
            >
              <Text style={styles.doneBtnText}>Let's go!</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={styles.iconWrap}>
              <Ionicons name="play-circle" size={40} color={colors.primary} />
            </View>
            <Text style={styles.title}>Watch an ad for 2× XP</Text>
            <Text style={styles.subtitle}>
              Watch a short video ad and earn double XP on your next session.
            </Text>

            <Pressable
              style={({ pressed }) => [
                styles.watchBtn,
                adState === 'loading' && styles.watchBtnDisabled,
                pressed && styles.btnPressed,
              ]}
              onPress={handleWatchAd}
              disabled={adState === 'loading'}
            >
              {adState === 'loading' ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="play" size={18} color="#FFFFFF" />
                  <Text style={styles.watchBtnText}>Watch Ad</Text>
                </>
              )}
            </Pressable>

            <Pressable onPress={() => router.back()} style={styles.skipBtn}>
              <Text style={styles.skipText}>No thanks</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  dismiss: { flex: 1 },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.xxl,
    alignItems: 'center',
    gap: spacing.lg,
    paddingBottom: 48,
  },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary + '1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { ...typography.h3, color: colors.text, textAlign: 'center' },
  subtitle: { ...typography.body, color: colors.textMuted, textAlign: 'center', lineHeight: 22 },
  watchBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    height: 56,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  watchBtnDisabled: { opacity: 0.6 },
  btnPressed: { opacity: 0.85 },
  watchBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
  skipBtn: { paddingVertical: spacing.sm },
  skipText: { ...typography.body, color: colors.textMuted },
  successWrap: { alignItems: 'center', gap: spacing.lg, width: '100%' },
  successTitle: { ...typography.h2, color: colors.text },
  successSub: { ...typography.body, color: colors.textMuted, textAlign: 'center', lineHeight: 22 },
  doneBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    height: 56,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
});
