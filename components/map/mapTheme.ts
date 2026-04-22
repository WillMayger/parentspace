import { status } from '../../theme';
import type { ParkingStatus } from './mockLocations';

export const statusColors: Record<ParkingStatus, string> = {
  good: status.good.fill,
  mixed: status.mixed.fill,
  bad: status.bad.fill,
  unknown: '#6b7280',
};

export const statusTextColors: Record<ParkingStatus, string> = {
  good: status.good.text,
  mixed: status.mixed.text,
  bad: status.bad.text,
  unknown: '#ffffff',
};
