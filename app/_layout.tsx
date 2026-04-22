import { Stack, useGlobalSearchParams, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { initAmplitude, trackScreenView } from '../common/analytics';
import { colors } from '../theme';

export default function RootLayout() {
  const pathname = usePathname();
  const params = useGlobalSearchParams();
  const [analyticsInitialized, setAnalyticsInitialized] = useState(false);

  useEffect(() => {
    initAmplitude().finally(() => {
      setAnalyticsInitialized(true);
    });
  }, []);

  useEffect(() => {
    if (!analyticsInitialized) {
      return;
    }

    const screenName = pathname === '/' ? 'home' : pathname.replace('/', '');

    trackScreenView(screenName || 'unknown', {
      has_location_param: Boolean(params.locationId),
      pathname,
    });
  }, [analyticsInitialized, params.locationId, pathname]);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShadowVisible: false,
          headerTitleStyle: {
            fontWeight: '600',
          },
          contentStyle: {
            backgroundColor: colors.background.subtle,
          },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        <Stack.Screen name="map" options={{ headerShown: false }} />
      </Stack>
    </SafeAreaProvider>
  );
}
