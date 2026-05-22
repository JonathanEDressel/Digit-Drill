import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { ACHIEVEMENT_SEED } from '../../src/constants/achievementSeed';

export default function AchievementDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const achievement = ACHIEVEMENT_SEED.find((a) => a.achievement_id === id);

  if (!achievement) {
    return (
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.error}>Achievement not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.backBtn} hitSlop={8}>
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </Pressable>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>{achievement.icon ?? '🏅'}</Text>
        </View>

        <Text style={styles.title}>{achievement.title}</Text>
        <Text style={styles.description}>{achievement.description}</Text>

        <View style={styles.metaCard}>
          <MetaRow icon="pricetag-outline" label="Category" value={achievement.category} />
          {achievement.xp_reward != null && (
            <MetaRow icon="flash" label="XP Reward" value={`+${achievement.xp_reward} XP`} />
          )}
          {achievement.threshold != null && (
            <MetaRow
              icon="trending-up"
              label="Requirement"
              value={String(achievement.threshold)}
            />
          )}
        </View>

        {/* TODO: show unlock date if earned, or progress bar toward threshold */}
        <View style={styles.progressCard}>
          <Text style={styles.progressLabel}>Progress</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '0%' }]} />
          </View>
          <Text style={styles.progressText}>Loading progress…</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MetaRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={styles.metaRow}>
      <Ionicons name={icon as keyof typeof Ionicons.glyphMap} size={16} color={colors.textMuted} />
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={styles.metaValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  backBtn: { padding: spacing.md },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 40,
    alignItems: 'center',
    gap: spacing.lg,
  },
  error: { ...typography.body, color: colors.error, textAlign: 'center', marginTop: 40 },
  iconWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  icon: { fontSize: 52 },
  title: { ...typography.h2, color: colors.text, textAlign: 'center' },
  description: { ...typography.body, color: colors.textMuted, textAlign: 'center', lineHeight: 22 },
  metaCard: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.overlay16,
  },
  metaLabel: { ...typography.body, color: colors.textSecondary, flex: 1 },
  metaValue: { ...typography.bodySemiBold, color: colors.text },
  progressCard: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  progressLabel: { ...typography.captionSemiBold, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1 },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.overlay16,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 4 },
  progressText: { ...typography.caption, color: colors.textMuted },
});
