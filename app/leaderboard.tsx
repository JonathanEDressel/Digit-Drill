import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../src/constants/theme';
import { useUserStore } from '../src/stores/userStore';
import { formatXp } from '../src/utils/formatters';

interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  xp: number;
  level: number;
}

// Stub leaderboard data until SyncService is wired
const STUB_ENTRIES: LeaderboardEntry[] = Array.from({ length: 20 }, (_, i) => ({
  rank: i + 1,
  userId: `user_${i}`,
  displayName: ['Marisol', 'Kai', 'Priya', 'Luca', 'Yuki', 'Omar', 'Elif', 'Sven', 'Nia', 'Teo'][i % 10] + ` ${i + 1}`,
  xp: Math.max(0, 8500 - i * 380),
  level: Math.max(1, 22 - i),
}));

export default function LeaderboardScreen() {
  const user = useUserStore((s) => s.user);
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: SyncService.getLeaderboard()
    const timer = setTimeout(() => {
      setEntries(STUB_ENTRIES);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const myRank = entries.findIndex((e) => e.userId === user?.user_id) + 1;

  const renderEntry = ({ item, index }: { item: LeaderboardEntry; index: number }) => {
    const isMe = item.userId === user?.user_id;
    const rankColor = index === 0 ? colors.xp : index === 1 ? '#C0C0C0' : index === 2 ? '#CD7F32' : colors.textMuted;

    return (
      <View style={[styles.entryRow, isMe && styles.entryRowMe]}>
        <Text style={[styles.rank, { color: rankColor }]}>
          {index < 3 ? ['🥇', '🥈', '🥉'][index] : `#${item.rank}`}
        </Text>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.displayName[0].toUpperCase()}</Text>
        </View>
        <View style={styles.entryInfo}>
          <Text style={styles.entryName} numberOfLines={1}>{item.displayName}</Text>
          <Text style={styles.entryLevel}>Level {item.level}</Text>
        </View>
        <Text style={[styles.entryXp, isMe && styles.entryXpMe]}>
          {formatXp(item.xp)}
        </Text>
      </View>
    );
  };

  const isSignedIn = !!user;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Leaderboard</Text>
        <View style={{ width: 24 }} />
      </View>

      {!isSignedIn && (
        <View style={styles.signInBanner}>
          <Ionicons name="lock-closed" size={16} color={colors.xp} />
          <Text style={styles.signInText}>Sign in to compete and appear on the leaderboard</Text>
          <Pressable onPress={() => router.push('/(auth)/sign-in')}>
            <Text style={styles.signInCta}>Sign In</Text>
          </Pressable>
        </View>
      )}

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(e) => e.userId}
          renderItem={renderEntry}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <Text style={styles.listHeader}>Top 100 · This Week</Text>
          }
        />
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
  signInBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.xp + '1A',
    margin: spacing.md,
    borderRadius: radius.md,
    padding: spacing.md,
    flexWrap: 'wrap',
  },
  signInText: { ...typography.caption, color: colors.textSecondary, flex: 1 },
  signInCta: { ...typography.captionSemiBold, color: colors.primary },
  list: { paddingBottom: 40, paddingHorizontal: spacing.md, gap: 2 },
  listHeader: {
    ...typography.captionSemiBold,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  entryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    marginBottom: 2,
  },
  entryRowMe: { backgroundColor: colors.primary + '1A', borderWidth: 1, borderColor: colors.primary + '40' },
  rank: { ...typography.bodySemiBold, width: 28, textAlign: 'center' },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { ...typography.captionSemiBold, color: colors.text },
  entryInfo: { flex: 1 },
  entryName: { ...typography.bodySemiBold, color: colors.text },
  entryLevel: { ...typography.caption, color: colors.textMuted },
  entryXp: { ...typography.captionSemiBold, color: colors.textMuted },
  entryXpMe: { color: colors.primary },
});
