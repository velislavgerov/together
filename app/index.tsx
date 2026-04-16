import { Redirect } from 'expo-router';
import { useStore } from '@/lib/store';

export default function Index() {
  const { session } = useStore();

  if (session) {
    return <Redirect href="/(app)/(tabs)" />;
  }

  return <Redirect href="/(auth)/sign-in" />;
}
