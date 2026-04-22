import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { Marker } from 'react-native-maps';

import { getStatusLabel, type ParkingLocation } from './mockLocations';
import { statusColors } from './mapTheme';
import { radii } from '../../theme';

type ParkingMarkerProps = {
  dimmed?: boolean;
  isSelected: boolean;
  location: ParkingLocation;
  onPress: (id: string) => void;
};

function getConfidenceColor(recentRatings: number): string {
  if (recentRatings >= 15) {
    return '#22C55E';
  }

  if (recentRatings >= 5) {
    return '#F59E0B';
  }

  if (recentRatings > 0) {
    return '#EF4444';
  }

  return '#CBD5E1';
}

function getFaceIcon(status: ParkingLocation['status']): keyof typeof Ionicons.glyphMap {
  if (status === 'unknown') {
    return 'ellipse-outline';
  }

  if (status === 'good') {
    return 'happy-outline';
  }

  if (status === 'mixed') {
    return 'remove-outline';
  }

  return 'sad-outline';
}

function getFaceColor(status: ParkingLocation['status']): string {
  if (status === 'unknown') {
    return '#475569';
  }

  if (status === 'good') {
    return '#16A34A';
  }

  if (status === 'mixed') {
    return '#B45309';
  }

  return '#DC2626';
}

export function ParkingMarker({
  dimmed = false,
  isSelected,
  location,
  onPress,
}: ParkingMarkerProps) {
  const pinColor = statusColors[location.status];
  const faceColor = getFaceColor(location.status);
  const confidenceColor = getConfidenceColor(location.recentRatings);
  const label =
    location.parentScore === null
      ? `${location.name}, new spot, not enough ratings yet`
      : `${location.name}, ${getStatusLabel(location.status).toLowerCase()} parent space availability, ${location.parentScore} out of 100`;

  return (
    <Marker
      anchor={{ x: 0.5, y: 0.64 }}
      accessibilityLabel={label}
      coordinate={{
        latitude: location.latitude,
        longitude: location.longitude,
      }}
      onPress={() => onPress(location.id)}
      onSelect={() => onPress(location.id)}
      tracksViewChanges={false}
      zIndex={isSelected ? 1000 : location.recentRatings}
    >
      <View pointerEvents="none" style={[styles.container, dimmed ? styles.dimmed : null]}>
        <View style={styles.pinWrap}>
          {isSelected ? (
            <View
              style={[
                styles.selectedRing,
                { borderColor: `${pinColor}33` },
              ]}
            />
          ) : null}

          <View
            style={[
              styles.pinTip,
              {
                backgroundColor: pinColor,
                borderColor: 'rgba(255, 255, 255, 0.6)',
              },
            ]}
          />

          <View
            style={[
              styles.pinBody,
              {
                backgroundColor: pinColor,
                borderColor: 'rgba(255, 255, 255, 0.6)',
                height: isSelected ? 57 : 48,
                shadowOpacity: isSelected ? 0.25 : 0.15,
                shadowRadius: isSelected ? 6 : 4,
                width: isSelected ? 57 : 48,
              },
            ]}
          >
            <View style={styles.faceCircle}>
              <Ionicons color={faceColor} name={getFaceIcon(location.status)} size={18} />
            </View>
          </View>
        </View>

        <View style={[styles.confidenceDot, { backgroundColor: confidenceColor }]} />
      </View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    height: 84,
    justifyContent: 'flex-start',
    width: 81,
  },
  dimmed: {
    opacity: 0.45,
  },
  selectedRing: {
    borderRadius: radii.pill,
    borderWidth: 4,
    height: 66,
    position: 'absolute',
    top: -5,
    width: 66,
  },
  pinWrap: {
    alignItems: 'center',
    height: 63,
    justifyContent: 'flex-start',
    position: 'relative',
    width: 57,
  },
  pinBody: {
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 2,
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
  pinTip: {
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    borderWidth: 2,
    height: 21,
    position: 'absolute',
    top: 33,
    transform: [{ rotate: '45deg' }],
    width: 21,
  },
  faceCircle: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: radii.pill,
    height: 27,
    justifyContent: 'center',
    width: 27,
  },
  confidenceDot: {
    borderColor: '#FFFFFF',
    borderRadius: radii.pill,
    borderWidth: 1,
    height: 9,
    marginTop: 6,
    width: 9,
  },
});
