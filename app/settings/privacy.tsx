import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useUserStore } from '../../src/stores/userStore';
import { useSettingsStore } from '../../src/stores/settingsStore';

export default function PrivacyScreen() {
  const user = useUserStore((s) => s.user);
  const settings = useSettingsStore((s) => s.settings);
  const update = useSettingsStore((s) => s.update);
  const gdprConsent = settings?.gdpr_consent === 1;

  const handleToggleGdpr = async (value: boolean) => {
    if (!user) return;
    update(user.user_id, { gdpr_consent: value ? 1 : 0 });
    // TODO: call SettingsController.setGdprConsent(userId, value)
  };

  const handleDeleteAnalytics = () => {
    Alert.alert(
      'Delete Analytics Data',
      'This will permanently delete all locally stored analytics events. Your session history is not affected.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            // TODO: clear analytics events from AnalyticsService
            Alert.alert('Done', 'Analytics data cleared.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Privacy</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <View style={styles.rowLeft}>
              <Ionicons name="analytics-outline" size={20} color={colors.primary} />
              <View>
                <Text style={styles.rowTitle}>Analytics Consent</Text>
                <Text style={styles.rowSub}>Help improve the app with anonymous usage data</Text>
              </View>
            </View>
            <Pressable
              onPress={() => handleToggleGdpr(!gdprConsent)}
              style={[styles.toggle, gdprConsent && styles.toggleActive]}
            >
              <View style={[styles.toggleThumb, gdprConsent && styles.toggleThumbActive]} />
            </Pressable>
          </View>
        </View>

        <View style={styles.card}>
          <Pressable style={styles.dangerRow} onPress={handleDeleteAnalytics}>
            <Ionicons name="trash-outline" size={20} color={colors.error} />
            <Text style={styles.dangerText}>Delete All Analytics Data</Text>
          </Pressable>
        </View>

        <Text style={styles.footerNote}>
          Digit Drill stores all session data locally on your device. No personal data is sent to
          external servers unless you opt in to analytics above.
        </Text>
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
  scroll: { padding: spacing.lg, gap: spacing.lg },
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
  dangerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  dangerText: { ...typography.bodySemiBold, color: colors.error },
  footerNote: { ...typography.caption, color: colors.textMuted, lineHeight: 18 },
});
