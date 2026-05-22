import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useSettingsStore } from '../../src/stores/settingsStore';
import { useUserStore } from '../../src/stores/userStore';

const HOURS = Array.from({ length: 17 }, (_, i) => i + 6); // 6 AM – 10 PM

function formatHour(h: number): string {
  if (h === 0) return '12 AM';
  if (h < 12) return `${h} AM`;
  if (h === 12) return '12 PM';
  return `${h - 12} PM`;
}

export default function NotificationsSettingsScreen() {
  const userId = useUserStore((s) => s.user?.user_id ?? '');
  const settings = useSettingsStore((s) => s.settings);
  const update = useSettingsStore((s) => s.update);

  const notificationsEnabled = settings?.notifications_on === 1;
  const [reminderHour, setReminderHour] = useState(9);

  const handleToggleNotifications = () => {
    update(userId, { notifications_on: notificationsEnabled ? 0 : 1 });
    // TODO: request/revoke push permission via NotificationService
  };

  const handleSelectHour = (h: number) => {
    setReminderHour(h);
    // TODO: reschedule notification via NotificationService
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <View style={styles.rowLeft}>
              <Ionicons name="notifications-outline" size={20} color={colors.primary} />
              <View>
                <Text style={styles.rowTitle}>Daily Reminders</Text>
                <Text style={styles.rowSub}>Get a nudge to keep your streak alive</Text>
              </View>
            </View>
            <Pressable
              onPress={handleToggleNotifications}
              style={[styles.toggle, notificationsEnabled && styles.toggleActive]}
            >
              <View style={[styles.toggleThumb, notificationsEnabled && styles.toggleThumbActive]} />
            </Pressable>
          </View>
        </View>

        {notificationsEnabled && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reminder Time</Text>
            <View style={styles.hoursGrid}>
              {HOURS.map((h) => (
                <Pressable
                  key={h}
                  style={({ pressed }) => [
                    styles.hourPill,
                    reminderHour === h && styles.hourPillActive,
                    pressed && styles.btnPressed,
                  ]}
                  onPress={() => handleSelectHour(h)}
                >
                  <Text
                    style={[
                      styles.hourText,
                      reminderHour === h && styles.hourTextActive,
                    ]}
                  >
                    {formatHour(h)}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <View style={styles.rowLeft}>
              <Ionicons name="notifications-outline" size={20} color={colors.primary} />
              <View>
                <Text style={styles.rowTitle}>Daily Reminders</Text>
                <Text style={styles.rowSub}>Get a nudge to keep your streak alive</Text>
              </View>
            </View>
            <Pressable
              onPress={handleToggleNotifications}
              style={[styles.toggle, notificationsEnabled && styles.toggleActive]}
            >
              <View style={[styles.toggleThumb, notificationsEnabled && styles.toggleThumbActive]} />
            </Pressable>
          </View>
        </View>

        {notificationsEnabled && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reminder Time</Text>
            <View style={styles.hoursGrid}>
              {HOURS.map((h) => (
                <Pressable
                  key={h}
                  style={({ pressed }) => [
                    styles.hourPill,
                    reminderHour === h && styles.hourPillActive,
                    pressed && styles.btnPressed,
                  ]}
                  onPress={() => handleSelectHour(h)}
                >
                  <Text
                    style={[
                      styles.hourText,
                      reminderHour === h && styles.hourTextActive,
                    ]}
                  >
                    {formatHour(h)}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  headerTitle: { ...typography.h3, color: colors.text },
  scroll: { padding: spacing.lg, gap: spacing.xl },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, overflow: 'hidden' },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    gap: spacing.md,
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, flex: 1 },
  rowTitle: { ...typography.bodySemiBold, color: colors.text },
  rowSub: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  toggle: {
    width: 44,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.overlay16,
    padding: 3,
    justifyContent: 'center',
  },
  toggleActive: { backgroundColor: colors.primary },
  toggleThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#FFFFFF' },
  toggleThumbActive: { transform: [{ translateX: 18 }] },
  section: { gap: spacing.sm },
  sectionTitle: {
    ...typography.captionSemiBold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  hoursGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  hourPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  hourPillActive: { borderColor: colors.primary, backgroundColor: colors.primary + '1A' },
  btnPressed: { opacity: 0.8 },
  hourText: { ...typography.caption, color: colors.textSecondary },
  hourTextActive: { color: colors.primary, fontWeight: '600' },
});
