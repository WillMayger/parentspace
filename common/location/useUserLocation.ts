import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

export type UserLocationStatus = 'idle' | 'loading' | 'granted' | 'denied' | 'error';

export type UserCoordinate = {
  latitude: number;
  longitude: number;
};

type UserLocationState = {
  coordinate: UserCoordinate | null;
  status: UserLocationStatus;
};

function toCoordinate(
  position: Location.LocationObject | Location.LocationObjectCoords
): UserCoordinate {
  const coords = 'coords' in position ? position.coords : position;

  return {
    latitude: coords.latitude,
    longitude: coords.longitude,
  };
}

export function useUserLocation() {
  const [state, setState] = useState<UserLocationState>({
    coordinate: null,
    status: 'loading',
  });

  useEffect(() => {
    let isMounted = true;

    async function loadLocation() {
      try {
        const permission = await Location.requestForegroundPermissionsAsync();

        if (!isMounted) {
          return;
        }

        if (permission.status !== 'granted') {
          setState({
            coordinate: null,
            status: 'denied',
          });
          return;
        }

        const lastKnown = await Location.getLastKnownPositionAsync();

        if (isMounted && lastKnown) {
          setState({
            coordinate: toCoordinate(lastKnown),
            status: 'granted',
          });
        }

        const current = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        if (!isMounted) {
          return;
        }

        setState({
          coordinate: toCoordinate(current),
          status: 'granted',
        });
      } catch {
        if (!isMounted) {
          return;
        }

        setState({
          coordinate: null,
          status: 'error',
        });
      }
    }

    loadLocation();

    return () => {
      isMounted = false;
    };
  }, []);

  return state;
}
