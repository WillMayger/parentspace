export type ParkingStatus = 'good' | 'mixed' | 'bad' | 'unknown';
export type LocationType = 'supermarket' | 'retail_park' | 'other';
export type VerificationStatus = 'pending' | 'live';

export type ParkingLocation = {
  bestTime: string | null;
  createdAt: string;
  id: string;
  isUserAdded: boolean;
  latitude: number;
  longitude: number;
  name: string;
  parentScore: number | null;
  recentRatings: number;
  status: ParkingStatus;
  subtitle: string;
  trend: string | null;
  type: LocationType;
  verificationStatus: VerificationStatus;
  worstTime: string | null;
};

export type RatingValue = 'fine' | 'some_abuse' | 'chaos';
export type LocationFlagReason = 'wrong_location' | 'no_parent_parking';
export type AddSpotInput = {
  latitude: number;
  longitude: number;
  name: string;
  subtitle: string;
  type: LocationType;
};

export const mockLocations: ParkingLocation[] = [
  {
    id: 'tesco-tovil',
    name: 'Tesco Extra',
    subtitle: 'Tovil',
    latitude: 51.2606,
    longitude: 0.5099,
    parentScore: 31,
    recentRatings: 18,
    status: 'bad',
    bestTime: 'Early weekday mornings',
    worstTime: 'Saturday late morning',
    trend: 'Varies a lot',
    type: 'supermarket',
    verificationStatus: 'live',
    isUserAdded: false,
    createdAt: '2026-03-18T09:30:00.000Z',
  },
  {
    id: 'sainsburys-loose',
    name: "Sainsbury's Local",
    subtitle: 'Loose Road',
    latitude: 51.2664,
    longitude: 0.5286,
    parentScore: 58,
    recentRatings: 9,
    status: 'mixed',
    bestTime: 'Mid-afternoon weekdays',
    worstTime: 'Sunday lunch',
    trend: 'Varies a lot',
    type: 'supermarket',
    verificationStatus: 'live',
    isUserAdded: false,
    createdAt: '2026-03-15T11:10:00.000Z',
  },
  {
    id: 'aldi-lockmeadow',
    name: 'Aldi',
    subtitle: 'Lockmeadow',
    latitude: 51.2718,
    longitude: 0.5137,
    parentScore: 73,
    recentRatings: 14,
    status: 'good',
    bestTime: 'Early weekday mornings',
    worstTime: 'Saturday midday',
    trend: 'Usually consistent',
    type: 'supermarket',
    verificationStatus: 'live',
    isUserAdded: false,
    createdAt: '2026-03-12T08:15:00.000Z',
  },
  {
    id: 'tesco-week-street',
    name: 'Tesco Express',
    subtitle: 'Week Street',
    latitude: 51.2766,
    longitude: 0.5225,
    parentScore: 46,
    recentRatings: 7,
    status: 'mixed',
    bestTime: 'Late evenings',
    worstTime: 'School run hours',
    trend: 'Varies a lot',
    type: 'supermarket',
    verificationStatus: 'live',
    isUserAdded: false,
    createdAt: '2026-03-11T17:45:00.000Z',
  },
  {
    id: 'morrisons-sutton-road',
    name: 'Morrisons',
    subtitle: 'Sutton Road',
    latitude: 51.2588,
    longitude: 0.5387,
    parentScore: 64,
    recentRatings: 11,
    status: 'mixed',
    bestTime: 'Weekday mid-mornings',
    worstTime: 'Friday after work',
    trend: 'Varies a lot',
    type: 'supermarket',
    verificationStatus: 'live',
    isUserAdded: false,
    createdAt: '2026-03-19T14:20:00.000Z',
  },
  {
    id: 'tesco-grove-green',
    name: 'Tesco Superstore',
    subtitle: 'Grove Green',
    latitude: 51.2829,
    longitude: 0.5423,
    parentScore: 81,
    recentRatings: 23,
    status: 'good',
    bestTime: 'Early weekday mornings',
    worstTime: 'Saturday late morning',
    trend: 'Usually consistent',
    type: 'supermarket',
    verificationStatus: 'live',
    isUserAdded: false,
    createdAt: '2026-03-16T10:05:00.000Z',
  },
  {
    id: 'asda-parkwood',
    name: 'ASDA Superstore',
    subtitle: 'Park Wood',
    latitude: 51.2488,
    longitude: 0.5474,
    parentScore: 26,
    recentRatings: 16,
    status: 'bad',
    bestTime: 'Weekday mid-afternoons',
    worstTime: 'Weekend midday',
    trend: 'Varies a lot',
    type: 'supermarket',
    verificationStatus: 'live',
    isUserAdded: false,
    createdAt: '2026-03-14T12:50:00.000Z',
  },
  {
    id: 'lidl-ditton',
    name: 'Lidl',
    subtitle: 'Ditton',
    latitude: 51.292,
    longitude: 0.4978,
    parentScore: 69,
    recentRatings: 8,
    status: 'good',
    bestTime: 'Early evenings midweek',
    worstTime: 'Saturday afternoon',
    trend: 'Usually consistent',
    type: 'supermarket',
    verificationStatus: 'live',
    isUserAdded: false,
    createdAt: '2026-03-13T16:40:00.000Z',
  },
];

export function getStatusFromScore(parentScore: number): ParkingStatus {
  if (parentScore >= 67) {
    return 'good';
  }

  if (parentScore >= 34) {
    return 'mixed';
  }

  return 'bad';
}

export function getSummaryFromStatus(status: ParkingStatus): string {
  if (status === 'unknown') {
    return 'Not enough ratings yet';
  }

  if (status === 'good') {
    return 'Usually has parent spaces available';
  }

  if (status === 'mixed') {
    return 'Sometimes hard to find a parent space';
  }

  return 'Parent spaces are often taken';
}

export function getMarkerGrade(status: ParkingStatus): 'G' | 'M' | 'B' {
  if (status === 'unknown') {
    return 'M';
  }

  if (status === 'good') {
    return 'G';
  }

  if (status === 'mixed') {
    return 'M';
  }

  return 'B';
}

export function getStatusLabel(status: ParkingStatus): string {
  if (status === 'unknown') {
    return 'New spot';
  }

  if (status === 'good') {
    return 'Good';
  }

  if (status === 'mixed') {
    return 'Mixed';
  }

  return 'Bad';
}

export function getRatingDelta(rating: RatingValue): number {
  if (rating === 'fine') {
    return 2;
  }

  if (rating === 'some_abuse') {
    return -1;
  }

  return -3;
}

export function getScoreText(parentScore: number | null): string {
  if (parentScore === null) {
    return '—';
  }

  return `${parentScore}/100`;
}

function generateTempId(): string {
  return `spot-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function addSpotMock(input: AddSpotInput): Promise<ParkingLocation> {
  const delay = 700 + Math.round(Math.random() * 500);

  await new Promise((resolve) => setTimeout(resolve, delay));

  return {
    id: generateTempId(),
    name: input.name,
    subtitle: input.subtitle,
    latitude: input.latitude,
    longitude: input.longitude,
    type: input.type,
    verificationStatus: 'pending',
    isUserAdded: true,
    createdAt: new Date().toISOString(),
    parentScore: null,
    recentRatings: 0,
    status: 'unknown',
    bestTime: null,
    worstTime: null,
    trend: null,
  };
}

function toRadians(value: number): number {
  return (value * Math.PI) / 180;
}

export function getDistanceMeters(
  start: Pick<ParkingLocation, 'latitude' | 'longitude'>,
  end: Pick<ParkingLocation, 'latitude' | 'longitude'>
): number {
  const earthRadius = 6371000;
  const deltaLatitude = toRadians(end.latitude - start.latitude);
  const deltaLongitude = toRadians(end.longitude - start.longitude);
  const startLatitude = toRadians(start.latitude);
  const endLatitude = toRadians(end.latitude);

  const a =
    Math.sin(deltaLatitude / 2) * Math.sin(deltaLatitude / 2) +
    Math.cos(startLatitude) *
      Math.cos(endLatitude) *
      Math.sin(deltaLongitude / 2) *
      Math.sin(deltaLongitude / 2);

  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearbyLocation(
  locations: ParkingLocation[],
  target: Pick<ParkingLocation, 'latitude' | 'longitude'>,
  distanceMeters = 200
): ParkingLocation | null {
  return (
    locations.find((location) => getDistanceMeters(location, target) <= distanceMeters) ?? null
  );
}

export function getSeedCoordinate(
  locations: ParkingLocation[] = mockLocations
): Pick<ParkingLocation, 'latitude' | 'longitude'> {
  if (locations.length === 0) {
    return {
      latitude: 51.2722,
      longitude: 0.5224,
    };
  }

  const totals = locations.reduce(
    (current, location) => ({
      latitude: current.latitude + location.latitude,
      longitude: current.longitude + location.longitude,
    }),
    { latitude: 0, longitude: 0 }
  );

  return {
    latitude: totals.latitude / locations.length,
    longitude: totals.longitude / locations.length,
  };
}
