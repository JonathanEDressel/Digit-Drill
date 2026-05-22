import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { SyncService } from '../../src/services/SyncService';
import { useUserStore } from '../../src/stores/userStore';

export default function SignUpScreen() {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isReady =
    displayName.trim().length >= 2 &&
    email.trim().includes('@') &&
    password.length >= 8;

  const handleSignUp = async () => {
    if (!isReady) return;
    setIsLoading(true);
    try {
      await SyncService.signUp(email.trim().toLowerCase(), password, displayName.trim());
      await useUserStore.getState().initialize();
      router.replace('/(tabs)/home');
    } catch (e) {
      Alert.alert('Sign Up Failed', 'This email may already be registered. Please try again.');
    } finally {
      setIsLoading(false);
    }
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

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>
            Sync your progress and compete on the leaderboard.
          </Text>

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.label}>Display Name</Text>
              <View style={styles.inputWrap}>
                <Ionicons name="person-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={displayName}
                  onChangeText={setDisplayName}
                  placeholder="Your name or nickname"
                  placeholderTextColor={colors.textDisabled}
                  autoCapitalize="words"
                  maxLength={24}
                  returnKeyType="next"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <View style={styles.inputWrap}>
                <Ionicons name="mail-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="you@example.com"
                  placeholderTextColor={colors.textDisabled}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  textContentType="emailAddress"
                  returnKeyType="next"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputWrap}>
                <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="8+ characters"
                  placeholderTextColor={colors.textDisabled}
                  secureTextEntry={!showPassword}
                  textContentType="newPassword"
                  returnKeyType="done"
                  onSubmitEditing={handleSignUp}
                />
                <Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={8}>
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color={colors.textMuted}
                  />
                </Pressable>
              </View>
              {password.length > 0 && password.length < 8 && (
                <Text style={styles.hint}>Password must be at least 8 characters</Text>
              )}
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.signUpBtn,
              !isReady && styles.signUpBtnDisabled,
              pressed && isReady && styles.btnPressed,
            ]}
            onPress={handleSignUp}
            disabled={!isReady || isLoading}
            accessibilityRole="button"
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.signUpBtnText}>Create Account</Text>
            )}
          </Pressable>

          <Text style={styles.terms}>
            By creating an account you agree to our{' '}
            <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>.
          </Text>

          <View style={styles.signInRow}>
            <Text style={styles.signInText}>Already have an account? </Text>
            <Pressable onPress={() => router.push('/(auth)/sign-in')}>
              <Text style={styles.signInLink}>Sign in</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: colors.bg },
  back: { padding: spacing.md },
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.lg },
  title: { ...typography.h1, color: colors.text, marginTop: spacing.sm },
  subtitle: { ...typography.body, color: colors.textMuted },
  form: { gap: spacing.md },
  field: { gap: spacing.xs },
  label: { ...typography.captionSemiBold, color: colors.textSecondary, letterSpacing: 0.5 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.overlay16,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  inputIcon: { marginRight: 2 },
  input: { flex: 1, height: 52, ...typography.body, color: colors.text },
  hint: { ...typography.caption, color: colors.error, marginTop: 2 },
  signUpBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signUpBtnDisabled: { backgroundColor: colors.overlay16 },
  btnPressed: { opacity: 0.85 },
  signUpBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
  terms: { ...typography.caption, color: colors.textMuted, textAlign: 'center', lineHeight: 18 },
  termsLink: { color: colors.primary },
  signInRow: { flexDirection: 'row', justifyContent: 'center' },
  signInText: { ...typography.body, color: colors.textMuted },
  signInLink: { ...typography.bodySemiBold, color: colors.primary },
});
