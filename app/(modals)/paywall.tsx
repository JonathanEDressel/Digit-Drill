import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useEntitlement } from '../../src/hooks/useEntitlement';

const FEATURES = [
  { icon: 'infinite', label: 'All 12 operations', free: false },
  { icon: 'flash', label: '2× XP on daily challenges', free: false },
  { icon: 'stats-chart', label: 'Advanced stats & insights', free: false },
  { icon: 'star', label: 'Custom drill lengths', free: false },
  { icon: 'calculator', label: 'Basic operations (5)', free: true },
  { icon: 'calendar', label: 'Daily challenge', free: true },
  { icon: 'trophy', label: 'Achievements', free: true },
] as const;

export default function PaywallModal() {
  const { isPremium, forceRefresh } = useEntitlement();
  const [loading, setLoading] = useState(false);

  const handlePurchase = async () => {
    setLoading(true);
    try {
      // TODO: RevenueCatService.purchasePremium()
      await forceRefresh();
      if (isPremium) {
        router.back();
      }
    } catch {
      Alert.alert('Purchase failed', 'Please try again or restore your purchase.');
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async () => {
    setLoading(true);
    try {
      // TODO: RevenueCatService.restorePurchases()
      await forceRefresh();
      router.back();
    } catch {
      Alert.alert('Restore failed', 'No previous purchase found.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.dismiss} onPress={() => router.back()} />
      <View style={styles.sheet}>
        <SafeAreaView>
          <ScrollView
            contentContainerStyle={styles.scroll}
            showsVerticalScrollIndicator={false}
          >
            <LinearGradient
              colors={[colors.primary + '40', 'transparent']}
              style={styles.headerGradient}
            />

            <Pressable onPress={() => router.back()} style={styles.closeBtn} hitSlop={8}>
              <Ionicons name="close" size={22} color={colors.textMuted} />
            </Pressable>

            <View style={styles.starIcon}>
              <Ionicons name="star" size={40} color={colors.xp} />
            </View>

            <Text style={styles.title}>Unlock Digit Drill Pro</Text>
            <Text style={styles.subtitle}>Master every operation, every day</Text>

            {/* Feature list */}
            <View style={styles.featureList}>
              {FEATURES.map((f) => (
                <View key={f.label} style={styles.featureRow}>
                  <Ionicons
                    name={f.icon as keyof typeof Ionicons.glyphMap}
                    size={18}
                    color={f.free ? colors.textMuted : colors.primary}
                  />
                  <Text style={[styles.featureLabel, f.free && styles.featureLabelFree]}>
                    {f.label}
                  </Text>
                  {!f.free && (
                    <View style={styles.proBadge}>
                      <Text style={styles.proBadgeText}>PRO</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>

            {/* Price card */}
            <View style={styles.priceCard}>
              <Text style={styles.priceTitle}>Digit Drill Pro</Text>
              <Text style={styles.priceAmount}>$4.99 / month</Text>
              <Text style={styles.priceSub}>Cancel anytime</Text>
            </View>

            <Pressable
              style={({ pressed }) => [styles.purchaseBtn, pressed && styles.btnPressed]}
              onPress={handlePurchase}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="star" size={18} color="#FFFFFF" />
                  <Text style={styles.purchaseBtnText}>Start Free Trial</Text>
                </>
              )}
            </Pressable>

            <Pressable onPress={handleRestore} style={styles.restoreBtn} disabled={loading}>
              <Text style={styles.restoreText}>Restore Purchase</Text>
            </Pressable>
          </ScrollView>
        </SafeAreaView>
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
    maxHeight: '90%',
    overflow: 'hidden',
  },
  scroll: { paddingBottom: 32, alignItems: 'center', gap: spacing.lg },
  headerGradient: { position: 'absolute', top: 0, left: 0, right: 0, height: 200 },
  closeBtn: { alignSelf: 'flex-end', padding: spacing.md },
  starIcon: {
    width: 80,
    height: 80,
    borderRadius: radius.xl,
    backgroundColor: colors.xp + '1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { ...typography.h2, color: colors.text, textAlign: 'center' },
  subtitle: { ...typography.body, color: colors.textMuted, textAlign: 'center' },
  featureList: {
    width: '100%',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  featureLabel: { ...typography.body, color: colors.text, flex: 1 },
  featureLabelFree: { color: colors.textMuted },
  proBadge: {
    backgroundColor: colors.primary + '26',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  proBadgeText: { ...typography.caption, color: colors.primary, fontWeight: '700', fontSize: 10 },
  priceCard: {
    width: '80%',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 1.5,
    borderColor: colors.primary + '60',
  },
  priceTitle: { ...typography.captionSemiBold, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1 },
  priceAmount: { ...typography.h2, color: colors.text },
  priceSub: { ...typography.caption, color: colors.textMuted },
  purchaseBtn: {
    width: '80%',
    height: 56,
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  btnPressed: { opacity: 0.85 },
  purchaseBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
  restoreBtn: { paddingVertical: spacing.sm },
  restoreText: { ...typography.body, color: colors.textMuted },
});
