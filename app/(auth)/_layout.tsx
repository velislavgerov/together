import { Redirect, Stack } from 'expo-router';
import { useStore } from '@/lib/store';
import { Colors } from '@/constants/theme';

export default function AuthLayout() {
  const { session } = useStore();

  if (session) {
    return <Redirect href="/(app)/(tabs)" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.background },
        animation: 'slide_from_right',
      }}
    />
  );
}
