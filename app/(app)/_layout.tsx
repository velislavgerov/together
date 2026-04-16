import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { router } from 'expo-router';
import { useStore } from '@/lib/store';
import { Colors } from '@/constants/theme';

export default function AppLayout() {
  const { session, isInitialized } = useStore();

  useEffect(() => {
    if (isInitialized && !session) {
      router.replace('/(auth)/sign-in');
    }
  }, [session, isInitialized]);

  if (!session) return null;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="weekly-checkin"
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen
        name="invite-partner"
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="onboarding"
        options={{ animation: 'fade', gestureEnabled: false }}
      />
      <Stack.Screen
        name="ai-coach"
        options={{ animation: 'slide_from_right' }}
      />
    </Stack>
  );
}
