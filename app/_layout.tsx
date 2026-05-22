import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { getDatabase } from '../src/db/context';
import { useUserStore } from '../src/stores/userStore';
import { useSettingsStore } from '../src/stores/settingsStore';
import { useEntitlementStore } from '../src/stores/entitlementStore';
import { RevenueCatService } from '../src/services/RevenueCatService';
import { colors } from '../src/constants/theme';

export default function RootLayout() {
  const initializeUser = useUserStore((s) => s.initialize);
  const user = useUserStore((s) => s.user);
  const loadSettings = useSettingsStore((s) => s.load);
  const checkEntitlement = useEntitlementStore((s) => s.checkEntitlement);

  useEffect(() => {
    (async () => {
      try {
        // Boot sequence: DB → user → settings → entitlement
        await getDatabase();
        await initializeUser();
      } catch (e) {
        console.error('[Boot] Failed to initialise:', e);
      }
    })();
  }, []);

  useEffect(() => {
    if (!user) return;
    loadSettings(user.user_id);
    RevenueCatService.configure(user.user_id);
    checkEntitlement();
  }, [user?.user_id]);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.bg },
            animation: 'fade',
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="drill" />
          <Stack.Screen name="daily-challenge" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="achievements" />
          <Stack.Screen name="stats" />
          <Stack.Screen name="leaderboard" />
          <Stack.Screen name="profile" />
          <Stack.Screen
            name="(modals)"
            options={{ presentation: 'transparentModal', animation: 'fade' }}
          />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});
