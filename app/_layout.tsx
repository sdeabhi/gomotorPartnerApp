import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { useAuthStore } from '../src/api/auth/useAuthStore';

import { useColorScheme } from '@/src/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const segments = useSegments();
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const registrationStep = useAuthStore((state) => state.registrationStep);
  const approvalStatus = useAuthStore((state) => state.approvalStatus);

  useEffect(() => {
    // List of public screens
    const publicScreens = [
      'index',
      'onboarding',
      'login',
      'login-account',
      'login-verify',
      'register-individual',
      'register-phone',
      'verify-otp'
    ];

    // Get current segment (first part of path)
    const currentSegment = (segments[0] as string) || 'index';
    const inPublicScreen = publicScreens.includes(currentSegment);
    const inProtectedScreen = !inPublicScreen;

    if (!token && inProtectedScreen) {
      // Redirect to onboarding if trying to access private screens without token
      router.replace('/onboarding');
    } else if (token && inPublicScreen && currentSegment !== 'index') {
      // Redirect logged-in users to the appropriate screen
      if (registrationStep && registrationStep < 5) {
        router.replace('/registration-form');
      } else if (approvalStatus === 'approved') {
        router.replace('/registration-approved');
      } else {
        router.replace('/registration-success');
      }
    }
  }, [token, segments]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="login-account" options={{ headerShown: false }} />
        <Stack.Screen name="login-verify" options={{ headerShown: false }} />
        <Stack.Screen name="register-individual" options={{ headerShown: false }} />
        <Stack.Screen name="register-phone" options={{ headerShown: false }} />
        <Stack.Screen name="verify-otp" options={{ headerShown: false }} />
        <Stack.Screen name="registration-form" options={{ headerShown: false }} />
        <Stack.Screen name="registration-success" options={{ headerShown: false }} />
        <Stack.Screen name="registration-approved" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="qr-scanner" options={{ headerShown: false, presentation: 'fullScreenModal' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
