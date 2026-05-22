import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';

const CURRENT_YEAR = new Date().getFullYear();
const MIN_AGE = 4;
const MAX_AGE = 120;

export default function AgeGateScreen() {
  const [year, setYear] = useState<string>('');
  const digits = year.split('');

  const handleDigit = (d: string) => {
    if (year.length >= 4) return;
    setYear((y) => y + d);
  };

  const handleDelete = () => setYear((y) => y.slice(0, -1));

  const handleContinue = () => {
    const yearNum = parseInt(year, 10);
    const age = CURRENT_YEAR - yearNum;
    if (isNaN(yearNum) || age < MIN_AGE || age > MAX_AGE) {
      Alert.alert('Invalid year', 'Please enter a valid birth year.');
      return;
    }
    router.push({ pathname: '/onboarding/display-name', params: { birthYear: year } });
  };

  const isReady = year.length === 4;

  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.back} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.title}>What year were you born?</Text>
        <Text style={styles.subtitle}>
          We use this to personalise your experience.
        </Text>

        {/* 4-digit display */}
        <View style={styles.digitRow}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={[styles.digitBox, i < digits.length && styles.digitBoxFilled]}>
              <Text style={styles.digitText}>{digits[i] ?? ''}</Text>
            </View>
          ))}
        </View>

        {/* Number pad */}
        <View style={styles.pad}>
          {[['1','2','3'],['4','5','6'],['7','8','9'],['','0','⌫']].map((row, ri) => (
            <View key={ri} style={styles.padRow}>
              {row.map((key, ki) => (
                <Pressable
                  key={ki}
                  style={({ pressed }) => [
                    styles.key,
                    !key && styles.keyEmpty,
                    pressed && key && styles.keyPressed,
                  ]}
                  onPress={() => key === '⌫' ? handleDelete() : key && handleDigit(key)}
                  disabled={!key}
                >
                  <Text style={[styles.keyText, key === '⌫' && styles.deleteText]}>
                    {key}
                  </Text>
                </Pressable>
              ))}
            </View>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.continueBtn,
            !isReady && styles.continueBtnDisabled,
            pressed && isReady && styles.btnPressed,
          ]}
          onPress={handleContinue}
          disabled={!isReady}
          accessibilityRole="button"
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  back: { padding: spacing.md },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    gap: spacing.lg,
    paddingTop: spacing.xl,
  },
  title: { ...typography.h2, color: colors.text, textAlign: 'center' },
  subtitle: { ...typography.body, color: colors.textMuted, textAlign: 'center' },
  digitRow: { flexDirection: 'row', gap: spacing.md, marginVertical: spacing.md },
  digitBox: {
    width: 60,
    height: 72,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.overlay16,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digitBoxFilled: { borderColor: colors.primary },
  digitText: { ...typography.h2, color: colors.text, fontSize: 32 },
  pad: { width: '100%', gap: spacing.sm },
  padRow: { flexDirection: 'row', gap: spacing.sm },
  key: {
    flex: 1,
    height: 64,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyEmpty: { backgroundColor: 'transparent' },
  keyPressed: { backgroundColor: colors.surface },
  keyText: { ...typography.h3, color: colors.text },
  deleteText: { color: colors.textMuted, fontSize: 22 },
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
