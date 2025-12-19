import { Redirect, Stack } from 'expo-router';

import { useAuthStore } from '@/store/auth';

export default function MainScreensLayout() {
  const tokens = useAuthStore((state) => state.Tokens);

  if (!tokens) return <Redirect href={'/(auth)/login'} />;

  return (
    <Stack initialRouteName="index">
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}
