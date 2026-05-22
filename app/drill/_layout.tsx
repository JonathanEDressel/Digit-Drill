import { Stack } from 'expo-router';
import { colors } from '../../src/constants/theme';

export default function DrillLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg },
        animation: 'slide_from_right',
        gestureEnabled: false, // prevent swipe-back mid-session
      }}
    />
  );
}
