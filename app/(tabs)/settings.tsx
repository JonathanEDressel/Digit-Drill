import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Pressable,
  Switch,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useUserStore } from '../../src/stores/userStore';
import { useSettingsStore } from '../../src/stores/settingsStore';
import { useEntitlement } from '../../src/hooks/useEntitlement';

export default function SettingsScreen() {
  const user = useUserStore((s) => s.user);
  const settings = useSettingsStore((s) => s.settings);
  const updateSettings = useSettingsStore((s) => s.update);
  const { isPremium } = useEntitlement();

  const toggle = async (key: 'notifications_on' | 'sound_on' | 'haptics_on', value: boolean) => {
    if (!user) return;
    await updateSettings(user.user_id, { [key]: value ? 1 : 0 });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Settings</Text>

        {/* Account section */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>Account</Text>
          <View style={styles.card}>
            <View style={styles.profileRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {(user?.display_name ?? '?').charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{user?.display_name ?? 'Guest'}</Text>
                <Text style={styles.profileSub}>
                  {isPremium ? '⭐ Premium' : 'Free plan'} · Level {user?.level}
                </Text>
              </View>
              <Pressable
                style={styles.editBtn}
                onPress={() => router.push('/settings/profile')}
                hitSlop={8}
              >
                <Ionicons name="pencil" size={16} color={colors.textMuted} />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Premium banner */}
        {!isPremium && (
          <Pressable
            style={({ pressed }) => [styles.premiumBanner, pressed && styles.pressed]}
            onPress={() => router.push('/(modals)/paywall')}
          >
            <Ionicons name="star" size={20} color={colors.xp} />
            <View style={styles.premiumText}>
              <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
              <Text style={styles.premiumSub}>Unlock 7 more operations & 2× XP</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.xp} />
          </Pressable>
        )}

        {/* Preferences */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>Preferences</Text>
          <View style={styles.card}>
            <SettingRow
              icon="notifications-outline"
              label="Daily Reminders"
              sub="Get notified to keep your streak"
              value={settings?.notifications_on === 1}
              onToggle={(v) => toggle('notifications_on', v)}
            />
            <View style={styles.divider} />
            <SettingRow
              icon="volume-medium-outline"
              label="Sound Effects"
              value={settings?.sound_on === 1}
              onToggle={(v) => toggle('sound_on', v)}
            />
            <View style={styles.divider} />
            <SettingRow
              icon="phone-portrait-outline"
              label="Haptic Feedback"
              value={settings?.haptics_on === 1}
              onToggle={(v) => toggle('haptics_on', v)}
            />
          </View>
        </View>

        {/* Navigation rows */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>More</Text>
          <View style={styles.card}>
            {NAV_ROWS.map((row, i) => (
              <React.Fragment key={row.label}>
                {i > 0 && <View style={styles.divider} />}
                <Pressable
                  style={({ pressed }) => [styles.navRow, pressed && styles.pressed]}
                  onPress={() => router.push(row.href as any)}
                >
                  <Ionicons name={row.icon as keyof typeof Ionicons.glyphMap} size={18} color={colors.textMuted} />
                  <Text style={styles.navLabel}>{row.label}</Text>
                  <Ionicons name="chevron-forward" size={16} color={colors.textDisabled} />
                </Pressable>
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* Danger zone */}
        <View style={styles.group}>
          <Pressable
            style={({ pressed }) => [styles.dangerBtn, pressed && styles.pressed]}
            onPress={() =>
              Alert.alert(
                'Delete Account',
                'This will permanently delete all your data. This cannot be undone.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Delete', style: 'destructive', onPress: () => {} },
                ],
              )
            }
          >
            <Ionicons name="trash-outline" size={16} color={colors.error} />
            <Text style={styles.dangerText}>Delete Account & Data</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingRow({
  icon,
  label,
  sub,
  value,
  onToggle,
}: {
  icon: string;
  label: string;
  sub?: string;
  value: boolean;
  onToggle: (v: boolean) => void;
}) {
  return (
    <View style={styles.settingRow}>
      <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={18} color={colors.textMuted} />
      <View style={styles.settingText}>
        <Text style={styles.settingLabel}>{label}</Text>
        {sub && <Text style={styles.settingSub}>{sub}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: colors.overlay16, true: colors.primary + '80' }}
        thumbColor={value ? colors.primary : colors.textMuted}
      />
    </View>
  );
}

const NAV_ROWS = [
  { label: 'Achievements', icon: 'trophy-outline', href: '/achievements/index' },
  { label: 'Privacy & Analytics', icon: 'shield-outline', href: '/settings/privacy' },
  { label: 'Notifications', icon: 'notifications-outline', href: '/settings/notifications' },
  { label: 'About', icon: 'information-circle-outline', href: '/settings/about' },
];

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingBottom: spacing.xxl, gap: spacing.md },
  pageTitle: {
    ...typography.h1,
    color: colors.text,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    marginBottom: spacing.sm,
  },
  group: { paddingHorizontal: spacing.lg, gap: spacing.xs },
  groupTitle: {
    ...typography.captionSemiBold,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.xs,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary + '26',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { ...typography.h3, color: colors.primary },
  profileInfo: { flex: 1 },
  profileName: { ...typography.bodySemiBold, color: colors.text },
  profileSub: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  editBtn: { padding: spacing.xs },
  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginHorizontal: spacing.lg,
    backgroundColor: colors.xp + '1A',
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.xp + '40',
  },
  premiumText: { flex: 1 },
  premiumTitle: { ...typography.bodySemiBold, color: colors.text },
  premiumSub: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  settingText: { flex: 1 },
  settingLabel: { ...typography.body, color: colors.text },
  settingSub: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.overlay16, marginLeft: spacing.lg + 18 },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  navLabel: { ...typography.body, color: colors.text, flex: 1 },
  pressed: { opacity: 0.7 },
  dangerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  dangerText: { ...typography.body, color: colors.error },
});
