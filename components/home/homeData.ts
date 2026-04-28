import {
  getDistanceMeters,
  getSeedCoordinate,
  getStatusLabel,
  type ParkingLocation,
  type ParkingStatus,
} from '../map/mockLocations';
import { status } from '../../theme';

type Coordinate = Pick<ParkingLocation, 'latitude' | 'longitude'>;

export type HomeHighlight = {
  id: string;
  name: string;
  parentScore: number;
  status: ParkingStatus;
  subtitle: string;
  summary: string;
};

export type HomeSummary = {
  bestNearby: {
    id: string;
    name: string;
    parentScore: number;
    text: string;
  };
  hasNearbyResults: boolean;
  headline: string;
  nearbyHighlights: HomeHighlight[];
  nearbyScore: number;
  summaryText: string;
  worstNearby: {
    id: string;
    name: string;
    parentScore: number;
    text: string;
  };
};

const NEARBY_RADIUS_MILES = 20;
const METERS_PER_MILE = 1609.344;
const NEARBY_RADIUS_METERS = NEARBY_RADIUS_MILES * METERS_PER_MILE;

function getHighlightSummary(location: ParkingLocation): string {
  if (location.status === 'unknown') {
    return 'Still waiting for the first rating';
  }

  if (location.status === 'good') {
    return 'Usually has parent spaces available';
  }

  if (location.status === 'mixed') {
    return 'Sometimes hard to find a parent space';
  }

  return 'Parent spaces are often taken';
}

function getHeadline(): string {
  return 'Hit and miss for parent spaces nearby';
}

export function buildHomeSummary(
  locations: ParkingLocation[],
  coordinate?: Coordinate | null
): HomeSummary {
  const sourceLocations = locations;
  const origin = coordinate ?? getSeedCoordinate(sourceLocations);
  const nearbyLocations =
    sourceLocations.length === 0
      ? []
      : [...sourceLocations]
          .filter((location) => getDistanceMeters(origin, location) <= NEARBY_RADIUS_METERS)
          .sort((a, b) => getDistanceMeters(origin, a) - getDistanceMeters(origin, b))
          .slice(0, 5);

  const hasNearbyResults = nearbyLocations.length > 0;
  const nearbyHighlights = nearbyLocations.slice(0, 3).map((location) => ({
    id: location.id,
    name: location.name,
    parentScore: location.parentScore ?? 0,
    status: location.status,
    subtitle: location.subtitle,
    summary: getHighlightSummary(location),
  }));

  const nearbyScore = Math.round(
    nearbyLocations.reduce((sum, location) => sum + (location.parentScore ?? 0), 0) /
      Math.max(nearbyLocations.length, 1)
  );

  const bestLocation =
    [...nearbyLocations].sort((a, b) => (b.parentScore ?? 0) - (a.parentScore ?? 0))[0] ?? null;
  const worstLocation =
    [...nearbyLocations].sort((a, b) => (a.parentScore ?? 0) - (b.parentScore ?? 0))[0] ?? null;

  if (!hasNearbyResults) {
    return {
      hasNearbyResults: false,
      headline: 'Nothing nearby yet',
      summaryText: `We haven’t got any parent parking spots within ${NEARBY_RADIUS_MILES} miles of you yet.`,
      nearbyScore: 0,
      nearbyHighlights: [],
      bestNearby: {
        id: 'none',
        name: 'No nearby spots yet',
        parentScore: 0,
        text: 'Add a missing location to help build coverage nearby.',
      },
      worstNearby: {
        id: 'none',
        name: 'No nearby spots yet',
        parentScore: 0,
        text: 'Add a missing location to help build coverage nearby.',
      },
    };
  }

  return {
    hasNearbyResults: true,
    headline: getHeadline(),
    summaryText: 'Some nearby spots usually have spaces, but others are often taken.',
    nearbyScore,
    nearbyHighlights,
    bestNearby: {
      id: bestLocation?.id ?? 'unknown',
      name: bestLocation?.name ?? 'Nearby spot',
      parentScore: bestLocation?.parentScore ?? 0,
      text: `${bestLocation?.bestTime ?? 'Weekday mornings'} are usually easiest`,
    },
    worstNearby: {
      id: worstLocation?.id ?? 'unknown',
      name: worstLocation?.name ?? 'Nearby spot',
      parentScore: worstLocation?.parentScore ?? 0,
      text: `${worstLocation?.worstTime ?? 'Weekend peaks'} is usually toughest`,
    },
  };
}

export function getScoreTone(score: number): {
  color: string;
  fill: string;
} {
  if (score >= 67) {
    return {
      color: status.good.strongText,
      fill: status.good.fill,
    };
  }

  if (score >= 34) {
    return {
      color: status.mixed.strongText,
      fill: status.mixed.fill,
    };
  }

  return {
    color: status.bad.strongText,
    fill: status.bad.fill,
  };
}

export function getStatusTone(parkingStatus: ParkingStatus): {
  label: string;
  mutedBackground: string;
} {
  if (parkingStatus === 'good') {
    return {
      label: getStatusLabel(parkingStatus),
      mutedBackground: status.good.mutedBackground,
    };
  }

  if (parkingStatus === 'mixed') {
    return {
      label: getStatusLabel(parkingStatus),
      mutedBackground: status.mixed.mutedBackground,
    };
  }

  if (parkingStatus === 'unknown') {
    return {
      label: getStatusLabel(parkingStatus),
      mutedBackground: '#e2e8f0',
    };
  }

  return {
    label: getStatusLabel(parkingStatus),
    mutedBackground: status.bad.mutedBackground,
  };
}
