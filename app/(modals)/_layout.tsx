import { Stack } from 'expo-router';
import { colors } from '../../src/constants/theme';

export default function ModalsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: 'transparent' },
        presentation: 'transparentModal',
        animation: 'fade',
      }}
    />
  );
}
