import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import * as FileSystem from 'expo-file-system/legacy';
import * as Location from 'expo-location';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import MapView, { type Region } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { eventNames, trackEvent } from '../common/analytics';
import { useUserLocation } from '../common/location/useUserLocation';
import { colors, radii, shadows, spacing } from '../theme';

import { AddSpotButton } from '../components/map/AddSpotButton';
import { AdBanner, AD_BANNER_BASE_HEIGHT } from '../components/map/AdBanner';
import { AddSpotDetailsSheet } from '../components/map/AddSpotDetailsSheet';
import { AddSpotSuccessSheet } from '../components/map/AddSpotSuccessSheet';
import { LocationBottomSheet } from '../components/map/LocationBottomSheet';
import { MapAddModeOverlay } from '../components/map/MapAddModeOverlay';
import { MapHeaderOverlay } from '../components/map/MapHeaderOverlay';
import { ParkingMarker } from '../components/map/ParkingMarker';
import { PlacementMarker } from '../components/map/PlacementMarker';
import { RecenterButton } from '../components/map/RecenterButton';
import {
  addSpotMock,
  findNearbyLocation,
  getSeedCoordinate,
  getRatingDelta,
  getStatusFromScore,
  mockLocations,
  type LocationType,
  type ParkingLocation,
  type RatingValue,
} from '../components/map/mockLocations';

const RATINGS_NEEDED_FOR_LIVE = 3;
const RATING_COOLDOWN_MS = 30 * 60 * 1000;
const AD_SUPPRESSION_MS = 1500;
const RATING_COOLDOWN_FILE_URI = FileSystem.documentDirectory
  ? `${FileSystem.documentDirectory}rating-cooldowns.json`
  : null;

function createRegion(
  coordinate: { latitude: number; longitude: number },
  deltas: { latitudeDelta?: number; longitudeDelta?: number } = {}
): Region {
  return {
    latitude: coordinate.latitude,
    longitude: coordinate.longitude,
    latitudeDelta: deltas.latitudeDelta ?? 0.05,
    longitudeDelta: deltas.longitudeDelta ?? 0.065,
  };
}

export default function MapScreen() {
  const params = useLocalSearchParams<{ locationId?: string | string[] }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const userLocation = useUserLocation();
  const mapRef = useRef<MapView | null>(null);
  const sheetAnimation = useRef(new Animated.Value(0)).current;
  const markerPressInFlightRef = useRef(false);
  const hasCenteredOnUserLocationRef = useRef(false);

  const [locations, setLocations] = useState<ParkingLocation[]>(mockLocations);
  const [mapRegion, setMapRegion] = useState<Region>(() => createRegion(getSeedCoordinate()));
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [lastRatedByLocation, setLastRatedByLocation] = useState<
    Partial<Record<string, RatingValue>>
  >({});
  const [lastRatedAtByLocation, setLastRatedAtByLocation] = useState<
    Partial<Record<string, number>>
  >({});
  const [confirmationMessage, setConfirmationMessage] = useState<RatingValue | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [adSuppressedUntil, setAdSuppressedUntil] = useState(0);
  const [addStage, setAddStage] = useState<'placement' | 'details' | 'success' | null>(null);
  const [draftCoordinates, setDraftCoordinates] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [draftName, setDraftName] = useState('');
  const [draftArea, setDraftArea] = useState('');
  const [draftType, setDraftType] = useState<LocationType>('supermarket');
  const [draftErrors, setDraftErrors] = useState<{
    area?: string;
    name?: string;
  }>({});
  const [isSubmittingSpot, setIsSubmittingSpot] = useState(false);

  const addFlowActive = addStage === 'placement' || addStage === 'details';
  const adReservedHeight = AD_BANNER_BASE_HEIGHT + insets.bottom;
  const isAdSuppressed = addStage !== null || Date.now() < adSuppressedUntil;

  const selectedLocation = useMemo(
    () => locations.find((location) => location.id === selectedLocationId) ?? null,
    [locations, selectedLocationId]
  );

  const nearbyDuplicate = useMemo(() => {
    if (!draftCoordinates || addStage !== 'details') {
      return null;
    }

    return findNearbyLocation(locations, draftCoordinates, 200);
  }, [addStage, draftCoordinates, locations]);

  const selectedLocationLastRatedAt = selectedLocationId
    ? lastRatedAtByLocation[selectedLocationId] ?? null
    : null;

  const selectedLocationCooldownRemaining = Math.max(
    0,
    (selectedLocationLastRatedAt ?? 0) + RATING_COOLDOWN_MS - now
  );
  const selectedLocationRatingDisabled = selectedLocationCooldownRemaining > 0;
  const selectedLocationCooldownMessage = selectedLocationRatingDisabled
    ? `You can rate this spot again in ${formatCooldown(selectedLocationCooldownRemaining)}.`
    : null;
  const requestedLocationId = Array.isArray(params.locationId)
    ? params.locationId[0]
    : params.locationId;

  useEffect(() => {
    Animated.spring(sheetAnimation, {
      damping: 18,
      mass: 0.9,
      stiffness: 180,
      toValue: selectedLocation && !addStage ? 1 : 0,
      useNativeDriver: true,
    }).start();
  }, [addStage, selectedLocation, sheetAnimation]);

  useEffect(() => {
    setConfirmationMessage(null);
  }, [selectedLocationId]);

  useEffect(() => {
    if (!requestedLocationId) {
      return;
    }

    const requestedLocation = locations.find((location) => location.id === requestedLocationId);

    if (!requestedLocation || addFlowActive || addStage === 'success') {
      return;
    }

    setSelectedLocationId(requestedLocation.id);
  }, [addFlowActive, addStage, locations, requestedLocationId]);

  useEffect(() => {
    if (!userLocation.coordinate || hasCenteredOnUserLocationRef.current) {
      return;
    }

    const userRegion = createRegion(userLocation.coordinate);

    hasCenteredOnUserLocationRef.current = true;
    setMapRegion(userRegion);
    mapRef.current?.animateToRegion(userRegion, 250);
  }, [userLocation.coordinate]);

  useEffect(() => {
    if (!requestedLocationId || addFlowActive || addStage === 'success') {
      return;
    }

    const requestedLocation = locations.find((location) => location.id === requestedLocationId);

    if (!requestedLocation) {
      return;
    }

    mapRef.current?.animateToRegion(
      createRegion(requestedLocation, {
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }),
      250
    );
  }, [addFlowActive, addStage, locations, requestedLocationId]);

  useEffect(() => {
    let isMounted = true;

    async function loadRatingCooldowns() {
      if (!RATING_COOLDOWN_FILE_URI) {
        return;
      }

      try {
        const fileInfo = await FileSystem.getInfoAsync(RATING_COOLDOWN_FILE_URI);

        if (!fileInfo.exists) {
          return;
        }

        const raw = await FileSystem.readAsStringAsync(RATING_COOLDOWN_FILE_URI);
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        const restoredEntries = Object.entries(parsed).filter(
          (entry): entry is [string, number] => typeof entry[1] === 'number'
        );

        if (!isMounted) {
          return;
        }

        setLastRatedAtByLocation(Object.fromEntries(restoredEntries));
        setNow(Date.now());
      } catch {
        if (!isMounted) {
          return;
        }

        setLastRatedAtByLocation({});
      }
    }

    loadRatingCooldowns();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    async function persistRatingCooldowns() {
      if (!RATING_COOLDOWN_FILE_URI) {
        return;
      }

      try {
        await FileSystem.writeAsStringAsync(
          RATING_COOLDOWN_FILE_URI,
          JSON.stringify(lastRatedAtByLocation)
        );
      } catch {
        // Ignore local persistence failures for the MVP.
      }
    }

    persistRatingCooldowns();
  }, [lastRatedAtByLocation]);

  useEffect(() => {
    if (!selectedLocationRatingDisabled) {
      return;
    }

    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedLocationRatingDisabled]);

  useEffect(() => {
    if (Date.now() >= adSuppressedUntil) {
      return;
    }

    const timeout = setTimeout(() => {
      setAdSuppressedUntil(0);
    }, adSuppressedUntil - Date.now());

    return () => clearTimeout(timeout);
  }, [adSuppressedUntil]);

  function handleBack() {
    trackEvent(eventNames.mapBackTapped, {
      source: addFlowActive ? 'map_add_flow' : 'map_header',
    });

    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/');
  }

  function handleMarkerPress(id: string) {
    if (addFlowActive || addStage === 'success') {
      return;
    }

    const location = locations.find((item) => item.id === id);

    trackEvent(eventNames.markerTapped, {
      location_id: id,
      location_name: location?.name,
      status: location?.status,
      verification_status: location?.verificationStatus,
    });
    markerPressInFlightRef.current = true;
    setSelectedLocationId(id);
  }

  function handleMapPress() {
    if (addFlowActive || addStage === 'success') {
      return;
    }

    if (markerPressInFlightRef.current) {
      markerPressInFlightRef.current = false;
      return;
    }

    setSelectedLocationId(null);
  }

  async function handleRecenter() {
    trackEvent(eventNames.mapRecenterTapped, {
      source: 'map_floating_button',
    });

    let coordinate = userLocation.coordinate;

    try {
      const permission = await Location.getForegroundPermissionsAsync();

      if (permission.status === 'granted') {
        const current = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        coordinate = {
          latitude: current.coords.latitude,
          longitude: current.coords.longitude,
        };
      }
    } catch {
      // Fall back to the best known coordinate for the MVP.
    }

    const targetRegion = createRegion(coordinate ?? getSeedCoordinate(locations));

    mapRef.current?.animateToRegion(targetRegion, 250);
    setMapRegion(targetRegion);
    setSelectedLocationId(null);
  }

  function resetAddSpotFlow() {
    setAddStage(null);
    setDraftCoordinates(null);
    setDraftName('');
    setDraftArea('');
    setDraftType('supermarket');
    setDraftErrors({});
    setIsSubmittingSpot(false);
  }

  function handleStartAddSpot() {
    trackEvent(eventNames.addSpotStartTapped, {
      source: 'map_add_spot_button',
    });
    setSelectedLocationId(null);
    setConfirmationMessage(null);
    setDraftErrors({});
    setDraftCoordinates({
      latitude: mapRegion.latitude,
      longitude: mapRegion.longitude,
    });
    setAddStage('placement');
  }

  function handleCancelAddSpot() {
    trackEvent(eventNames.addSpotCancelTapped, {
      stage: addStage ?? 'unknown',
    });
    resetAddSpotFlow();
  }

  function handleConfirmPlacement() {
    trackEvent(eventNames.addSpotUseLocationTapped, {
      latitude: Number(mapRegion.latitude.toFixed(5)),
      longitude: Number(mapRegion.longitude.toFixed(5)),
    });
    setDraftCoordinates({
      latitude: mapRegion.latitude,
      longitude: mapRegion.longitude,
    });
    setDraftErrors({});
    setAddStage('details');
  }

  function handleBackToPlacement() {
    trackEvent(eventNames.addSpotBackToPlacementTapped, {
      source: 'add_spot_details_sheet',
    });
    setDraftErrors({});
    setAddStage('placement');
  }

  function handleCloseSuccessState() {
    setAddStage(null);
  }

  function handleCloseSheet() {
    setSelectedLocationId(null);
  }

  function handleRate(rating: RatingValue) {
    if (!selectedLocationId) {
      return;
    }

    const location = locations.find((item) => item.id === selectedLocationId);
    const lastRatedAt = lastRatedAtByLocation[selectedLocationId];

    if (lastRatedAt && Date.now() - lastRatedAt < RATING_COOLDOWN_MS) {
      trackEvent(eventNames.ratingBlockedCooldown, {
        location_id: selectedLocationId,
        location_name: location?.name,
        remaining_ms: Math.max(0, lastRatedAt + RATING_COOLDOWN_MS - Date.now()),
      });
      setNow(Date.now());
      return;
    }

    setLocations((currentLocations) =>
      currentLocations.map((location) => {
        if (location.id !== selectedLocationId) {
          return location;
        }

        const baseScore = location.parentScore ?? 50;
        const nextRatings = location.recentRatings + 1;
        const nextScore = Math.max(
          0,
          Math.min(100, baseScore + getRatingDelta(rating))
        );
        const hasEnoughRatings = nextRatings >= RATINGS_NEEDED_FOR_LIVE;

        return {
          ...location,
          bestTime: hasEnoughRatings ? location.bestTime ?? 'Weekday mornings' : location.bestTime,
          parentScore: nextScore,
          recentRatings: nextRatings,
          status: hasEnoughRatings ? getStatusFromScore(nextScore) : 'unknown',
          trend: hasEnoughRatings ? location.trend ?? 'Still settling down' : location.trend,
          verificationStatus: hasEnoughRatings ? 'live' : location.verificationStatus,
          worstTime: hasEnoughRatings ? location.worstTime ?? 'Weekend peaks' : location.worstTime,
        };
      })
    );

    setLastRatedByLocation((current) => ({
      ...current,
      [selectedLocationId]: rating,
    }));
    setLastRatedAtByLocation((current) => ({
      ...current,
      [selectedLocationId]: Date.now(),
    }));
    trackEvent(eventNames.ratingSubmitted, {
      location_id: selectedLocationId,
      location_name: location?.name,
      rating_value: rating,
      verification_status: location?.verificationStatus,
    });
    setAdSuppressedUntil(Date.now() + AD_SUPPRESSION_MS);
    setNow(Date.now());
    setConfirmationMessage(rating);
  }

  async function handleSubmitSpot() {
    const trimmedName = draftName.trim();
    const trimmedArea = draftArea.trim();
    const errors: { area?: string; name?: string } = {};

    if (trimmedName.length < 2 || trimmedName.length > 60) {
      errors.name = 'Use between 2 and 60 characters.';
    }

    if (trimmedArea.length < 2 || trimmedArea.length > 40) {
      errors.area = 'Use between 2 and 40 characters.';
    }

    if (!draftCoordinates) {
      errors.area = 'Pick a spot on the map first.';
    }

    setDraftErrors(errors);

    if (Object.keys(errors).length > 0 || !draftCoordinates) {
      return;
    }

    trackEvent(eventNames.addSpotSubmitTapped, {
      location_type: draftType,
      name_length: trimmedName.length,
      subtitle_length: trimmedArea.length,
    });
    setIsSubmittingSpot(true);

    try {
      const newLocation = await addSpotMock({
        latitude: draftCoordinates.latitude,
        longitude: draftCoordinates.longitude,
        name: trimmedName,
        subtitle: trimmedArea,
        type: draftType,
      });

      setLocations((currentLocations) => [...currentLocations, newLocation]);
      trackEvent(eventNames.addSpotSubmitted, {
        location_id: newLocation.id,
        location_name: newLocation.name,
        location_type: newLocation.type,
        verification_status: newLocation.verificationStatus,
      });
      setSelectedLocationId(newLocation.id);
      setConfirmationMessage(null);
      setAddStage('success');
    } finally {
      setIsSubmittingSpot(false);
    }
  }

  if (Platform.OS === 'web') {
    return (
      <View style={styles.webFallback}>
        <Text style={styles.webTitle}>Map view is available on iOS and Android simulators.</Text>
        <Text style={styles.webBody}>
          Open this route in your local simulator to explore the nearby parent parking demo.
        </Text>
        <Link href="/" asChild>
          <Pressable style={styles.webButton}>
            <Text style={styles.webButtonText}>Back home</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        initialRegion={mapRegion}
        onMapReady={() => setMapReady(true)}
        onPress={handleMapPress}
        onRegionChangeComplete={setMapRegion}
        ref={mapRef}
        showsUserLocation
        style={StyleSheet.absoluteFill}
      >
        {locations.map((location) => (
          <ParkingMarker
            dimmed={addFlowActive}
            isSelected={location.id === selectedLocationId}
            key={location.id}
            location={location}
            onPress={handleMarkerPress}
          />
        ))}
      </MapView>

      <MapHeaderOverlay
        helperText={
          addStage === 'details'
            ? 'Add a few details so people know what this place is.'
            : addFlowActive
              ? 'Place the pin on the car park'
              : 'Tap a spot to see parent space availability'
        }
        onBack={addFlowActive ? handleCancelAddSpot : handleBack}
        title={addFlowActive ? 'Add a spot' : 'Nearby parent parking'}
        topInset={insets.top}
      />

      {addStage === 'placement' ? <PlacementMarker /> : null}

      {!addStage ? (
        <>
          <AddSpotButton bottomOffset={28 + adReservedHeight} onPress={handleStartAddSpot} />
          <RecenterButton
            bottomOffset={selectedLocation ? 248 + adReservedHeight : 28 + adReservedHeight}
            onPress={handleRecenter}
          />
        </>
      ) : null}

      <LocationBottomSheet
        animation={sheetAnimation}
        bottomInset={insets.bottom}
        bottomOffset={adReservedHeight}
        confirmation={confirmationMessage}
        location={addStage ? null : selectedLocation}
        onClose={handleCloseSheet}
        onRate={handleRate}
        ratingCooldownMessage={selectedLocationCooldownMessage}
        ratingDisabled={selectedLocationRatingDisabled}
        selectedRating={selectedLocation ? lastRatedByLocation[selectedLocation.id] ?? null : null}
      />

      {addStage === 'placement' ? (
        <MapAddModeOverlay
          bottomInset={adReservedHeight}
          onCancel={handleCancelAddSpot}
          onConfirm={handleConfirmPlacement}
        />
      ) : null}

      {addStage === 'details' ? (
        <AddSpotDetailsSheet
          area={draftArea}
          areaError={draftErrors.area}
          bottomInset={insets.bottom}
          bottomOffset={adReservedHeight}
          duplicateWarning={
            nearbyDuplicate
              ? `There’s already a spot very close to this one: ${nearbyDuplicate.name}.`
              : null
          }
          isSubmitting={isSubmittingSpot}
          name={draftName}
          nameError={draftErrors.name}
          onAreaChange={setDraftArea}
          onBack={handleBackToPlacement}
          onNameChange={setDraftName}
          onSubmit={handleSubmitSpot}
          onTypeChange={(value) => {
            trackEvent(eventNames.addSpotTypeSelected, {
              location_type: value,
            });
            setDraftType(value);
          }}
          type={draftType}
        />
      ) : null}

      {addStage === 'success' ? (
        <AddSpotSuccessSheet
          bottomInset={adReservedHeight}
          onAddRating={() => {
            trackEvent(eventNames.addSpotSuccessAddRatingTapped, {
              location_id: selectedLocationId,
            });
            handleCloseSuccessState();
          }}
          onViewOnMap={() => {
            trackEvent(eventNames.addSpotSuccessViewOnMapTapped, {
              location_id: selectedLocationId,
            });
            handleCloseSuccessState();
          }}
        />
      ) : null}

      <AdBanner bottomInset={insets.bottom} hidden={isAdSuppressed} />

      {!mapReady ? (
        <View pointerEvents="none" style={styles.loadingOverlay}>
          <View style={styles.loadingCard}>
            <ActivityIndicator color="#0f172a" />
            <Text style={styles.loadingText}>Loading nearby stores...</Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.map,
    flex: 1,
  },
  loadingOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
    ...StyleSheet.absoluteFillObject,
  },
  loadingCard: {
    alignItems: 'center',
    backgroundColor: colors.surface.overlay,
    borderRadius: radii.xl,
    gap: 10,
    paddingHorizontal: 18,
    paddingVertical: 16,
    ...shadows.overlay,
  },
  loadingText: {
    color: colors.text.secondary,
    fontSize: 14,
    fontWeight: '600',
  },
  webFallback: {
    alignItems: 'center',
    backgroundColor: colors.background.subtle,
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.screen,
  },
  webTitle: {
    color: colors.text.primary,
    fontSize: 28,
    fontWeight: '700',
    maxWidth: 360,
    textAlign: 'center',
  },
  webBody: {
    color: colors.text.secondary,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
    maxWidth: 360,
    textAlign: 'center',
  },
  webButton: {
    backgroundColor: colors.text.primary,
    borderRadius: radii.pill,
    marginTop: 20,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  webButtonText: {
    color: colors.text.inverse,
    fontSize: 15,
    fontWeight: '600',
  },
});

function formatCooldown(remainingMs: number): string {
  const totalMinutes = Math.ceil(remainingMs / 60000);

  if (totalMinutes >= 60) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (minutes === 0) {
      return `${hours}h`;
    }

    return `${hours}h ${minutes}m`;
  }

  return `${totalMinutes}m`;
}
