import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { eventNames, trackEvent } from '../common/analytics';
import { useUserLocation } from '../common/location/useUserLocation';
import { colors, opacity, spacing } from '../theme';

import { DemoDataNotice } from '../components/home/DemoDataNotice';
import { HomeHeader } from '../components/home/HomeHeader';
import { NearbyHighlightCard } from '../components/home/NearbyHighlightCard';
import { NearbySummaryHeroCard } from '../components/home/NearbySummaryHeroCard';
import { QuickActionsSection } from '../components/home/QuickActionsSection';
import { buildHomeSummary } from '../components/home/homeData';

export default function HomeScreen() {
  const router = useRouter();
  const userLocation = useUserLocation();
  const homeSummary = buildHomeSummary(undefined, userLocation.coordinate);

  function openMap() {
    trackEvent(eventNames.buttonTapped, {
      button_name: 'home_open_nearby_map',
      source: 'home_hero',
    });
    router.push('/map');
  }

  function openMapForLocation(locationId: string) {
    const location = homeSummary.nearbyHighlights.find((highlight) => highlight.id === locationId);

    trackEvent(eventNames.nearbyHighlightTapped, {
      location_id: locationId,
      location_name: location?.name,
      source: 'home_whats_nearby',
      status: location?.status,
    });
    router.push({
      pathname: '/map',
      params: { locationId },
    });
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader />

        <View style={styles.heroWrap}>
          <NearbySummaryHeroCard onOpenMap={openMap} summary={homeSummary} />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>What&apos;s nearby</Text>

            <Pressable
              onPress={() => {
                trackEvent(eventNames.buttonTapped, {
                  button_name: 'home_see_it_on_map',
                  source: 'home_whats_nearby',
                });
                router.push('/map');
              }}
              style={({ pressed }) => (pressed ? styles.pressed : null)}
            >
              <Text style={styles.sectionAction}>See it on the map</Text>
            </Pressable>
          </View>

          <View style={styles.highlightList}>
            {homeSummary.nearbyHighlights.map((highlight) => (
              <NearbyHighlightCard
                highlight={highlight}
                key={highlight.id}
                onPress={openMapForLocation}
              />
            ))}
          </View>
        </View>

        <View style={styles.quickActionsWrap}>
          <QuickActionsSection
            onPress={(actionTitle) => {
              trackEvent(eventNames.buttonTapped, {
                action_title: actionTitle,
                button_name: 'home_quick_action',
                source: 'home_quick_actions',
              });
              router.push('/map');
            }}
          />
        </View>

        <DemoDataNotice />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background.app,
    flex: 1,
  },
  content: {
    gap: 18,
    paddingBottom: 28,
    paddingHorizontal: spacing.lg,
    paddingTop: 4,
  },
  heroWrap: {
    marginTop: 8,
  },
  section: {
    gap: 12,
    marginTop: 10,
  },
  quickActionsWrap: {
    marginTop: 12,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: '700',
  },
  sectionAction: {
    color: colors.text.accent,
    fontSize: 14,
    fontWeight: '600',
  },
  highlightList: {
    gap: 16,
  },
  pressed: {
    opacity: opacity.pressed,
  },
});
