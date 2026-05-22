import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { NotificationService } from '../../src/services/NotificationService';
import { useUserStore } from '../../src/stores/userStore';
import { useSettingsStore } from '../../src/stores/settingsStore';

export default function NotificationsScreen() {
  const params = useLocalSearchParams<{
    birthYear: string;
    displayName: string;
    gdprConsent: string;
  }>();
  const [isLoading, setIsLoading] = useState(false);
  const createUser = useUserStore((s) => s.createUser);
  const updateSettings = useSettingsStore((s) => s.update);

  const finish = async (allowNotifications: boolean) => {
    setIsLoading(true);
    try {
      // Create the local user (this is the "register" for offline mode)
      await createUser(params.displayName, parseInt(params.birthYear, 10));

      const user = useUserStore.getState().user!;

      // Apply GDPR consent
      await updateSettings(user.user_id, {
        gdpr_consent: params.gdprConsent === '1' ? 1 : 0,
      });

      // Request notification permissions if the user agreed
      if (allowNotifications) {
        try {
          const token = await NotificationService.requestPermissions();
          if (token) {
            await updateSettings(user.user_id, { push_token: token, notifications_on: 1 });
            await NotificationService.scheduleDailyReminder(20); // 8 PM default
          }
        } catch {
          // Permission denied — continue silently
        }
      } else {
        await updateSettings(user.user_id, { notifications_on: 0 });
      }

      router.replace('/(tabs)/home');
    } catch (e) {
      setIsLoading(false);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Setting up your profile…</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.icon}>
          <Ionicons name="notifications" size={36} color={colors.primary} />
        </View>
        <Text style={styles.title}>Stay on your streak</Text>
        <Text style={styles.body}>
          Get a gentle daily reminder to keep your streak alive. You can change this any time in
          Settings.
        </Text>

        <View style={styles.preview}>
          <View style={styles.notification}>
            <View style={styles.notifIcon}>
              <Text style={{ fontSize: 20 }}>🔥</Text>
            </View>
            <View style={styles.notifText}>
              <Text style={styles.notifTitle}>Digit Drill</Text>
              <Text style={styles.notifBody}>Your streak is at risk — drill now!</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.btnPressed]}
          onPress={() => finish(true)}
          accessibilityRole="button"
        >
          <Ionicons name="notifications" size={18} color="#FFFFFF" />
          <Text style={styles.primaryBtnText}>Allow Notifications</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.skipBtn, pressed && styles.btnPressed]}
          onPress={() => finish(false)}
          accessibilityRole="button"
        >
          <Text style={styles.skipBtnText}>Skip for now</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  loading: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  loadingText: { ...typography.body, color: colors.textMuted },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
    paddingTop: spacing.xxl,
  },
  icon: {
    width: 72,
    height: 72,
    borderRadius: radius.xl,
    backgroundColor: colors.primary + '1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { ...typography.h2, color: colors.text },
  body: { ...typography.body, color: colors.textSecondary, lineHeight: 22 },
  preview: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  notification: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  notifIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifText: { flex: 1, gap: 2 },
  notifTitle: { ...typography.captionSemiBold, color: colors.text },
  notifBody: { ...typography.caption, color: colors.textMuted },
  footer: { padding: spacing.lg, gap: spacing.md },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  btnPressed: { opacity: 0.85 },
  primaryBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
  skipBtn: { alignItems: 'center', paddingVertical: spacing.sm },
  skipBtnText: { ...typography.body, color: colors.textMuted },
});
