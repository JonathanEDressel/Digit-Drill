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

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isReady = email.trim().length > 0 && password.length >= 6;

  const handleSignIn = async () => {
    if (!isReady) return;
    setIsLoading(true);
    try {
      await SyncService.signIn(email.trim().toLowerCase(), password);
      // After Supabase sign-in, initialize the local user store
      await useUserStore.getState().initialize();
      router.replace('/(tabs)/home');
    } catch (e) {
      Alert.alert('Sign In Failed', 'Invalid email or password. Please try again.');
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
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in to sync your progress across devices</Text>

          <View style={styles.form}>
            {/* Email */}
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

            {/* Password */}
            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputWrap}>
                <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Your password"
                  placeholderTextColor={colors.textDisabled}
                  secureTextEntry={!showPassword}
                  textContentType="password"
                  returnKeyType="done"
                  onSubmitEditing={handleSignIn}
                />
                <Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={8}>
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color={colors.textMuted}
                  />
                </Pressable>
              </View>
            </View>

            <Pressable
              style={styles.forgotBtn}
              onPress={() => router.push('/(auth)/forgot-password')}
            >
              <Text style={styles.forgotText}>Forgot password?</Text>
            </Pressable>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.signInBtn,
              !isReady && styles.signInBtnDisabled,
              pressed && isReady && styles.btnPressed,
            ]}
            onPress={handleSignIn}
            disabled={!isReady || isLoading}
            accessibilityRole="button"
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.signInBtnText}>Sign In</Text>
            )}
          </Pressable>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <Pressable
            style={({ pressed }) => [styles.appleBtn, pressed && styles.btnPressed]}
            onPress={() => {
              // TODO: SyncService.signInWithApple()
              Alert.alert('Coming soon', 'Apple Sign-In requires a live Supabase project.');
            }}
            accessibilityRole="button"
          >
            <Ionicons name="logo-apple" size={20} color={colors.text} />
            <Text style={styles.appleBtnText}>Continue with Apple</Text>
          </Pressable>

          <View style={styles.signUpRow}>
            <Text style={styles.signUpText}>Don't have an account? </Text>
            <Pressable onPress={() => router.push('/(auth)/sign-up')}>
              <Text style={styles.signUpLink}>Create one</Text>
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
  forgotBtn: { alignSelf: 'flex-end' },
  forgotText: { ...typography.caption, color: colors.primary },
  signInBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInBtnDisabled: { backgroundColor: colors.overlay16 },
  btnPressed: { opacity: 0.85 },
  signInBtnText: { ...typography.bodySemiBold, color: '#FFFFFF', fontSize: 17 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.overlay16 },
  dividerText: { ...typography.caption, color: colors.textMuted },
  appleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: radius.full,
    height: 52,
    borderWidth: 1.5,
    borderColor: colors.overlay16,
  },
  appleBtnText: { ...typography.bodySemiBold, color: colors.text },
  signUpRow: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.sm },
  signUpText: { ...typography.body, color: colors.textMuted },
  signUpLink: { ...typography.bodySemiBold, color: colors.primary },
});
