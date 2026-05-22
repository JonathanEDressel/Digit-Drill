import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Pressable,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../src/constants/theme';
import { useUserStore } from '../../src/stores/userStore';

export default function EditProfileScreen() {
  const user = useUserStore((s) => s.user);
  const updateDisplayName = useUserStore((s) => s.updateDisplayName);
  const [name, setName] = useState(user?.display_name ?? '');
  const [saving, setSaving] = useState(false);

  const canSave = name.trim().length > 0 && name.trim() !== user?.display_name;

  const handleSave = async () => {
    if (!canSave) return;
    setSaving(true);
    try {
      await updateDisplayName(name.trim());
      router.back();
    } catch {
      Alert.alert('Error', 'Could not save your name. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <Pressable onPress={handleSave} disabled={!canSave || saving}>
          <Text style={[styles.saveText, (!canSave || saving) && styles.saveTextDisabled]}>
            Save
          </Text>
        </Pressable>
      </View>

      <View style={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {(name || user?.display_name || '?')[0].toUpperCase()}
          </Text>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Display Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={colors.textDisabled}
            maxLength={32}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleSave}
            autoCapitalize="words"
          />
          <Text style={styles.hint}>{name.trim().length}/32 characters</Text>
        </View>
      </View>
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
  saveText: { ...typography.bodySemiBold, color: colors.primary },
  saveTextDisabled: { color: colors.textDisabled },
  content: { padding: spacing.xl, gap: spacing.xl, alignItems: 'center' },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary + '30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { ...typography.h1, color: colors.primary },
  fieldGroup: { width: '100%', gap: spacing.sm },
  label: { ...typography.captionSemiBold, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1 },
  input: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    ...typography.body,
    color: colors.text,
    borderWidth: 1.5,
    borderColor: colors.primary + '60',
  },
  hint: { ...typography.caption, color: colors.textDisabled, textAlign: 'right' },
});
