import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';

export default function DisplayNameScreen() {
  const { birthYear } = useLocalSearchParams<{ birthYear: string }>();
  const [name, setName] = useState('');

  const isReady = name.trim().length >= 2;

  const handleContinue = () => {
    if (!isReady) return;
    router.push({
      pathname: '/onboarding/tracking-consent',
      params: { birthYear, displayName: name.trim() },
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <SafeAreaView style={styles.container}>
        <Pressable style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>

        <View style={styles.content}>
          <Text style={styles.title}>What should we call you?</Text>
          <Text style={styles.subtitle}>
            Your name is stored only on this device.
          </Text>

          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Your name or nickname"
              placeholderTextColor={colors.textDisabled}
              autoFocus
              maxLength={24}
              returnKeyType="done"
              onSubmitEditing={handleContinue}
              autoCapitalize="words"
            />
            {name.length > 0 && (
              <Pressable
                style={styles.clearBtn}
                onPress={() => setName('')}
                hitSlop={8}
              >
                <Ionicons name="close-circle" size={18} color={colors.textMuted} />
              </Pressable>
            )}
          </View>

          <Text style={styles.charCount}>{name.length} / 24</Text>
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
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: colors.bg },
  back: { padding: spacing.md },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
    paddingTop: spacing.xl,
  },
  title: { ...typography.h2, color: colors.text },
  subtitle: { ...typography.body, color: colors.textMuted },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.primary,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    height: 56,
    ...typography.body,
    color: colors.text,
    fontSize: 18,
  },
  clearBtn: { padding: spacing.xs },
  charCount: { ...typography.caption, color: colors.textDisabled, alignSelf: 'flex-end' },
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
