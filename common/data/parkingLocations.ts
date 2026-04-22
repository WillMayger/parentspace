import { supabase, type Database } from './supabase'
import {
  getRatingDelta,
  getStatusFromScore,
  type AddSpotInput,
  type ParkingLocation,
  type RatingValue,
} from '../../components/map/mockLocations'

type ParkingLocationRow = Database['public']['Tables']['parking_locations']['Row']

function mapLocationRow(row: ParkingLocationRow): ParkingLocation {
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
    status: row.status,
    subtitle: row.subtitle,
    trend: row.trend,
    type: row.type,
    verificationStatus: row.verification_status,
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

  return (data ?? []).map(mapLocationRow)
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
  const hasEnoughRatings = nextRecentRatings >= 3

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
