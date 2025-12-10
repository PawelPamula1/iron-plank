// app/_layout.tsx
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAppStore } from '@/store/appStore';
import { DevMenu } from '@/components/DevMenu';
import { Colors } from '@/constants';

// Import dev helpers (only active in __DEV__ mode)
if (__DEV__) {
  require('@/utils/devHelpers');
}

export default function RootLayout() {
  const { loadData } = useAppStore();

  useEffect(() => {
    loadData();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: Colors.background },
            animation: 'fade',
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(onboarding)" />
          <Stack.Screen name="initial-test" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="timer"
            options={{
              presentation: 'fullScreenModal',
              animation: 'fade'
            }}
          />
          <Stack.Screen
            name="completion"
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom'
            }}
          />
          <Stack.Screen
            name="premium"
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom'
            }}
          />
        </Stack>
        <DevMenu />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
