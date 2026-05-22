import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, SafeAreaView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';

export default function TrackingConsentScreen() {
  const params = useLocalSearchParams<{ birthYear: string; displayName: string }>();
  const [selected, setSelected] = useState<'accept' | 'decline' | null>(null);

  const handleContinue = () => {
    router.push({
      pathname: '/onboarding/notifications',
      params: { ...params, gdprConsent: selected === 'accept' ? '1' : '0' },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.back} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </Pressable>

      <View style={styles.content}>
        <View style={styles.icon}>
          <Ionicons name="shield-checkmark" size={36} color={colors.primary} />
        </View>
        <Text style={styles.title}>Your data, your choice</Text>
        <Text style={styles.body}>
          We'd like to collect anonymous usage data to understand which features are most helpful
          and improve the app. No personal information, questions, or answers are ever collected.
        </Text>
        <Text style={styles.body}>
          You can change this at any time in Settings.
        </Text>

        <View style={styles.options}>
          {OPTIONS.map(({ value, label, sub }) => (
            <Pressable
              key={value}
              style={({ pressed }) => [
                styles.option,
                selected === value && styles.optionSelected,
                pressed && styles.optionPressed,
              ]}
              onPress={() => setSelected(value as 'accept' | 'decline')}
              accessibilityRole="radio"
              accessibilityState={{ selected: selected === value }}
            >
              <View style={styles.optionCheck}>
                {selected === value && (
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                )}
              </View>
              <View style={styles.optionText}>
                <Text style={styles.optionLabel}>{label}</Text>
                <Text style={styles.optionSub}>{sub}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.continueBtn,
            !selected && styles.continueBtnDisabled,
            pressed && selected && styles.btnPressed,
          ]}
          onPress={handleContinue}
          disabled={!selected}
          accessibilityRole="button"
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const OPTIONS = [
  {
    value: 'accept',
    label: 'Allow anonymous analytics',
    sub: 'Helps us improve the app — no personal data collected',
  },
  {
    value: 'decline',
    label: 'No thanks',
    sub: 'Analytics will not be collected',
  },
];

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  back: { padding: spacing.md },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
    paddingTop: spacing.md,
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
  options: { gap: spacing.sm, marginTop: spacing.sm },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: { borderColor: colors.primary, backgroundColor: colors.primary + '12' },
  optionPressed: { opacity: 0.8 },
  optionCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: { flex: 1, gap: 2 },
  optionLabel: { ...typography.bodySemiBold, color: colors.text },
  optionSub: { ...typography.caption, color: colors.textMuted },
  footer: { padding: spacing.lg },
  continueBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  continueBtnDisabled: { backgroundColor: colors.overlay16 },
  btnPressed: { opacity: 0.85 },
  continueBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
});
