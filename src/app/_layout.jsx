import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { useAppLock } from '@/hooks/useAppLock';
import { useIsDarkTheme, useThemePalette } from '@/hooks/useThemePalette';

export default function RootLayout() {
  const palette = useThemePalette();
  const isDark = useIsDarkTheme();
  useAppLock();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ErrorBoundary>
          <StatusBar style={isDark ? 'light' : 'dark'} />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: palette.background },
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="onboarding" />
            <Stack.Screen name="profile-setup" />
            <Stack.Screen name="lock" options={{ gestureEnabled: false }} />
            <Stack.Screen name="(app)" />
            <Stack.Screen name="doctor-mode" options={{ gestureEnabled: false }} />
            <Stack.Screen name="emergency-card" />
          </Stack>
        </ErrorBoundary>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
