import { supabase, type Database } from './supabase'
import {
  getRatingDelta,
  getStatusFromScore,
  type AddSpotInput,
  type LocationFlagReason,
  type ParkingLocation,
  type RatingValue,
} from '../../components/map/mockLocations'

type ParkingLocationRow = Database['public']['Tables']['parking_locations']['Row']
type ParkingLocationFlagTotalRow = Database['public']['Views']['parking_location_flag_totals']['Row']
const HIDE_LOCATION_FLAG_THRESHOLD = 3
const MIN_RATINGS_FOR_LIVE = 1

function mapLocationRow(row: ParkingLocationRow): ParkingLocation {
  const hasEnoughRatings = row.recent_ratings >= MIN_RATINGS_FOR_LIVE
  const derivedStatus =
    hasEnoughRatings && row.parent_score !== null ? getStatusFromScore(row.parent_score) : 'unknown'

  return {
    bestTime: row.best_time,
    createdAt: row.created_at,
    id: row.id,
    isUserAdded: row.is_user_added,
    latitude: row.latitude,
    longitude: row.longitude,
    name: row.name,
    parentScore: row.parent_score,
    recentRatings: row.recent_ratings,
    status: hasEnoughRatings ? derivedStatus : 'unknown',
    subtitle: row.subtitle,
    trend: row.trend,
    type: row.type,
    verificationStatus: hasEnoughRatings ? 'live' : 'pending',
    worstTime: row.worst_time,
  }
}

export async function listParkingLocations(): Promise<ParkingLocation[]> {
  const { data, error } = await supabase
    .from('parking_locations')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) {
    throw error
  }

  let hiddenLocationIds = new Set<string>()

  const { data: flagTotals } = await supabase
    .from('parking_location_flag_totals')
    .select('location_id, reason, flag_count')

  if (flagTotals) {
    hiddenLocationIds = new Set(
      flagTotals
        .filter(
          (row: ParkingLocationFlagTotalRow) =>
            row.location_id &&
            row.reason &&
            (row.flag_count ?? 0) >= HIDE_LOCATION_FLAG_THRESHOLD
        )
        .map((row) => row.location_id as string)
    )
  }

  return (data ?? [])
    .filter((row) => !hiddenLocationIds.has(row.id))
    .map(mapLocationRow)
}

export async function createParkingLocation(input: AddSpotInput): Promise<ParkingLocation> {
  const { data, error } = await supabase
    .from('parking_locations')
    .insert({
      is_user_added: true,
      latitude: input.latitude,
      longitude: input.longitude,
      name: input.name,
      subtitle: input.subtitle,
      type: input.type,
      verification_status: 'pending',
    })
    .select('*')
    .single()

  if (error) {
    throw error
  }

  return mapLocationRow(data)
}

export async function submitParkingRating(
  location: ParkingLocation,
  rating: RatingValue
): Promise<ParkingLocation> {
  const { error: ratingInsertError } = await supabase.from('parking_ratings').insert({
    location_id: location.id,
    rating_value: rating,
  })

  if (ratingInsertError) {
    throw ratingInsertError
  }

  const nextRecentRatings = location.recentRatings + 1
  const nextParentScore = Math.max(
    0,
    Math.min(100, (location.parentScore ?? 50) + getRatingDelta(rating))
  )
  const hasEnoughRatings = nextRecentRatings >= MIN_RATINGS_FOR_LIVE

  const { data, error } = await supabase
    .from('parking_locations')
    .update({
      best_time: hasEnoughRatings ? location.bestTime ?? 'Weekday mornings' : location.bestTime,
      parent_score: nextParentScore,
      recent_ratings: nextRecentRatings,
      status: hasEnoughRatings ? getStatusFromScore(nextParentScore) : 'unknown',
      trend: hasEnoughRatings ? location.trend ?? 'Still settling down' : location.trend,
      verification_status: hasEnoughRatings ? 'live' : location.verificationStatus,
      worst_time: hasEnoughRatings ? location.worstTime ?? 'Weekend peaks' : location.worstTime,
    })
    .eq('id', location.id)
    .select('*')
    .single()

  if (error) {
    throw error
  }

  return mapLocationRow(data)
}

export async function reportParkingLocation(
  locationId: string,
  reason: LocationFlagReason
): Promise<void> {
  const { error } = await supabase.from('parking_location_flags').insert({
    location_id: locationId,
    reason,
  })

  if (error) {
    throw error
  }
}
