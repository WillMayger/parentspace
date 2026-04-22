import type { Database } from '../supabase'

export type ParkingLocationSeed = Database['public']['Tables']['parking_locations']['Insert'] & {
  county: string
  sourceLabel: string
  sourceUrl: string
  town: string
}
