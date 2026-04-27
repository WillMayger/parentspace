import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { eventNames, trackEvent } from '../common/analytics';
import { listParkingLocations } from '../common/data/parkingLocations';
import { useUserLocation } from '../common/location/useUserLocation';
import { colors, opacity, spacing } from '../theme';

import { HomeHeader } from '../components/home/HomeHeader';
import { NearbyHighlightCard } from '../components/home/NearbyHighlightCard';
import { NearbySummaryHeroCard } from '../components/home/NearbySummaryHeroCard';
import { QuickActionsSection } from '../components/home/QuickActionsSection';
import { buildHomeSummary } from '../components/home/homeData';
import type { ParkingLocation } from '../components/map/mockLocations';

export default function HomeScreen() {
  const router = useRouter();
  const userLocation = useUserLocation();
  const [locations, setLocations] = useState<ParkingLocation[]>([]);
  const [isLoadingLocations, setIsLoadingLocations] = useState(true);
  const homeSummary = buildHomeSummary(locations, userLocation.coordinate);

  useEffect(() => {
    let isMounted = true;

    async function loadLocations() {
      try {
        const nextLocations = await listParkingLocations();

        if (!isMounted) {
          return;
        }

        setLocations(nextLocations);
      } finally {
        if (isMounted) {
          setIsLoadingLocations(false);
        }
      }
    }

    loadLocations();

    return () => {
      isMounted = false;
    };
  }, []);

  function openMap() {
    trackEvent(eventNames.buttonTapped, {
      button_name: 'home_open_nearby_map',
      source: 'home_hero',
    });
    router.push('/map');
  }

  function openMapToAddMissingLocation() {
    trackEvent(eventNames.buttonTapped, {
      button_name: 'home_add_missing_location',
      source: 'home_nearby_empty_state',
    });
    router.push({
      pathname: '/map',
      params: { startAdd: '1' },
    });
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
          <NearbySummaryHeroCard
            onAddMissingLocation={openMapToAddMissingLocation}
            onOpenMap={openMap}
            summary={homeSummary}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>What&apos;s nearby</Text>

            {homeSummary.hasNearbyResults ? (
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
            ) : null}
          </View>

          <View style={styles.highlightList}>
            {homeSummary.hasNearbyResults ? (
              homeSummary.nearbyHighlights.map((highlight) => (
                <NearbyHighlightCard
                  highlight={highlight}
                  key={highlight.id}
                  onPress={openMapForLocation}
                />
              ))
            ) : (
              <View style={styles.emptyStateCard}>
                <Text style={styles.emptyStateTitle}>No nearby spots yet</Text>
                <Text style={styles.emptyStateBody}>
                  We only show places within 20 miles. If something nearby is missing, add it to
                  help the next parent.
                </Text>

                <Pressable
                  onPress={openMapToAddMissingLocation}
                  style={({ pressed }) => [styles.emptyStateButton, pressed ? styles.pressed : null]}
                >
                  <Text style={styles.emptyStateButtonText}>Add a missing location</Text>
                </Pressable>
              </View>
            )}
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

      </ScrollView>

      {isLoadingLocations ? (
        <View pointerEvents="none" style={styles.loadingOverlay}>
          <View style={styles.loadingCard}>
            <ActivityIndicator color={colors.text.primary} />
            <Text style={styles.loadingText}>Loading nearby spots...</Text>
          </View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background.app,
    flex: 1,
  },
  loadingOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
    ...StyleSheet.absoluteFillObject,
  },
  loadingCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 20,
    gap: 10,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  loadingText: {
    color: colors.text.secondary,
    fontSize: 14,
    fontWeight: '600',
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
  emptyStateCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.76)',
    borderColor: colors.border.subtle,
    borderRadius: 18,
    borderWidth: 1,
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  emptyStateTitle: {
    color: colors.text.primary,
    fontSize: 17,
    fontWeight: '700',
  },
  emptyStateBody: {
    color: colors.text.secondary,
    fontSize: 14,
    lineHeight: 20,
  },
  emptyStateButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.text.primary,
    borderRadius: 12,
    justifyContent: 'center',
    marginTop: 4,
    minHeight: 42,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  emptyStateButtonText: {
    color: colors.text.inverse,
    fontSize: 14,
    fontWeight: '700',
  },
  pressed: {
    opacity: opacity.pressed,
  },
});
