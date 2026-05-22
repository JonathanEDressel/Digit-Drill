import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useUserStore } from '../../src/stores/userStore';
import { ACHIEVEMENT_SEED } from '../../src/constants/achievementSeed';

// Placeholder until AchievementRepository is wired
function useAchievements(userId: string | null) {
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // TODO: load from AchievementRepository + UserAchievementRepository
    setLoading(false);
  }, [userId]);
  return { unlocked, loading };
}

export default function AchievementsScreen() {
  const user = useUserStore((s) => s.user);
  const { unlocked, loading } = useAchievements(user?.user_id ?? null);

  const categories = Array.from(new Set(ACHIEVEMENT_SEED.map((a) => a.category)));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Achievements</Text>
        <Text style={styles.countBadge}>
          {unlocked.length}/{ACHIEVEMENT_SEED.length}
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1 }} />
      ) : (
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {categories.map((cat) => {
            const catAchievements = ACHIEVEMENT_SEED.filter((a) => a.category === cat);
            return (
              <View key={cat} style={styles.section}>
                <Text style={styles.sectionTitle}>{cat}</Text>
                <View style={styles.grid}>
                  {catAchievements.map((ach) => {
                    const isUnlocked = unlocked.includes(ach.achievement_id);
                    return (
                      <Pressable
                        key={ach.achievement_id}
                        style={({ pressed }) => [
                          styles.tile,
                          !isUnlocked && styles.tileLocked,
                          pressed && styles.tilePressed,
                        ]}
                        onPress={() =>
                          router.push(`/achievements/${ach.achievement_id}`)
                        }
                      >
                        <Text
                          style={[styles.tileIcon, !isUnlocked && styles.tileIconLocked]}
                        >
                          {ach.icon ?? '🏅'}
                        </Text>
                        <Text
                          numberOfLines={2}
                          style={[styles.tileName, !isUnlocked && styles.tileNameLocked]}
                        >
                          {ach.title}
                        </Text>
                        {isUnlocked && (
                          <View style={styles.checkBadge}>
                            <Ionicons name="checkmark" size={10} color="#FFFFFF" />
                          </View>
                        )}
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            );
          })}
        </ScrollView>
      )}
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
  countBadge: { ...typography.captionSemiBold, color: colors.textMuted },
  scroll: { paddingBottom: 40, gap: spacing.xl, paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  section: { gap: spacing.sm },
  sectionTitle: {
    ...typography.captionSemiBold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.sm,
    gap: spacing.xs,
    position: 'relative',
  },
  tileLocked: { opacity: 0.4 },
  tilePressed: { opacity: 0.8 },
  tileIcon: { fontSize: 28 },
  tileIconLocked: {},
  tileName: { ...typography.caption, color: colors.text, textAlign: 'center' },
  tileNameLocked: { color: colors.textMuted },
  checkBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
