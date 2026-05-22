import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  Linking,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { colors, spacing, radius, typography } from '../../src/constants/theme';

const VERSION = Constants.expoConfig?.version ?? '1.0.0';
const BUILD = Constants.expoConfig?.ios?.buildNumber ?? '1';

const LINKS = [
  { label: 'Privacy Policy', url: 'https://digitdrill.app/privacy' },
  { label: 'Terms of Service', url: 'https://digitdrill.app/terms' },
  { label: 'Open Source Licenses', url: 'https://digitdrill.app/licenses' },
];

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>About</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* App identity */}
        <View style={styles.heroCard}>
          <View style={styles.logoCircle}>
            <Ionicons name="calculator" size={40} color={colors.primary} />
          </View>
          <Text style={styles.appName}>Digit Drill</Text>
          <Text style={styles.version}>
            Version {VERSION} ({BUILD})
          </Text>
        </View>

        {/* Links */}
        <View style={styles.card}>
          {LINKS.map((link, i) => (
            <React.Fragment key={link.url}>
              <Pressable
                style={({ pressed }) => [styles.linkRow, pressed && styles.linkRowPressed]}
                onPress={() => Linking.openURL(link.url)}
              >
                <Text style={styles.linkLabel}>{link.label}</Text>
                <Ionicons name="open-outline" size={16} color={colors.textMuted} />
              </Pressable>
              {i < LINKS.length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}
        </View>

        <Text style={styles.credits}>
          Made with ❤️ for fast mental math.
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
  scroll: { padding: spacing.lg, gap: spacing.xl, alignItems: 'center' },
  heroCard: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.md,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: colors.primary + '1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: { ...typography.h2, color: colors.text },
  version: { ...typography.body, color: colors.textMuted },
  card: { width: '100%', backgroundColor: colors.card, borderRadius: radius.lg, overflow: 'hidden' },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  linkRowPressed: { opacity: 0.6 },
  linkLabel: { ...typography.body, color: colors.text },
  divider: { height: 1, backgroundColor: colors.overlay16 },
  credits: { ...typography.caption, color: colors.textMuted, textAlign: 'center' },
});
